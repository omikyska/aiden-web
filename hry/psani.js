// =========================================================
// hry/psani.js – Desetiprstý trenér (psaní všemi deseti)
//
// Jak to funguje:
//  - klávesnice na obrazovce ukazuje, KTERÝ prst má zmáčknout
//    další písmeno (každý prst má svou barvu)
//  - postoupíš jen správnou klávesou, chyby se počítají
//  - lekce přidávají písmena postupně od základní řady (f a j)
//  - test na 60 sekund změří rychlost v úhozech za minutu
// =========================================================

// ---------- 1) Klávesnice (české rozložení QWERTZ) ----------
// Každá klávesa: [znak, znak se Shiftem, prst, šířka]
// Prsty: lm = levý malík, lp = levý prsteník, ls = levý prostředníček,
//        lu = levý ukazováček, pu/ps/pp/pm = totéž pravou rukou, pa = palec
const RADKY = [
  [[";", "°", "lm"], ["+", "1", "lm"], ["ě", "2", "lp"], ["š", "3", "ls"], ["č", "4", "lu"], ["ř", "5", "lu"],
   ["ž", "6", "pu"], ["ý", "7", "pu"], ["á", "8", "ps"], ["í", "9", "pp"], ["é", "0", "pm"], ["=", "%", "pm"],
   ["´", "ˇ", "pm"], ["⌫", "", "pm", 2]],
  [["Tab", "", "lm", 1.5], ["q", "Q", "lm"], ["w", "W", "lp"], ["e", "E", "ls"], ["r", "R", "lu"], ["t", "T", "lu"],
   ["z", "Z", "pu"], ["u", "U", "pu"], ["i", "I", "ps"], ["o", "O", "pp"], ["p", "P", "pm"], ["ú", "/", "pm"],
   [")", "(", "pm"], ["¨", "'", "pm", 1.5]],
  [["Caps", "", "lm", 1.8], ["a", "A", "lm"], ["s", "S", "lp"], ["d", "D", "ls"], ["f", "F", "lu"], ["g", "G", "lu"],
   ["h", "H", "pu"], ["j", "J", "pu"], ["k", "K", "ps"], ["l", "L", "pp"], ["ů", "\"", "pm"], ["§", "!", "pm"],
   ["Enter", "", "pm", 2.2]],
  [["ShiftL", "", "lm", 2.4], ["y", "Y", "lm"], ["x", "X", "lp"], ["c", "C", "ls"], ["v", "V", "lu"], ["b", "B", "lu"],
   ["n", "N", "pu"], ["m", "M", "pu"], [",", "?", "ps"], [".", ":", "pp"], ["-", "_", "pm"], ["ShiftP", "", "pm", 2.6]],
  [[" ", "", "pa", 8]]
];

const JMENA_PRSTU = {
  lm: "levý malík", lp: "levý prsteník", ls: "levý prostředníček", lu: "levý ukazováček",
  pu: "pravý ukazováček", ps: "pravý prostředníček", pp: "pravý prsteník", pm: "pravý malík",
  pa: "palec"
};

const POPISKY = { " ": "mezerník", "ShiftL": "Shift", "ShiftP": "Shift", "⌫": "⌫" };

// Kde na klávesnici je který znak (vyplní se automaticky)
const KDE_JE = {};
RADKY.forEach(function (radek) {
  radek.forEach(function (k) {
    KDE_JE[k[0]] = { klic: k[0], shift: false, prst: k[2] };
    if (k[1]) KDE_JE[k[1]] = { klic: k[0], shift: true, prst: k[2] };
  });
});


// ---------- 2) Lekce ----------
// nove = písmena, která se v lekci učíš poprvé
const LEKCE = [
  { nazev: "Základní poloha: f a j", nove: "fj", tip: "Polož ukazováčky na f a j – mají na sobě malé hrbolky. Odtud vždy začínáš." },
  { nazev: "d a k", nove: "dk", tip: "Prostředníčky leží vedle ukazováčků na d a k." },
  { nazev: "s a l", nove: "sl", tip: "Prsteníky patří na s a l." },
  { nazev: "a a ů", nove: "aů", tip: "Malíčky leží na a a ů. Teď máš na základní řadě všech 8 prstů." },
  { nazev: "g a h", nove: "gh", tip: "Na g a h se ukazováčky natáhnou do středu a hned se vrátí na f a j." },
  { nazev: "e a i", nove: "ei", tip: "Horní řada: prostředníčky se natáhnou nahoru na e a i." },
  { nazev: "r a u", nove: "ru", tip: "Ukazováčky nahoru na r a u." },
  { nazev: "t a z", nove: "tz", tip: "Pozor: v české klávesnici je z nahoře vedle t (a y je dole)." },
  { nazev: "w a o", nove: "wo", tip: "Prsteníky nahoru na w a o." },
  { nazev: "q a p", nove: "qp", tip: "Malíčky nahoru na q a p." },
  { nazev: "Dolní řada: v b n m", nove: "vbnm", tip: "Ukazováčky jdou dolů. Po každé klávese se vrať na f a j." },
  { nazev: "c , . y x", nove: "c,.yx", tip: "Čárka a tečka patří prostředníčku a prsteníku pravé ruky." },
  { nazev: "Velká písmena", nove: "", velka: true, tip: "Shift drží malík DRUHÉ ruky. Velké F = pravý malík na Shift + levý ukazováček na f." },
  { nazev: "Háčky: ě š č ř ž", nove: "ěščřž", tip: "Horní řada s čísly. Prsty se natáhnou nahoru a hned se vracejí." },
  { nazev: "Čárky: ý á í é ú", nove: "ýáíéú", tip: "ý á í é jsou na číselné řadě vpravo, ú vedle p." },
  { nazev: "Věty", nove: "", vety: true, tip: "Celé věty se vším, co umíš. Nespěchej – přesnost je důležitější než rychlost." }
];

// Česká slova na procvičování (vybírají se jen ta, která už umíš napsat)
const SLOVA = ("a ale aj ahoj akce asi auto bal balík bez bit blok brána brzy být byl celá cesta cíl co čas část často čte číslo dal data dále další den děti deska disk do doma dobrý druh dva déle email fakt film fotka fajn hala heslo hra hrad hlas hledá chyba jak jako jaký jde jdi jeden jen jedna ještě jít kde kdo klik klíč kód kopie krok kus kdy les led lekce lidé list malá málo mapa moc modrý myš má máme na nad nebo než nic nové obraz oko okno opak pak park pes plán počítač pole pomoc pro proto psát rada rok robot ruka řada řádek sada sedí síť sklad slovo složka soubor spolu stůl své šifra škola tak také taky tam ten tu tři učí úkol úloha velký věta více voda vše zde zase zpráva žák žádný již jiný dál sál kal jas las had hák jed laik kafe lekce").split(" ");

// Věty pro lekci Věty a pro test (vlastní, s tématy informatiky)
const VETY = [
  "Počítač zpracovává data podle programu.",
  "Silné heslo má aspoň dvanáct znaků.",
  "Algoritmus je přesný postup krok za krokem.",
  "Před sdílením zprávy si vždy ověř zdroj.",
  "Robot jede tři kroky vpřed a pak zahne vlevo.",
  "Soubory ukládej do složek s jasnými názvy.",
  "Internet je velká síť propojených počítačů.",
  "Každý bit může mít hodnotu nula nebo jedna.",
  "Ve škole se učíme psát všemi deseti prsty.",
  "Data v tabulce můžeš seřadit i filtrovat.",
  "Myš a klávesnice jsou vstupní zařízení.",
  "Monitor a tiskárna jsou výstupní zařízení.",
  "Šifra skryje zprávu před cizími lidmi.",
  "Cyklus opakuje stejné příkazy znovu a znovu.",
  "Podmínka rozhodne, kterou cestou program půjde.",
  "Záloha chrání tvoje soubory před ztrátou."
];


// ---------- 3) Uložený postup ----------
const KLIC_ULOZENI = "aiden-psani";

function nactiPostup() {
  try {
    return JSON.parse(localStorage.getItem(KLIC_ULOZENI)) || { lekce: {}, test: null };
  } catch (e) {
    return { lekce: {}, test: null };
  }
}

function ulozPostup(postup) {
  localStorage.setItem(KLIC_ULOZENI, JSON.stringify(postup));
}


// ---------- 4) Pomocné funkce ----------
function vyber(seznam) {
  return seznam[Math.floor(Math.random() * seznam.length)];
}

function zamichej(seznam) {
  const kopie = seznam.slice();
  for (let i = kopie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const x = kopie[i]; kopie[i] = kopie[j]; kopie[j] = x;
  }
  return kopie;
}

// Všechna písmena, která umíš po lekci s číslem index
function znamaPismena(index) {
  let pismena = "";
  for (let i = 0; i <= index; i++) pismena = pismena + LEKCE[i].nove;
  return pismena;
}

// Vytvoří text k opsání pro danou lekci
function textLekce(index) {
  const lekce = LEKCE[index];

  if (lekce.vety) return zamichej(VETY).slice(0, 3).join(" ");

  const zname = znamaPismena(index);
  const nove = lekce.nove || zname;
  const skupiny = [];

  // a) nácvik nových písmen: např. „fff jjj fjf jfj“
  if (lekce.nove) {
    for (let i = 0; i < lekce.nove.length; i++) {
      const p = lekce.nove[i];
      if (p === "," || p === ".") continue;
      skupiny.push(p + p + p);
    }
    for (let i = 0; i < 3; i++) {
      let s = "";
      for (let j = 0; j < 3; j++) s = s + vyber(nove.replace(/[,.]/g, "") || nove);
      skupiny.push(s);
    }
  }

  // b) skutečná slova, která už umíš napsat
  const pouzitelna = SLOVA.filter(function (slovo) {
    for (const p of slovo) if (zname.indexOf(p) === -1) return false;
    return true;
  });
  const sNovym = pouzitelna.filter(function (slovo) {
    for (const p of nove) if (slovo.indexOf(p) !== -1) return true;
    return false;
  });

  const zdroj = sNovym.length >= 3 ? sNovym.concat(pouzitelna) : pouzitelna;
  const pocetSlov = zdroj.length >= 4 ? (lekce.nove ? 7 : 12) : 0;
  for (let i = 0; i < pocetSlov; i++) skupiny.push(vyber(zdroj));

  // c) když slov není dost, doplníme náhodné skupiny písmen
  const pismenaBezInterpunkce = zname.replace(/[,.]/g, "");
  while (skupiny.length < 12) {
    let s = "";
    const delka = 2 + Math.floor(Math.random() * 3);
    for (let j = 0; j < delka; j++) {
      s = s + (Math.random() < 0.5 ? vyber(nove.replace(/[,.]/g, "") || pismenaBezInterpunkce) : vyber(pismenaBezInterpunkce));
    }
    skupiny.push(s);
  }

  // Lekce s čárkou a tečkou: přidáme je za některá slova
  if (lekce.nove.indexOf(",") !== -1) {
    for (let i = 3; i < skupiny.length; i += 3) skupiny[i] = skupiny[i] + vyber([",", "."]);
  }

  // Lekce velkých písmen: každé druhé slovo začíná velkým písmenem
  if (lekce.velka) {
    for (let i = 0; i < skupiny.length; i += 2) {
      skupiny[i] = skupiny[i][0].toUpperCase() + skupiny[i].slice(1);
    }
  }

  return skupiny.slice(0, 14).join(" ");
}


// ---------- 5) Obrazovky ----------
const koren = document.getElementById("psani");
let aktivniPosluchac = null;   // aby poslouchala klávesnici jen jedna obrazovka
let casovac = null;

function uklid() {
  if (aktivniPosluchac) document.removeEventListener("keydown", aktivniPosluchac);
  aktivniPosluchac = null;
  if (casovac) clearInterval(casovac);
  casovac = null;
}

// --- 5a) Seznam lekcí ---
function seznamLekci() {
  uklid();
  const postup = nactiPostup();

  koren.innerHTML = `
    <h1>⌨️ Desetiprstý trenér</h1>
    <p>Nauč se psát všemi deseti – bez dívání na klávesnici. Každý prst má na klávesnici svoje místo
       a barvu. Začni první lekcí a postupuj dál. Lekci splníš s přesností aspoň 90 %.</p>
    <p class="psani-upozorneni">💡 Potřebuješ fyzickou klávesnici a české rozložení (CZ). Přepínáš ho klávesami <b>Win + mezerník</b>.</p>
    <div class="psani-lekce"></div>
    <div class="karta psani-test-karta">
      <h2>⏱️ Test rychlosti – 60 sekund</h2>
      <p>Piš věty co nejrychleji a nejpřesněji. Změříme, kolik úhozů zvládneš za minutu.</p>
      <p class="psani-rekord"></p>
      <button id="test">Spustit test</button>
    </div>`;

  const misto = koren.querySelector(".psani-lekce");
  LEKCE.forEach(function (lekce, i) {
    const b = document.createElement("button");
    const hotova = postup.lekce[i];
    b.className = "psani-lekce-tl" + (hotova ? " hotovo" : "");
    b.innerHTML = `<span class="cislo">${hotova ? "⭐" : i + 1}</span><span class="nazev"></span><small></small>`;
    b.querySelector(".nazev").textContent = lekce.nazev;
    b.querySelector("small").textContent = hotova
      ? hotova.rychlost + " úhozů/min · " + hotova.presnost + " %"
      : (lekce.nove ? "Nové: " + lekce.nove.split("").join(" ") : "");
    b.addEventListener("click", function () { cviceni(i); });
    misto.appendChild(b);
  });

  koren.querySelector(".psani-rekord").textContent = postup.test
    ? "🏆 Tvůj rekord: " + postup.test.rychlost + " úhozů/min s přesností " + postup.test.presnost + " %"
    : "Zatím jsi test nespustil(a).";
  koren.querySelector("#test").addEventListener("click", test);
}

// --- 5b) Klávesnice na obrazovce ---
function vytvorKlavesnici(misto) {
  const kl = document.createElement("div");
  kl.className = "klavesnice";
  RADKY.forEach(function (radek) {
    const r = document.createElement("div");
    r.className = "klav-radek";
    radek.forEach(function (k) {
      const el = document.createElement("div");
      el.className = "klavesa prst-" + k[2];
      el.style.flex = k[3] || 1;
      el.dataset.klic = k[0];
      el.textContent = POPISKY[k[0]] || (k[0].length === 1 ? k[0] : k[0]);
      if (k[0] === "f" || k[0] === "j") el.classList.add("hrbolek");
      r.appendChild(el);
    });
    kl.appendChild(r);
  });

  // Legenda barev prstů
  const leg = document.createElement("div");
  leg.className = "legenda-prstu";
  Object.keys(JMENA_PRSTU).forEach(function (p) {
    const s = document.createElement("span");
    s.className = "prst-" + p;
    s.textContent = JMENA_PRSTU[p];
    leg.appendChild(s);
  });

  misto.appendChild(kl);
  misto.appendChild(leg);
  return kl;
}

// Zvýrazní klávesu (a Shift), kterou máš zmáčknout teď
function zvyrazni(kl, znak) {
  kl.querySelectorAll(".klavesa.dalsi").forEach(function (el) { el.classList.remove("dalsi"); });
  const kde = KDE_JE[znak];
  if (!kde) return "";
  kl.querySelector('[data-klic="' + CSS.escape(kde.klic) + '"]').classList.add("dalsi");
  let rada = JMENA_PRSTU[kde.prst];
  if (kde.shift) {
    // Shift mačká malík druhé ruky
    const levaRuka = kde.prst[0] === "l";
    kl.querySelector('[data-klic="' + (levaRuka ? "ShiftP" : "ShiftL") + '"]').classList.add("dalsi");
    rada = rada + " + " + (levaRuka ? "pravý" : "levý") + " malík na Shift";
  }
  return rada;
}

function blikni(kl, znak) {
  const kde = KDE_JE[znak] || KDE_JE[znak.toLowerCase()];
  if (!kde) return;
  const el = kl.querySelector('[data-klic="' + CSS.escape(kde.klic) + '"]');
  el.classList.add("spatne-stisk");
  setTimeout(function () { el.classList.remove("spatne-stisk"); }, 250);
}

// --- 5c) Samotné psaní (společné pro lekci i test) ---
// nastaveni: { nadpis, tip, text, limit (sekundy nebo null), konec(vysledek) }
function psaci(nastaveni) {
  uklid();
  koren.innerHTML = `
    <div class="hra-hlavicka">
      <a class="odkaz" href="#" id="zpet-lekce">← Lekce</a>
      <span class="psani-staty"></span>
    </div>
    <h2 class="psani-nadpis"></h2>
    <p class="psani-tip"></p>
    <div class="karta psani-text" tabindex="0"></div>
    <p class="psani-prst"></p>
    <p class="psani-varovani"></p>
    <div class="psani-klavesnice"></div>`;

  koren.querySelector(".psani-nadpis").textContent = nastaveni.nadpis;
  koren.querySelector(".psani-tip").textContent = nastaveni.tip;
  koren.querySelector("#zpet-lekce").addEventListener("click", function (e) {
    e.preventDefault();
    seznamLekci();
  });

  // Text rozdělíme na jednotlivé znaky (každý ve vlastním <span>)
  const textEl = koren.querySelector(".psani-text");
  const znaky = [];
  for (const z of nastaveni.text) {
    const s = document.createElement("span");
    s.textContent = z;
    if (z === " ") s.className = "mezera";
    textEl.appendChild(s);
    znaky.push(s);
  }

  const kl = vytvorKlavesnici(koren.querySelector(".psani-klavesnice"));
  const prstEl = koren.querySelector(".psani-prst");
  const varovaniEl = koren.querySelector(".psani-varovani");
  const statyEl = koren.querySelector(".psani-staty");

  let pozice = 0;
  let spravne = 0;
  let chyby = 0;
  let zacatek = null;
  let hotovo = false;

  function vyhodnot() {
    // aspoň 3 sekundy, aby po prvních úhozech nevycházely nesmyslné rychlosti
    const minuty = zacatek ? Math.max((Date.now() - zacatek) / 60000, 0.05) : 0;
    return {
      rychlost: minuty > 0 ? Math.round(spravne / minuty) : 0,
      presnost: spravne + chyby > 0 ? Math.round(100 * spravne / (spravne + chyby)) : 100,
      chyby: chyby,
      znaku: spravne
    };
  }

  function prekresli() {
    znaky.forEach(function (s, i) { s.classList.toggle("aktualni", i === pozice); });
    if (pozice < znaky.length) {
      const rada = zvyrazni(kl, nastaveni.text[pozice]);
      prstEl.innerHTML = "👉 <b></b>";
      prstEl.querySelector("b").textContent = rada;
      znaky[pozice].scrollIntoView({ block: "nearest" });
    }
    const v = vyhodnot();
    let staty = "✔️ " + spravne + " · ❌ " + chyby + " · " + v.rychlost + " úhozů/min";
    if (nastaveni.limit) {
      const zbyva = zacatek ? Math.max(0, nastaveni.limit - Math.floor((Date.now() - zacatek) / 1000)) : nastaveni.limit;
      staty = "⏱️ " + zbyva + " s · " + staty;
    }
    statyEl.textContent = staty;
  }

  function skonci() {
    if (hotovo) return;
    hotovo = true;
    const v = vyhodnot();
    uklid();
    nastaveni.konec(v);
  }

  aktivniPosluchac = function (e) {
    if (hotovo) return;
    if (e.ctrlKey || e.altKey || e.metaKey) return;          // zkratky necháme být
    if (e.key.length !== 1) return;                           // Shift, Tab, šipky…
    e.preventDefault();                                       // mezerník nebude posouvat stránku

    if (!zacatek) {
      zacatek = Date.now();
      if (nastaveni.limit) {
        casovac = setInterval(function () {
          prekresli();
          if (Date.now() - zacatek >= nastaveni.limit * 1000) skonci();
        }, 250);
      }
    }

    const ocekavany = nastaveni.text[pozice];
    if (e.key === ocekavany) {
      znaky[pozice].classList.add("napsano");
      pozice = pozice + 1;
      spravne = spravne + 1;
      varovaniEl.textContent = "";
      if (pozice >= znaky.length) {
        if (nastaveni.dalsiText) {
          // test pokračuje dalším textem, dokud neuběhne čas
          nastaveni.text = nastaveni.text + " " + nastaveni.dalsiText();
          for (const z of nastaveni.text.slice(znaky.length)) {
            const s = document.createElement("span");
            s.textContent = z;
            if (z === " ") s.className = "mezera";
            textEl.appendChild(s);
            znaky.push(s);
          }
        } else {
          prekresli();
          skonci();
          return;
        }
      }
    } else {
      chyby = chyby + 1;
      znaky[pozice].classList.add("chyba");
      blikni(kl, e.key);

      // Nápověda, když má žák jiné rozložení klávesnice
      if ("ěščřžýáíé".indexOf(ocekavany) !== -1 && "23456789 0".indexOf(e.key) !== -1) {
        varovaniEl.textContent = "⚠️ Píšou se ti čísla místo písmen s háčky? Přepni si klávesnici na CZ (Win + mezerník).";
      } else if ((ocekavany === "z" && e.key === "y") || (ocekavany === "y" && e.key === "z")) {
        varovaniEl.textContent = "⚠️ Máš prohozené z a y? Nejspíš máš anglickou klávesnici – přepni na CZ (Win + mezerník).";
      }
    }
    prekresli();
  };
  document.addEventListener("keydown", aktivniPosluchac);
  prekresli();
}

// --- 5d) Lekce ---
function cviceni(index) {
  const lekce = LEKCE[index];
  psaci({
    nadpis: "Lekce " + (index + 1) + ": " + lekce.nazev,
    tip: lekce.tip,
    text: textLekce(index),
    limit: null,
    konec: function (v) {
      const splneno = v.presnost >= 90;
      if (splneno) {
        const postup = nactiPostup();
        const stare = postup.lekce[index];
        if (!stare || v.rychlost > stare.rychlost) {
          postup.lekce[index] = { rychlost: v.rychlost, presnost: v.presnost };
          ulozPostup(postup);
        }
      }
      vysledek({
        nadpis: splneno ? "Lekce splněna! ⭐" : "Ještě to zkus",
        text: splneno
          ? "Skvělé! Přesnost " + v.presnost + " % je nad 90 %."
          : "Přesnost " + v.presnost + " % – potřebuješ aspoň 90 %. Zpomal a dívej se na obrazovku, ne na klávesy.",
        v: v,
        znovu: function () { cviceni(index); },
        dalsi: splneno && index + 1 < LEKCE.length ? function () { cviceni(index + 1); } : null
      });
    }
  });
}

// --- 5e) Test na 60 sekund ---
function test() {
  let poradi = zamichej(VETY);
  let i = 0;
  function dalsiVeta() {
    if (i >= poradi.length) { poradi = zamichej(VETY); i = 0; }
    i = i + 1;
    return poradi[i - 1];
  }

  psaci({
    nadpis: "⏱️ Test rychlosti – 60 sekund",
    tip: "Čas se spustí prvním úhozem. Piš, dokud nevyprší.",
    text: dalsiVeta() + " " + dalsiVeta(),
    dalsiText: dalsiVeta,
    limit: 60,
    konec: function (v) {
      // u testu počítáme rychlost přesně na celou minutu
      v.rychlost = v.znaku;
      const postup = nactiPostup();
      const rekord = !postup.test || v.rychlost > postup.test.rychlost;
      if (rekord && v.presnost >= 80) {
        postup.test = { rychlost: v.rychlost, presnost: v.presnost };
        ulozPostup(postup);
      }
      vysledek({
        nadpis: rekord && v.presnost >= 80 ? "Nový rekord! 🏆" : "Test hotový",
        text: v.presnost < 80
          ? "Rekord se počítá jen s přesností aspoň 80 %. Zkus psát pomaleji a přesněji."
          : "Začátečníci píšou kolem 60–100 úhozů za minutu, zkušení přes 250.",
        v: v,
        znovu: test,
        dalsi: null
      });
    }
  });
}

// --- 5f) Výsledek ---
function vysledek(r) {
  uklid();
  koren.innerHTML = `
    <div class="karta hra-uvod">
      <h1></h1>
      <div class="psani-vysledky">
        <div><span class="vysledek">${r.v.rychlost}</span><small>úhozů za minutu</small></div>
        <div><span class="vysledek">${r.v.presnost} %</span><small>přesnost</small></div>
        <div><span class="vysledek">${r.v.chyby}</span><small>chyb</small></div>
      </div>
      <p class="psani-zprava"></p>
      <div class="ovladani" style="justify-content: center; flex-wrap: wrap;">
        ${r.dalsi ? '<button id="dalsi">Další lekce →</button>' : ""}
        <button id="znovu" class="vedlejsi">Zkusit znovu</button>
        <button id="seznam" class="vedlejsi">Seznam lekcí</button>
      </div>
    </div>`;
  koren.querySelector("h1").textContent = r.nadpis;
  koren.querySelector(".psani-zprava").textContent = r.text;
  if (r.dalsi) koren.querySelector("#dalsi").addEventListener("click", r.dalsi);
  koren.querySelector("#znovu").addEventListener("click", r.znovu);
  koren.querySelector("#seznam").addEventListener("click", seznamLekci);
}

seznamLekci();
