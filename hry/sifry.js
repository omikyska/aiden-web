// =========================================================
// hry/sifry.js – Šifrovací agent
// Kód = pravidlo, které zná každý (Morseovka, A=1).
// Šifra = potřebuješ tajný klíč (Caesarova šifra s posunem).
// =========================================================

const H = AidenHra;
const ABECEDA = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const SLOVA = ["DATA", "HESLO", "ROBOT", "SIFRA", "KOD", "AGENT", "ZPRAVA", "PAMET", "MONITOR",
  "PROGRAM", "SKOLA", "TAJNE", "KLIC", "SIT", "MYS", "BAJT", "OKNO", "SOUBOR", "PIXEL", "SERVER"];

const MORSE = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....", I: "..", J: ".---",
  K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.", Q: "--.-", R: ".-.", S: "...", T: "-",
  U: "..-", V: "...-", W: ".--", X: "-..-", Y: "-.--", Z: "--.."
};

// Caesarova šifra: každé písmeno posuneme v abecedě o „posun“ míst
function caesar(slovo, posun) {
  let vysledek = "";
  for (const p of slovo) {
    const i = ABECEDA.indexOf(p);
    vysledek = vysledek + ABECEDA[(i + posun + 26) % 26];
  }
  return vysledek;
}

function naCisla(slovo) {
  return slovo.split("").map(function (p) { return ABECEDA.indexOf(p) + 1; }).join("-");
}

function naMorse(slovo) {
  return slovo.split("").map(function (p) { return MORSE[p]; }).join(" / ");
}

// Otázky „kód, nebo šifra?“
const OTAZKY = [
  { otazka: "Morseova abeceda je…", moznosti: ["kód – pravidlo zná každý", "šifra – potřebuješ tajný klíč"], spravne: 0,
    vysvetleni: "Morseovku najdeš v každé encyklopedii. Neskrývá zprávu, jen ji převádí na tečky a čárky – je to kód." },
  { otazka: "Caesarova šifra s posunem, který znáš jen ty a kamarád, je…", moznosti: ["šifra – bez klíče ji ostatní nepřečtou", "kód – pravidlo zná každý"], spravne: 0,
    vysvetleni: "Bez znalosti posunu (klíče) zprávu ostatní hned nepřečtou. To je šifra." },
  { otazka: "Proč je Caesarova šifra dnes slabá?", moznosti: ["Klíčů je jen 25, počítač je vyzkouší za zlomek sekundy", "Protože používá jen velká písmena", "Protože ji nikdo nezná"], spravne: 0,
    vysvetleni: "Posunů je jen 25. Stačí je postupně vyzkoušet – tomu se říká útok hrubou silou." },
  { otazka: "Co je klíč u šifry?", moznosti: ["Tajný údaj, bez kterého zprávu nerozluštíš", "Název šifry", "Počet písmen ve zprávě"], spravne: 0,
    vysvetleni: "Klíč je tajemství. U Caesarovy šifry je klíčem velikost posunu." },
  { otazka: "Čárový kód na zboží je…", moznosti: ["kód – čtečka ho přečte bez tajemství", "šifra – je tajný"], spravne: 0,
    vysvetleni: "Čárový kód nic neskrývá, jen zapisuje číslo zboží tak, aby ho přečetl stroj." }
];

H.spust({
  nazev: "Šifrovací agent",
  ikona: "🕵️",
  popis: "Staň se agentem AIdenu. Luštíš tajné zprávy, šifruješ vlastní a zjistíš, jaký je rozdíl mezi kódem a šifrou.",
  jakHrat: "Číselný kód: A=1, B=2, C=3… Morseovka: každé písmeno je skupina teček a čárek, písmena odděluje lomítko. Caesarova šifra: každé písmeno posuneš v abecedě o klíč, např. s klíčem 3 je z A písmeno D. Při luštění posouváš zpátky.",
  obtiznosti: [
    { id: "novacek", nazev: "Nováček", popis: "Číselný kód a Morseovka s tabulkou" },
    { id: "agent", nazev: "Agent", popis: "Caesarova šifra se známým klíčem" },
    { id: "mistr", nazev: "Mistr", popis: "Prolom šifru bez klíče + vše dohromady" }
  ],
  pocetUloh: 8,

  vytvorUlohu: function (obt, poradi) {
    const slovo = H.vyber(SLOVA);
    const posun = H.nahodne(1, 25);
    let typy;
    if (obt === "novacek") typy = ["cisla_dek", "cisla_zak", "morse_dek", "cisla_dek", "morse_dek", "otazka", "cisla_zak", "morse_dek"];
    else if (obt === "agent") typy = ["caesar_dek", "caesar_zak", "caesar_dek", "otazka", "caesar_zak", "caesar_dek", "cisla_dek", "caesar_zak"];
    else typy = ["prolom", "caesar_dek", "prolom", "morse_dek", "otazka", "prolom", "caesar_zak", "prolom"];
    return {
      typ: typy[poradi % typy.length],
      slovo: slovo,
      posun: obt === "agent" ? H.nahodne(1, 6) : posun,
      otazka: H.vyber(OTAZKY)
    };
  },

  vykresli: function (u, misto, hotovo) {
    const nadpis = document.createElement("h2");
    const zadani = document.createElement("div");
    zadani.className = "tajna-zprava";
    misto.appendChild(nadpis);

    function porovnej(odp, spravne, vysvetleni) {
      hotovo(H.normalizuj(odp).replace(/[\s,]+/g, "-") === spravne.replace(/[\s,]+/g, "-"), vysvetleni);
    }

    if (u.typ === "cisla_dek") {
      nadpis.textContent = "📨 Rozluštěte číselný kód (A=1, B=2, …)";
      zadani.textContent = naCisla(u.slovo);
      misto.appendChild(zadani);
      pridejTabulku(misto, "cisla");
      H.odpovedPole(misto, "Rozluštěné slovo", function (odp) {
        porovnej(odp, u.slovo, naCisla(u.slovo) + " = " + u.slovo);
      });

    } else if (u.typ === "cisla_zak") {
      nadpis.textContent = "✉️ Zapiš slovo čísly (odděl pomlčkou)";
      zadani.textContent = u.slovo;
      misto.appendChild(zadani);
      pridejTabulku(misto, "cisla");
      H.odpovedPole(misto, "Např. 1-2-3", function (odp) {
        hotovo(odp.replace(/[^0-9]+/g, "-").replace(/^-|-$/g, "") === naCisla(u.slovo), u.slovo + " = " + naCisla(u.slovo));
      });

    } else if (u.typ === "morse_dek") {
      nadpis.textContent = "📡 Zachytil(a) jsi zprávu v Morseovce";
      zadani.textContent = naMorse(u.slovo);
      misto.appendChild(zadani);
      pridejTabulku(misto, "morse");
      H.odpovedPole(misto, "Rozluštěné slovo", function (odp) {
        porovnej(odp, u.slovo, naMorse(u.slovo) + " = " + u.slovo);
      });

    } else if (u.typ === "caesar_zak") {
      nadpis.textContent = "🔐 Zašifruj slovo Caesarovou šifrou, klíč = " + u.posun;
      zadani.textContent = u.slovo;
      misto.appendChild(zadani);
      pridejTabulku(misto, "abeceda");
      H.odpovedPole(misto, "Zašifrované slovo", function (odp) {
        porovnej(odp, caesar(u.slovo, u.posun), "Každé písmeno posuneš o " + u.posun + " dopředu: " + u.slovo + " → " + caesar(u.slovo, u.posun));
      });

    } else if (u.typ === "caesar_dek") {
      nadpis.textContent = "🗝️ Rozšifruj zprávu, klíč = " + u.posun;
      zadani.textContent = caesar(u.slovo, u.posun);
      misto.appendChild(zadani);
      pridejTabulku(misto, "abeceda");
      H.odpovedPole(misto, "Rozšifrované slovo", function (odp) {
        porovnej(odp, u.slovo, "Každé písmeno posuneš o " + u.posun + " zpátky: " + caesar(u.slovo, u.posun) + " → " + u.slovo);
      });

    } else if (u.typ === "prolom") {
      nadpis.textContent = "💥 Prolom šifru – klíč neznáš";
      const sifra = caesar(u.slovo, u.posun);
      zadani.textContent = sifra;
      misto.appendChild(zadani);
      const p = document.createElement("div");
      p.className = "prolom";
      p.innerHTML = `<p>Posouvej klíč, dokud nevznikne smysluplné slovo (z informatiky).</p>
        <input type="range" min="1" max="25" value="1">
        <p>Klíč: <b class="klic">1</b> → <span class="pokus"></span></p>
        <button>Tohle je ono!</button>`;
      misto.appendChild(p);
      const posuvnik = p.querySelector("input");
      function ukaz() {
        p.querySelector(".klic").textContent = posuvnik.value;
        p.querySelector(".pokus").textContent = caesar(sifra, -Number(posuvnik.value));
      }
      posuvnik.addEventListener("input", ukaz);
      ukaz();
      p.querySelector("button").addEventListener("click", function () {
        posuvnik.disabled = true;
        this.disabled = true;
        const ok = Number(posuvnik.value) === u.posun;
        hotovo(ok, "Klíč byl " + u.posun + ": " + sifra + " → " + u.slovo + ". Zkoušet všechny klíče po řadě = útok hrubou silou.");
      });

    } else {
      nadpis.textContent = "❓ " + u.otazka.otazka;
      H.moznosti(misto, u.otazka.moznosti, u.otazka.moznosti[u.otazka.spravne], hotovo, u.otazka.vysvetleni);
    }
  }
});

// Rozbalovací nápověda pod úlohou
function pridejTabulku(misto, druh) {
  const d = document.createElement("details");
  d.className = "napoveda-panel";
  let obsah = "";
  if (druh === "morse") {
    obsah = Object.keys(MORSE).map(function (p) { return "<span><b>" + p + "</b> " + MORSE[p] + "</span>"; }).join("");
    d.innerHTML = "<summary>📖 Tabulka Morseovy abecedy</summary><div class='tabulka-znaku'>" + obsah + "</div>";
  } else if (druh === "cisla") {
    obsah = ABECEDA.split("").map(function (p, i) { return "<span><b>" + p + "</b> " + (i + 1) + "</span>"; }).join("");
    d.innerHTML = "<summary>📖 Tabulka A=1 … Z=26</summary><div class='tabulka-znaku'>" + obsah + "</div>";
  } else {
    obsah = ABECEDA.split("").map(function (p) { return "<span><b>" + p + "</b></span>"; }).join("");
    d.innerHTML = "<summary>📖 Abeceda (26 písmen, bez háčků)</summary><div class='tabulka-znaku'>" + obsah + "</div><p>Po Z následuje znovu A.</p>";
  }
  misto.appendChild(d);
}
