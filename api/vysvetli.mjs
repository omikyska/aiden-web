// =========================================================
// api/vysvetli.mjs – AI asistent „Vysvětli mi to jinak“
//
// Tohle NEběží v prohlížeči, ale na serveru Vercelu (tzv.
// serverless funkce). Proč? Volání umělé inteligence (Claude)
// potřebuje tajný API klíč. Kdyby byl v prohlížeči, kdokoli by
// si ho mohl zkopírovat. Na serveru je schovaný v proměnné
// prostředí ANTHROPIC_API_KEY (nastavuje se ve Vercelu).
//
// Prohlížeč pošle jen: kterou lekci, kterou kartu (nebo otázku
// z kvízu) a jakým stylem vysvětlit. Text si server vezme sám
// z obsah.js – nikdo tak nemůže poslat vlastní dlouhý dotaz.
// =========================================================

import Anthropic from "@anthropic-ai/sdk";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

// ---------- Obsah lekcí (načteme jednou) ----------
let OBSAH = null;
function nactiObsah() {
  if (!OBSAH) {
    const kod = fs.readFileSync(path.join(process.cwd(), "obsah.js"), "utf8");
    OBSAH = vm.runInNewContext(kod + "\n;({ LEKCE, OKRUHY })");
  }
  return OBSAH;
}

// Odstraní HTML značky (<b> apod.) z textu
function bezHtml(t) {
  return String(t || "").replace(/<[^>]+>/g, "");
}

// ---------- Styly vysvětlení ----------
const STYLY = {
  jednoduse: "Vysvětli to co nejjednodušeji, krátkými větami, jako by to bylo pro mladšího žáka. Žádné cizí pojmy bez vysvětlení.",
  priklad: "Vysvětli to na konkrétním příkladu z běžného života žáka (škola, mobil, hry, kamarádi, sport).",
  pribeh: "Vysvětli to formou krátkého příběhu nebo situace, ve které hlavní postava narazí na tenhle problém a vyřeší ho.",
  krok: "Vysvětli to postupně v několika očíslovaných krocích, každý krok jednou krátkou větou."
};

const SYSTEM = `Jsi AI asistent AIden – trpělivý a přátelský učitel informatiky pro žáky 2. stupně základní školy (11–15 let).
Žák si přečetl vysvětlení z lekce a chce ho vysvětlit JINAK, aby to pochopil.
Pravidla:
- Piš česky, tykej, buď věcně správný.
- Nepoužívej stejná slova a přirovnání jako původní text – zkus jiný úhel pohledu.
- Maximálně 120 slov. Žádné nadpisy, žádný markdown kromě případných očíslovaných kroků.
- Drž se jen tématu lekce. Na konci můžeš položit jednu krátkou otázku, která žákovi pomůže ověřit, že to pochopil.`;

// ---------- Jednoduchá ochrana proti zahlcení ----------
// (pamatuje si dotazy jen v rámci jedné běžící instance)
const DOTAZY = new Map();
function prilisCasto(ip) {
  const ted = Date.now();
  const seznam = (DOTAZY.get(ip) || []).filter(function (t) { return ted - t < 10 * 60 * 1000; });
  seznam.push(ted);
  DOTAZY.set(ip, seznam);
  return seznam.length > 20;
}

// Klienta vytvoříme až při prvním dotazu (bez klíče by konstruktor spadl)
let client = null;

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ chyba: "Použij POST." });
    return;
  }
  if (!process.env.ANTHROPIC_API_KEY) {
    res.status(503).json({ chyba: "AI asistent zatím není zapnutý (chybí API klíč na serveru)." });
    return;
  }

  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0] || "neznama";
  if (prilisCasto(ip)) {
    res.status(429).json({ chyba: "Moc dotazů najednou. Zkus to za pár minut." });
    return;
  }

  const telo = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const { LEKCE, OKRUHY } = nactiObsah();
  const lekce = LEKCE.find(function (l) { return l.id === telo.lekce; });
  const styl = STYLY[telo.styl] ? telo.styl : "jednoduse";
  if (!lekce) {
    res.status(400).json({ chyba: "Neznámá lekce." });
    return;
  }

  // Co má asistent vysvětlit: kartu z lekce, nebo otázku z kvízu
  let zadani;
  if (Number.isInteger(telo.karta) && lekce.karty[telo.karta]) {
    const k = lekce.karty[telo.karta];
    zadani = `Lekce: ${lekce.nazev} (${lekce.rocnik}. ročník, ${OKRUHY[lekce.okruh]})
Část lekce: ${bezHtml(k.nadpis)}
Původní vysvětlení: ${bezHtml(k.text)}
${k.prirovnani ? "Původní přirovnání: " + bezHtml(k.prirovnani) : ""}
${k.kod ? "Ukázka kódu z lekce:\n" + k.kod : ""}`;
  } else if (Number.isInteger(telo.otazka) && lekce.kviz[telo.otazka]) {
    const o = lekce.kviz[telo.otazka];
    zadani = `Lekce: ${lekce.nazev} (${lekce.rocnik}. ročník)
Otázka z kvízu: ${o.otazka}
Správná odpověď: ${o.moznosti[o.spravne]}
Původní vysvětlení: ${bezHtml(o.vysvetleni)}
Vysvětli, proč je správná odpověď správná – jinak než původní vysvětlení.`;
  } else {
    res.status(400).json({ chyba: "Neznámá část lekce." });
    return;
  }

  try {
    if (!client) client = new Anthropic();   // klíč si vezme z ANTHROPIC_API_KEY
    const odpoved = await client.beta.messages.create({
      model: "claude-opus-5-5",
      max_tokens: 2000,
      output_config: { effort: "low" },      // krátké vysvětlení nepotřebuje dlouhé přemýšlení
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",                  // když model odmítne, zkusí to záložní model
      system: SYSTEM,
      messages: [{ role: "user", content: zadani + "\n\nStyl: " + STYLY[styl] }]
    });

    if (odpoved.stop_reason === "refusal") {
      res.status(200).json({ chyba: "Tohle teď asistent vysvětlit nedokáže. Zkus jiný styl." });
      return;
    }

    const text = odpoved.content
      .filter(function (b) { return b.type === "text"; })
      .map(function (b) { return b.text; })
      .join("\n")
      .trim();

    res.status(200).json({ text: text });
  } catch (chyba) {
    if (chyba instanceof Anthropic.RateLimitError) {
      res.status(429).json({ chyba: "Asistent je teď přetížený. Zkus to za chvilku." });
    } else if (chyba instanceof Anthropic.AuthenticationError) {
      res.status(503).json({ chyba: "AI asistent není správně nastavený (neplatný klíč)." });
    } else {
      console.error(chyba);
      res.status(500).json({ chyba: "Něco se pokazilo. Zkus to znovu." });
    }
  }
}
