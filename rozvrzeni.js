// =========================================================
// rozvrzeni.js – společná horní navigace a patička
//
// Navigaci a patičku chceme mít na všech stránkách stejnou.
// Místo kopírování do každého HTML souboru ji vytvoří tenhle
// skript. Když přidáš odkaz sem, objeví se všude najednou.
//
// Je tu i seznam všech her (AIDEN_HRY) – používá ho menu,
// úvodní stránka i rozbalovací nabídka „Hry“.
// =========================================================

const AIDEN_HRY = [
  { odkaz: "hra-bloky.html", ikona: "🧩", nazev: "Doveď data do procesoru", kategorie: "Programování",
    popis: "Programuj skládáním bloků. Naučíš se kroky, otáčení a opakování.", stitek: "Blokové programování · 3 úrovně" },
  { odkaz: "pocitac.html", ikona: "💻", nazev: "Virtuální počítač", kategorie: "Programování",
    popis: "Vlastní počítač s plochou a soubory. Uč se Python s lekcemi a misemi – nic nerozbiješ.", stitek: "Python · 11 lekcí · 15 misí" },
  { odkaz: "hry/robot.html", ikona: "🤖", nazev: "Robot kurýr", kategorie: "Programování",
    popis: "Přečti program jako počítač a urči, kam robot doveze balík. Kroky, otáčení a cykly.", stitek: "Algoritmy · čtení programu" },
  { odkaz: "hry/psani-vsemi-deseti.html", ikona: "⌨️", nazev: "Desetiprstý trenér", kategorie: "Práce s počítačem",
    popis: "Nauč se psát všemi deseti bez dívání na klávesy. Barevná klávesnice ukáže, který prst použít.", stitek: "Psaní · 16 lekcí · test rychlosti" },
  { odkaz: "hry/zkratky.html", ikona: "⚡", nazev: "Zkratkový mistr", kategorie: "Práce s počítačem",
    popis: "Kopíruj, vkládej a ukládej bez myši. Trénuj klávesové zkratky přímo na klávesnici.", stitek: "Systémy · ovládání počítače" },
  { odkaz: "hry/binarni.html", ikona: "🔐", nazev: "Binární trezor", kategorie: "Data a šifry",
    popis: "Odemykej trezor binárním kódem. Pochopíš, jak počítač ukládá čísla pomocí 0 a 1.", stitek: "Data · dvojková soustava" },
  { odkaz: "hry/sifry.html", ikona: "🕵️", nazev: "Šifrovací agent", kategorie: "Data a šifry",
    popis: "Lušti Morseovku, číselné kódy a Caesarovu šifru. Prolom tajnou zprávu bez klíče!", stitek: "Data · kódy a šifry" },
  { odkaz: "hry/data.html", ikona: "📊", nazev: "Datová laboratoř", kategorie: "Data a šifry",
    popis: "Řaď a filtruj tabulky, počítej součty a průměry a odhal chybný údaj v datech.", stitek: "Data · tabulky" },
  { odkaz: "hry/phishing.html", ikona: "🎣", nazev: "Phishing detektiv", kategorie: "Bezpečnost",
    popis: "Které e-maily jsou podvod? Odhal falešné adresy, výhry a žádosti o heslo.", stitek: "Bezpečnost · e-maily" },
  { odkaz: "hry/overovna.html", ikona: "🔍", nazev: "Ověřovna zpráv", kategorie: "Bezpečnost",
    popis: "Fakt, nebo názor? Reklama, nebo rada? Nauč se poznat, čemu na internetu věřit.", stitek: "Informace · kritické myšlení" }
];

// Uložený režim nastavíme hned, ještě než se vytvoří lišta
try {
  if (localStorage.getItem("aiden-rezim") === "svetly") document.documentElement.dataset.rezim = "svetly";
} catch (e) { /* localStorage nemusí být dostupný */ }

(function () {
  // Kde leží kořen webu? Stránky ve složce hry/ musí odkazovat o úroveň výš.
  const skript = document.currentScript;
  const koren = skript ? skript.getAttribute("src").replace("rozvrzeni.js", "") : "";
  const cesta = location.pathname.split("/").pop() || "index.html";

  function odkaz(adresa) { return koren + adresa; }

  // ---------- Horní navigace ----------
  const hryNabidka = AIDEN_HRY.map(function (h) {
    return `<a href="${odkaz(h.odkaz)}"><span>${h.ikona}</span><b>${h.nazev}</b><small>${h.kategorie}</small></a>`;
  }).join("");

  const nav = document.createElement("header");
  nav.className = "navigace";
  nav.innerHTML = `
    <div class="nav-vnitrek">
      <a class="logo" href="${odkaz("index.html")}"><span class="pismeno-a">A</span>iden</a>
      <nav class="nav-odkazy">
        <a href="${odkaz("menu.html#lekce")}" data-sekce="lekce">📘 Lekce</a>
        <a href="${odkaz("menu.html#procvicovani")}" data-sekce="procvicovani">✏️ Procvičování</a>
        <div class="nav-rozbal">
          <a href="${odkaz("menu.html#hry")}" data-sekce="hry">🎮 Hry <span class="nav-sipka">▾</span></a>
          <div class="nav-nabidka">
            <div class="nav-nabidka-mrizka">${hryNabidka}</div>
            <a class="nav-vse" href="${odkaz("menu.html#hry")}">Zobrazit všechny hry →</a>
          </div>
        </div>
        <a href="${odkaz("pro-ucitele.html")}" data-stranka="pro-ucitele.html">🎓 Pro učitele</a>
        <a href="${odkaz("o-projektu.html")}" data-stranka="o-projektu.html">ℹ️ O projektu</a>
        <a class="nav-cta" href="${odkaz("menu.html")}">Začít se učit</a>
      </nav>
      <button class="prepinac-rezimu" type="button"></button>
      <button class="nav-hamburger" aria-label="Otevřít nabídku" aria-expanded="false"><span></span><span></span><span></span></button>
    </div>`;

  // ---------- Světlý / tmavý režim ----------
  // Volbu si pamatujeme v prohlížeči (localStorage), aby platila na všech stránkách.
  const prepinac = nav.querySelector(".prepinac-rezimu");
  function nastavRezim(rezim) {
    document.documentElement.dataset.rezim = rezim;
    const svetly = rezim === "svetly";
    prepinac.textContent = svetly ? "🌙" : "☀️";
    prepinac.title = svetly ? "Přepnout na tmavý režim" : "Přepnout na světlý režim";
    prepinac.setAttribute("aria-label", prepinac.title);
  }
  prepinac.addEventListener("click", function () {
    const novy = document.documentElement.dataset.rezim === "svetly" ? "tmavy" : "svetly";
    try { localStorage.setItem("aiden-rezim", novy); } catch (e) { /* soukromé okno */ }
    nastavRezim(novy);
  });
  nastavRezim(document.documentElement.dataset.rezim === "svetly" ? "svetly" : "tmavy");

  // Zvýrazni, kde právě jsem
  function zvyrazni() {
    const sekce = location.hash.replace("#", "");
    nav.querySelectorAll(".nav-odkazy a[data-sekce], .nav-odkazy a[data-stranka]").forEach(function (a) {
      let aktivni = false;
      if (a.dataset.stranka) aktivni = cesta === a.dataset.stranka;
      else if (cesta === "menu.html") aktivni = sekce === a.dataset.sekce;
      else if (a.dataset.sekce === "lekce") aktivni = cesta === "lekce.html";
      else if (a.dataset.sekce === "procvicovani") aktivni = cesta === "kviz.html";
      else if (a.dataset.sekce === "hry") aktivni = location.pathname.indexOf("/hry/") !== -1 || cesta === "hra-bloky.html" || cesta === "pocitac.html";
      a.classList.toggle("aktivni", aktivni);
    });
  }
  window.addEventListener("hashchange", zvyrazni);

  // Mobilní „hamburger“ menu
  const hamburger = nav.querySelector(".nav-hamburger");
  hamburger.addEventListener("click", function () {
    const otevreno = nav.classList.toggle("otevreno");
    hamburger.setAttribute("aria-expanded", otevreno);
  });
  nav.querySelectorAll(".nav-odkazy a").forEach(function (a) {
    a.addEventListener("click", function () { nav.classList.remove("otevreno"); });
  });

  // Lišta, která po odscrollování dostane tmavší pozadí
  window.addEventListener("scroll", function () {
    nav.classList.toggle("posunuto", window.scrollY > 20);
  });

  // Starou lištu nahradíme. Odkaz „← Zpět…“ přesuneme nad obsah.
  const stara = document.querySelector("header.lista");
  if (stara) {
    const zpet = stara.querySelector(".zpet");
    const main = document.querySelector("main");
    if (zpet && main) {
      const drobecky = document.createElement("div");
      drobecky.className = "drobecky";
      zpet.className = "zpet";
      drobecky.appendChild(zpet);
      // dáme ho PŘED <main> (některé stránky si obsah <main> celý přepisují)
      // a se stejnou šířkou, jakou má obsah stránky
      drobecky.style.maxWidth = getComputedStyle(main).maxWidth;
      main.before(drobecky);
    }
    stara.remove();
  }
  document.body.prepend(nav);
  if (document.body.classList.contains("uvod")) nav.classList.add("pruhledna");
  zvyrazni();

  // ---------- Patička ----------
  // Na virtuálním počítači a v trenažéru psaní patička nepřekáží – je až dole.
  const pata = document.createElement("footer");
  pata.className = "paticka";
  pata.innerHTML = `
    <div class="paticka-vnitrek">
      <div class="paticka-o-nas">
        <a class="logo" href="${odkaz("index.html")}"><span class="pismeno-a">A</span>iden</a>
        <p>Interaktivní informatika pro 2. stupeň ZŠ. Lekce, kvízy a hry podle RVP – zdarma a bez registrace.</p>
        <span class="stitek">🚀 Studentská firma</span>
      </div>
      <div>
        <h4>Učení</h4>
        <a href="${odkaz("menu.html#lekce")}">Lekce</a>
        <a href="${odkaz("menu.html#procvicovani")}">Procvičování</a>
        <a href="${odkaz("pocitac.html")}">Virtuální počítač</a>
        <a href="${odkaz("hry/psani-vsemi-deseti.html")}">Psaní všemi deseti</a>
      </div>
      <div>
        <h4>Hry</h4>
        <a href="${odkaz("hra-bloky.html")}">Blokové programování</a>
        <a href="${odkaz("hry/sifry.html")}">Šifrovací agent</a>
        <a href="${odkaz("hry/phishing.html")}">Phishing detektiv</a>
        <a href="${odkaz("menu.html#hry")}">Všechny hry →</a>
      </div>
      <div>
        <h4>Informace</h4>
        <a href="${odkaz("pro-ucitele.html")}">Pro učitele</a>
        <a href="${odkaz("o-projektu.html")}">O projektu</a>
        <a href="${odkaz("index.html#otazky")}">Časté otázky</a>
      </div>
    </div>
    <div class="paticka-spodek">
      <span>© ${new Date().getFullYear()} AIden</span>
      <span>Obsah vychází z RVP ZV 2021 · Informatika · 2. stupeň</span>
    </div>`;
  document.body.appendChild(pata);
})();
