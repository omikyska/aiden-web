// =========================================================
// ucitele.js – tabulka lekcí a výstupů RVP pro učitele
// Data bere z obsah.js, takže se tabulka aktualizuje sama,
// když přidáš novou lekci.
// =========================================================

// Zkrácené znění očekávaných výstupů (RVP ZV 2021, Informatika, 2. stupeň)
const VYSTUPY = {
  "I-9-1-01": "získá z dat informace, interpretuje je a odhaluje chyby v cizích interpretacích dat",
  "I-9-1-02": "navrhuje a porovnává různé způsoby kódování dat pro uložení a přenos",
  "I-9-1-03": "vymezí problém, určí potřebné informace a modeluje situaci grafy nebo schématy",
  "I-9-1-04": "zhodnotí, zda model obsahuje všechna potřebná data, najde v modelu chybu a opraví ji",
  "I-9-2-01": "po přečtení kroků algoritmu nebo programu vysvětlí postup a určí řešený problém",
  "I-9-2-02": "rozdělí problém na části a navrhne a popíše kroky k jejich řešení",
  "I-9-2-05": "v blokově orientovaném jazyce vytvoří přehledný program, používá opakování, větvení a proměnné",
  "I-9-2-06": "ověří správnost postupu, najde a opraví chybu",
  "I-9-3-01": "vysvětlí účel informačních systémů, které používá, jejich prvky a vztahy a zvažuje rizika",
  "I-9-3-02": "nastaví zobrazení, řazení a filtrování dat v tabulce a využívá funkce pro zpracování dat",
  "I-9-3-03": "vymezí problém řešený evidencí dat, sestaví tabulku a nastaví pravidla práce se záznamy",
  "I-9-3-04": "evidenci vyzkouší, zhodnotí její funkčnost a navrhne úpravu",
  "I-9-4-01": "popíše funkci počítače po stránce hardwaru i operačního systému",
  "I-9-4-02": "ukládá a spravuje data ve vhodném formátu pro další zpracování či přenos",
  "I-9-4-03": "vybere způsob připojení zařízení do sítě, uvede příklady sítí a jejich znaky",
  "I-9-4-04": "poradí si s typickými závadami a chybovými stavy počítače",
  "I-9-4-05": "usměrní svou činnost tak, aby minimalizoval riziko ztráty či zneužití dat"
};

// Které hry patří k okruhům
const HRY_OKRUHU = {
  data: ["hry/binarni.html", "hry/sifry.html", "hry/data.html"],
  algoritmy: ["hra-bloky.html", "hry/robot.html", "pocitac.html"],
  systemy: ["hry/data.html", "hry/overovna.html"],
  technologie: ["hry/psani-vsemi-deseti.html", "hry/zkratky.html", "hry/phishing.html"]
};

// ---------- Tabulka lekcí s filtrem podle ročníku ----------
const radky = document.getElementById("rvp-radky");
let vybranyRocnik = 0;   // 0 = všechny

function vykresliTabulku() {
  radky.innerHTML = "";
  LEKCE.filter(function (l) { return vybranyRocnik === 0 || l.rocnik === vybranyRocnik; }).forEach(function (l) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><span class="rocnik-znacka">${l.rocnik}.</span></td>
      <td><a class="odkaz" href="lekce.html?id=${l.id}">${l.ikona} ${l.nazev}</a><br><small>asi ${l.minuty} min · kvíz ${l.kviz.length} otázek</small></td>
      <td><span class="stitek">${OKRUHY[l.okruh]}</span></td>
      <td>${l.rvp.map(function (k) { return `<span class="kod" title="${VYSTUPY[k] || ""}">${k}</span>`; }).join(" ")}</td>
      <td class="akce"><a href="kviz.html?id=${l.id}" title="Kvíz">✏️</a></td>`;
    radky.appendChild(tr);
  });
}

const filtr = document.getElementById("filtr-rocniku");
[0, 6, 7, 8, 9].forEach(function (r) {
  const b = document.createElement("button");
  b.className = "cip-filtr" + (r === 0 ? " aktivni" : "");
  b.textContent = r === 0 ? "Všechny ročníky" : r + ". ročník";
  b.addEventListener("click", function () {
    vybranyRocnik = r;
    filtr.querySelectorAll("button").forEach(function (x) { x.classList.toggle("aktivni", x === b); });
    vykresliTabulku();
  });
  filtr.appendChild(b);
});
vykresliTabulku();

// ---------- Výstupy a lekce, které je pokrývají ----------
const vystupyEl = document.getElementById("vystupy");
Object.keys(OKRUHY).forEach(function (okruh, i) {
  const blok = document.createElement("details");
  blok.className = "vystup-blok";
  if (i === 0) blok.open = true;
  let html = `<summary>${OKRUHY[okruh]}</summary><ul>`;
  Object.keys(VYSTUPY).filter(function (k) { return k.charAt(4) === String(i + 1); }).forEach(function (kod) {
    const lekce = LEKCE.filter(function (l) { return l.rvp.indexOf(kod) !== -1; });
    html += `<li><span class="kod">${kod}</span> ${VYSTUPY[kod]}<div class="vystup-lekce">` +
      (lekce.length
        ? lekce.map(function (l) { return `<a href="lekce.html?id=${l.id}">${l.ikona} ${l.nazev}</a>`; }).join("")
        : "<em>zatím připravujeme</em>") +
      "</div></li>";
  });
  blok.innerHTML = html + "</ul>";
  vystupyEl.appendChild(blok);
});

// ---------- Hry k okruhům ----------
const hryEl = document.getElementById("hry-okruhy");
Object.keys(HRY_OKRUHU).forEach(function (okruh) {
  const karta = document.createElement("div");
  karta.className = "karta";
  let html = `<h3>${OKRUHY[okruh]}</h3>`;
  HRY_OKRUHU[okruh].forEach(function (adresa) {
    const h = AIDEN_HRY.find(function (x) { return x.odkaz === adresa; });
    if (h) html += `<a class="hra-odkaz" href="${h.odkaz}">${h.ikona} ${h.nazev}</a>`;
  });
  karta.innerHTML = html;
  hryEl.appendChild(karta);
});
