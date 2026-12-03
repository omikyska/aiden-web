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

    html += `<h2 class="rocnik">${rocnik}. ročník</h2><div class="mrizka">`;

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

    html += "</div>";
  });

  return html;
}

document.getElementById("panel-lekce").innerHTML = vytvorSeznam("lekce");
document.getElementById("panel-procvicovani").innerHTML = vytvorSeznam("kviz");
document.getElementById("pocet-lekci").textContent = LEKCE.length + " lekcí";
document.getElementById("pocet-kvizu").textContent = LEKCE.length + " kvízů";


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

