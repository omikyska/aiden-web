// =========================================================
// hry/zkratky.js – Zkratkový mistr
// Klávesové zkratky šetří čas. Zkratky s Ctrl zkoušíš rovnou
// na klávesnici, systémové zkratky (Win, Alt+Tab…) vybíráš
// z možností – ty by prohlížeč nepustil k nám.
// =========================================================

const H = AidenHra;

// Zkratky, které zachytíme přímo na stránce: [písmeno, co dělá, kde se hodí]
const CTRL_ZKRATKY = {
  zaklad: [
    ["c", "Kopírovat", "Zkopíruje označený text nebo soubor do schránky."],
    ["v", "Vložit", "Vloží obsah schránky tam, kde je kurzor."],
    ["x", "Vyjmout", "Přesune označené do schránky – na původním místě zmizí."],
    ["z", "Zpět (vrátit poslední krok)", "Zachránce! Vrátí poslední změnu."],
    ["a", "Označit vše", "Označí celý text nebo všechny soubory ve složce."],
    ["s", "Uložit", "Uloží rozdělanou práci. Mačkej často!"]
  ],
  pokrocily: [
    ["y", "Znovu (opak Zpět)", "Vrátí krok, který jsi vrátil(a) přes Ctrl + Z."],
    ["f", "Najít na stránce", "Otevře hledání textu v dokumentu nebo na webu."],
    ["p", "Tisk", "Otevře okno pro tisk."],
    ["b", "Tučné písmo", "V textovém editoru udělá označený text tučný."],
    ["i", "Kurzíva", "Nakloní označený text."],
    ["u", "Podtržení", "Podtrhne označený text."]
  ]
};

// Zkratky na výběr z možností
const SYSTEMOVE = [
  { otazka: "Máš otevřených víc oken. Jak se rychle přepneš do jiného?", spravne: "Alt + Tab", vysvetleni: "Alt + Tab přepíná okna. Drž Alt a opakovaně mačkej Tab." },
  { otazka: "Chceš rychle schovat všechna okna a vidět plochu.", spravne: "Win + D", vysvetleni: "Win + D (Desktop) zobrazí plochu. Druhým stiskem se okna vrátí." },
  { otazka: "Program zamrzl a nejde zavřít. Čím otevřeš Správce úloh?", spravne: "Ctrl + Shift + Esc", vysvetleni: "Ctrl + Shift + Esc otevře Správce úloh, kde zamrzlý program ukončíš." },
  { otazka: "Jak v prohlížeči otevřeš novou kartu?", spravne: "Ctrl + T", vysvetleni: "Ctrl + T = nová karta (Tab)." },
  { otazka: "Jak v prohlížeči zavřeš aktuální kartu?", spravne: "Ctrl + W", vysvetleni: "Ctrl + W zavře kartu. Omylem? Ctrl + Shift + T ji vrátí." },
  { otazka: "Stránka se nenačetla. Jak ji obnovíš?", spravne: "F5", vysvetleni: "F5 stránku načte znovu." },
  { otazka: "Odcházíš od počítače ve škole. Jak ho rychle zamkneš?", spravne: "Win + L", vysvetleni: "Win + L (Lock) zamkne počítač. Nikdo pak nebude pracovat pod tvým účtem." },
  { otazka: "Jak rychle otevřeš Průzkumník souborů?", spravne: "Win + E", vysvetleni: "Win + E (Explorer) otevře Průzkumník souborů." },
  { otazka: "Chceš vyfotit jen část obrazovky.", spravne: "Win + Shift + S", vysvetleni: "Win + Shift + S spustí výstřižek – označíš myší, co chceš vyfotit." },
  { otazka: "Jak zavřeš celé okno programu?", spravne: "Alt + F4", vysvetleni: "Alt + F4 zavře aktivní okno. Na ploše nabídne vypnutí počítače." }
];
const VSECHNY_MOZNOSTI = SYSTEMOVE.map(function (s) { return s.spravne; });

let aktivniPosluchac = null;   // poslouchání klávesnice z předchozí úlohy

function vytvorUlohu(obt, poradi) {
  let ctrl;
  if (obt === "zaklad") ctrl = CTRL_ZKRATKY.zaklad;
  else ctrl = CTRL_ZKRATKY.zaklad.concat(CTRL_ZKRATKY.pokrocily);

  // Profík: střídá Ctrl zkratky a systémové zkratky
  if (obt === "profik" && poradi % 2 === 1) {
    return { typ: "vyber", z: H.vyber(SYSTEMOVE) };
  }
  if (obt === "pokrocily" && poradi % 4 === 3) {
    return { typ: "vyber", z: H.vyber(SYSTEMOVE) };
  }
  // pokročilý a profík dávají přednost novým zkratkám
  const zdroj = obt === "zaklad" ? ctrl : (Math.random() < 0.6 ? CTRL_ZKRATKY.pokrocily : ctrl);
  return { typ: "ctrl", z: H.vyber(zdroj) };
}

function vykresli(u, misto, hotovo) {
  if (aktivniPosluchac) document.removeEventListener("keydown", aktivniPosluchac);
  aktivniPosluchac = null;

  if (u.typ === "vyber") {
    misto.innerHTML = "<h2></h2><p>Vyber správnou zkratku.</p>";
    H.text(misto.querySelector("h2"), "⌨️ " + u.z.otazka);
    const spatne = H.zamichej(VSECHNY_MOZNOSTI.filter(function (m) { return m !== u.z.spravne; })).slice(0, 3);
    H.moznosti(misto, spatne.concat([u.z.spravne]), u.z.spravne, hotovo, u.z.vysvetleni);
    return;
  }

  const pismeno = u.z[0];
  misto.innerHTML = `<h2>Stiskni zkratku: <span class="cil"></span></h2>
    <div class="fake-okno">
      <div class="okno-lista"><span>📝 Poznámky.txt</span><span>— ☐ ✕</span></div>
      <div class="fake-text">Tady pracuješ s textem. Zmáčkni na klávesnici zkratku, která udělá: <b class="cil2"></b></div>
    </div>
    <p class="zkratky-stav">⌨️ Čekám na tvou zkratku… (drž <kbd>Ctrl</kbd> a zmáčkni písmeno)</p>`;
  H.text(misto.querySelector(".cil"), u.z[1]);
  H.text(misto.querySelector(".cil2"), u.z[1]);

  let hotovoUz = false;
  aktivniPosluchac = function (e) {
    if (hotovoUz) return;
    if (["Control", "Shift", "Alt", "Meta"].indexOf(e.key) !== -1) return;   // samotný modifikátor
    if (!e.ctrlKey) {
      if (e.key === "Enter" || e.key === "Tab") return;
      misto.querySelector(".zkratky-stav").textContent = "Zkratka začíná klávesou Ctrl – drž ji a k tomu zmáčkni písmeno.";
      return;
    }
    const klavesa = e.key.toLowerCase();
    if (klavesa.length !== 1) return;
    e.preventDefault();           // prohlížeč zkratku neprovede (třeba tisk)
    hotovoUz = true;
    document.removeEventListener("keydown", aktivniPosluchac);
    aktivniPosluchac = null;

    const ok = klavesa === pismeno;
    const stav = misto.querySelector(".zkratky-stav");
    stav.innerHTML = 'Zmáčkl(a) jsi: <kbd>Ctrl</kbd> + <kbd></kbd>';
    stav.querySelectorAll("kbd")[1].textContent = klavesa.toUpperCase();
    misto.querySelector(".fake-okno").classList.add(ok ? "ok" : "chyba");
    hotovo(ok, "Ctrl + " + pismeno.toUpperCase() + " = " + u.z[1] + ". " + u.z[2]);
  };
  document.addEventListener("keydown", aktivniPosluchac);
}

H.spust({
  nazev: "Zkratkový mistr",
  ikona: "⚡",
  popis: "Profíci nepotřebují myš. Nauč se klávesové zkratky, které ti ušetří spoustu času ve škole i doma.",
  jakHrat: "Když se objeví úkol „Stiskni zkratku“, drž Ctrl a zmáčkni správné písmeno přímo na klávesnici. U zkratek s klávesou Windows (Win) nebo Alt vybíráš z možností – ty by si prohlížeč nechal pro sebe.",
  obtiznosti: [
    { id: "zaklad", nazev: "Základ", popis: "Kopírovat, vložit, vyjmout, zpět, uložit" },
    { id: "pokrocily", nazev: "Pokročilý", popis: "Hledání, tisk, formátování textu" },
    { id: "profik", nazev: "Profík", popis: "Vše + zkratky Windows a prohlížeče" }
  ],
  pocetUloh: 8,
  vytvorUlohu: vytvorUlohu,
  vykresli: vykresli
});
