// =========================================================
// menu.js – rozcestník (3 bannery) a seznamy Lekce / Procvičování / Hry
// Seznam lekcí a kvízů se vytváří z obsah.js (LEKCE, OKRUHY).
// =========================================================

const ROCNIKY = [6, 7, 8, 9];

// Vytvoří seznam karet rozdělený podle ročníků.
// typ = "lekce" nebo "kviz"
function vytvorSeznam(typ) {
  let html = "";

  if (typ === "lekce") {
    html += "<p>Lekce podle Rámcového vzdělávacího programu pro 2. stupeň ZŠ.</p>";
  } else {
    html += "<p>Ke každé lekci jeden kvíz. Chyby si můžeš hned zopakovat.</p>";
  }

  ROCNIKY.forEach(function (rocnik) {
    const lekceRocniku = LEKCE.filter(function (l) { return l.rocnik === rocnik; });

    // Každý ročník je „zarolovaný“ – témata se ukážou až po rozkliknutí
    html += `<details class="rocnik-blok">
      <summary><span class="rocnik-cislo">${rocnik}.</span> ročník
        <small>${lekceRocniku.length} ${typ === "lekce" ? (lekceRocniku.length < 5 ? "témata" : "témat") : (lekceRocniku.length < 5 ? "kvízy" : "kvízů")}</small><span class="rocnik-sipka">▾</span>
      </summary>
      <div class="mrizka">`;

    lekceRocniku.forEach(function (l) {
      const odkaz = typ === "lekce" ? `lekce.html?id=${l.id}` : `kviz.html?id=${l.id}`;
      const popis = typ === "lekce"
        ? `asi ${l.minuty} minut`
        : `${l.kviz.length} otázek`;

      html += `
        <a class="karta karta-odkaz" href="${odkaz}">
          <div class="ikona">${typ === "lekce" ? l.ikona : "✏️"}</div>
          <h3>${typ === "kviz" ? "Kvíz: " : ""}${l.nazev}</h3>
          <span class="stitek">${OKRUHY[l.okruh]}</span>
          <small>${popis}</small>
        </a>`;
    });

    html += "</div></details>";
  });

  return html;
}

document.getElementById("panel-lekce").innerHTML = vytvorSeznam("lekce");
document.getElementById("panel-procvicovani").innerHTML = vytvorSeznam("kviz");
document.getElementById("pocet-lekci").textContent = LEKCE.length + " lekcí";
document.getElementById("pocet-kvizu").textContent = LEKCE.length + " kvízů";


// ---------- Hry: karty a filtr podle kategorie ----------
const seznamHer = document.getElementById("seznam-her");
const filtrHer = document.getElementById("filtr-her");

function vykresliHry(kategorie) {
  seznamHer.innerHTML = "";
  AIDEN_HRY.filter(function (h) { return kategorie === "Vše" || h.kategorie === kategorie; }).forEach(function (h) {
    const a = document.createElement("a");
    a.className = "karta karta-odkaz";
    a.href = h.odkaz;
    a.innerHTML = `<div class="ikona">${h.ikona}</div><h2></h2><p></p><span class="stitek"></span>`;
    a.querySelector("h2").textContent = h.nazev;
    a.querySelector("p").textContent = h.popis;
    a.querySelector(".stitek").textContent = h.stitek;
    seznamHer.appendChild(a);
  });
}

const KATEGORIE = ["Vše"];
AIDEN_HRY.forEach(function (h) { if (KATEGORIE.indexOf(h.kategorie) === -1) KATEGORIE.push(h.kategorie); });
KATEGORIE.forEach(function (k) {
  const b = document.createElement("button");
  b.className = "cip-filtr" + (k === "Vše" ? " aktivni" : "");
  const pocet = k === "Vše" ? AIDEN_HRY.length : AIDEN_HRY.filter(function (h) { return h.kategorie === k; }).length;
  b.textContent = k + " (" + pocet + ")";
  b.addEventListener("click", function () {
    filtrHer.querySelectorAll("button").forEach(function (x) { x.classList.toggle("aktivni", x === b); });
    vykresliHry(k);
  });
  filtrHer.appendChild(b);
});
vykresliHry("Vše");


// ---------- Hledání v lekcích, kvízech a hrách ----------
// Hledá bez ohledu na háčky a velká písmena („sifry“ najde „Šifry“).
function bezDiakritiky(t) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

const VSECHNO = [];
LEKCE.forEach(function (l) {
  const slova = l.nazev + " " + l.uvod + " " + OKRUHY[l.okruh] + " " + l.karty.map(function (k) { return k.nadpis; }).join(" ");
  VSECHNO.push({ typ: "Lekce", ikona: l.ikona, nazev: l.nazev, info: l.rocnik + ". ročník", odkaz: "lekce.html?id=" + l.id, text: slova });
  VSECHNO.push({ typ: "Kvíz", ikona: "✏️", nazev: "Kvíz: " + l.nazev, info: l.kviz.length + " otázek", odkaz: "kviz.html?id=" + l.id, text: slova });
});
AIDEN_HRY.forEach(function (h) {
  VSECHNO.push({ typ: "Hra", ikona: h.ikona, nazev: h.nazev, info: h.kategorie, odkaz: h.odkaz, text: h.nazev + " " + h.popis + " " + h.stitek });
});

const hledat = document.getElementById("hledat");
const vysledky = document.getElementById("vysledky");

hledat.addEventListener("input", function () {
  const dotaz = bezDiakritiky(hledat.value.trim());
  vysledky.innerHTML = "";
  if (dotaz.length < 2) return;

  const nalezene = VSECHNO.filter(function (v) {
    return bezDiakritiky(v.nazev + " " + v.text).indexOf(dotaz) !== -1;
  })
    // nejdřív ty, které mají hledané slovo přímo v názvu
    .sort(function (a, b) {
      return (bezDiakritiky(b.nazev).indexOf(dotaz) !== -1) - (bezDiakritiky(a.nazev).indexOf(dotaz) !== -1);
    })
    .slice(0, 8);

  if (nalezene.length === 0) {
    vysledky.innerHTML = '<p class="nic">Nic jsme nenašli. Zkus jiné slovo.</p>';
    return;
  }
  nalezene.forEach(function (v) {
    const a = document.createElement("a");
    a.href = v.odkaz;
    a.innerHTML = `<span class="v-ikona">${v.ikona}</span><span class="v-text"><b></b><small></small></span><span class="v-typ"></span>`;
    a.querySelector("b").textContent = v.nazev;
    a.querySelector("small").textContent = v.info;
    a.querySelector(".v-typ").textContent = v.typ;
    vysledky.appendChild(a);
  });
});


// Co ukázat, podle konce adresy:
//   menu.html               → rozcestník se třemi bannery
//   menu.html#lekce         → seznam lekcí (a záložky nahoře)
//   menu.html#procvicovani  → seznam kvízů
//   menu.html#hry           → výběr her
function ukazZalozku() {
  const vybrana = location.hash.replace("#", "") || "rozcestnik";
  const naRozcestniku = vybrana === "rozcestnik";

  document.querySelectorAll(".panel").forEach(function (panel) {
    panel.style.display = panel.id === "panel-" + vybrana ? "block" : "none";
  });

  document.querySelectorAll(".zalozky a").forEach(function (a) {
    a.classList.toggle("aktivni", a.dataset.zalozka === vybrana);
  });

  // Záložky a odkaz „Zpět na výběr“ jen mimo rozcestník
  document.getElementById("zalozky").style.display = naRozcestniku ? "none" : "flex";
  document.getElementById("zpet-rozcestnik").style.display = naRozcestniku ? "none" : "inline";

  window.scrollTo(0, 0);
}

// Spusť při načtení a pak pokaždé, když se změní # v adrese
window.addEventListener("hashchange", ukazZalozku);
ukazZalozku();

