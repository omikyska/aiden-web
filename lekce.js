// =========================================================
// lekce.js – vykreslí jednu lekci z obsah.js
// Adresa lekce.html?id=sifry → najde lekci s id "sifry"
// =========================================================

const id = new URLSearchParams(location.search).get("id");
const poradi = LEKCE.findIndex(function (l) { return l.id === id; });
const misto = document.getElementById("lekce");

if (poradi === -1) {
  misto.innerHTML = `<h1>Lekce nenalezena</h1><p><a class="tlacitko" href="menu.html#lekce">Zpět na lekce</a></p>`;
} else {
  const l = LEKCE[poradi];
  const dalsi = LEKCE[poradi + 1];
  document.title = l.nazev + " – AIden";

  let html = `
    <p class="pocitadlo">${l.rocnik}. ročník · ${OKRUHY[l.okruh]}</p>
    <h1>${l.ikona} ${l.nazev}</h1>
    <p>${l.uvod}</p>
    <div class="mrizka">`;

  l.karty.forEach(function (k, i) {
    html += `
      <section class="karta soucastka">
        <div class="ikona">${k.ikona}</div>
        <div>
          <h2>${k.nadpis}</h2>
          <p>${k.text}</p>
          ${k.kod ? `<pre class="kod" data-kod="${i}"></pre>` : ""}
          ${k.prirovnani ? `<p class="prirovnani">${k.prirovnani}</p>` : ""}
        </div>
      </section>`;
  });

  html += `</div>`;

  if (l.odkaz) {
    html += `<p style="margin-top: 24px;"><a class="odkaz" href="${l.odkaz.href}">${l.odkaz.text}</a></p>`;
  }

  html += `
    <section class="karta" style="margin-top: 32px; text-align: center;">
      <h2>Shrnutí</h2>
      <p>${l.shrnuti}</p>
      <div class="ovladani" style="justify-content: center; flex-wrap: wrap;">
        <a class="tlacitko" href="kviz.html?id=${l.id}">Procvičit v kvízu →</a>
        ${dalsi ? `<a class="tlacitko vedlejsi" href="lekce.html?id=${dalsi.id}">Další lekce: ${dalsi.nazev}</a>` : ""}
      </div>
      <p class="rvp">Podle RVP ZV, očekávané výstupy: ${l.rvp.join(", ")}</p>
    </section>`;

  misto.innerHTML = html;

  // Ukázky kódu vkládáme jako obyčejný text (textContent),
  // aby se znaky jako < nebo > zobrazily přesně tak, jak jsou.
  document.querySelectorAll("pre.kod").forEach(function (pre) {
    pre.textContent = l.karty[pre.dataset.kod].kod;
  });
}
