// =========================================================
// lekce.js – vykreslí jednu lekci z obsah.js
// Adresa lekce.html?id=sifry → najde lekci s id "sifry"
//
// Lekce se ukazuje PO KROCÍCH: jeden barevný blok s vysvětlením,
// pod ním tlačítko „Další“. U každého bloku je i tlačítko
// „🤖 Vysvětli mi to jinak“ (AI asistent z asistent.js).
// =========================================================

const id = new URLSearchParams(location.search).get("id");
const poradi = LEKCE.findIndex(function (l) { return l.id === id; });
const misto = document.getElementById("lekce");

// Jemné pastelové barvy bloků – střídají se dokola
const BARVY = ["zelena", "modra", "fialova", "zluta", "ruzova"];

if (poradi === -1) {
  misto.innerHTML = `<h1>Lekce nenalezena</h1><p><a class="tlacitko" href="menu.html#lekce">Zpět na lekce</a></p>`;
} else {
  const l = LEKCE[poradi];
  const dalsi = LEKCE[poradi + 1];
  const pocet = l.karty.length;
  let ukazano = 1;          // kolik bloků už žák vidí
  document.title = l.nazev + " – AIden";

  let html = `
    <p class="pocitadlo">${l.rocnik}. ročník · ${OKRUHY[l.okruh]} · asi ${l.minuty} minut</p>
    <h1>${l.ikona} ${l.nazev}</h1>
    <p class="lekce-uvod">${l.uvod}</p>

    <div class="lekce-postup">
      <span id="krok-text"></span>
      <div class="postup-pruh"><div id="krok-pruh"></div></div>
      <button type="button" class="odkaz-tlacitko" id="ukaz-vse">Ukázat celou lekci</button>
    </div>

    <div class="bloky" id="bloky">`;

  l.karty.forEach(function (k, i) {
    html += `
      <section class="blok blok-${BARVY[i % BARVY.length]}" data-krok="${i}" ${i > 0 ? "hidden" : ""}>
        <div class="blok-hlava">
          <span class="blok-ikona">${k.ikona}</span>
          <div>
            <small>Krok ${i + 1} z ${pocet}</small>
            <h2>${k.nadpis}</h2>
          </div>
        </div>
        <p>${k.text}</p>
        ${k.kod ? `<pre class="kod" data-kod="${i}"></pre>` : ""}
        ${k.prirovnani ? `<p class="prirovnani">${k.prirovnani}</p>` : ""}
        <div class="blok-asistent"></div>
      </section>`;
  });

  html += `</div>
    <div class="lekce-ovladani">
      <button type="button" id="dalsi-krok">Další →</button>
    </div>

    <div id="konec-lekce" hidden>
      ${l.odkaz ? `<p style="margin-top: 24px;"><a class="odkaz" href="${l.odkaz.href}">${l.odkaz.text}</a></p>` : ""}
      <section class="blok blok-shrnuti">
        <div class="blok-hlava">
          <span class="blok-ikona">🎯</span>
          <div><small>Hotovo!</small><h2>Shrnutí</h2></div>
        </div>
        <p>${l.shrnuti}</p>
        <div class="ovladani" style="justify-content: center; flex-wrap: wrap;">
          <a class="tlacitko" href="kviz.html?id=${l.id}">Procvičit v kvízu →</a>
          ${dalsi ? `<a class="tlacitko vedlejsi" href="lekce.html?id=${dalsi.id}">Další lekce: ${dalsi.nazev}</a>` : ""}
        </div>
        <p class="rvp">Podle RVP ZV, očekávané výstupy: ${l.rvp.join(", ")}</p>
      </section>
    </div>`;

  misto.innerHTML = html;

  // Ukázky kódu vkládáme jako obyčejný text (textContent),
  // aby se znaky jako < nebo > zobrazily přesně tak, jak jsou.
  document.querySelectorAll("pre.kod").forEach(function (pre) {
    pre.textContent = l.karty[pre.dataset.kod].kod;
  });

  // Ke každému bloku tlačítko „Vysvětli mi to jinak“
  document.querySelectorAll(".blok[data-krok]").forEach(function (blok) {
    AidenAsistent.tlacitko(blok.querySelector(".blok-asistent"), { lekce: l.id, karta: Number(blok.dataset.krok) });
  });

  const bloky = document.querySelectorAll(".blok[data-krok]");
  const tlDalsi = document.getElementById("dalsi-krok");

  function obnov(posunout) {
    bloky.forEach(function (b, i) { b.hidden = i >= ukazano; });
    document.getElementById("krok-text").textContent = `Krok ${Math.min(ukazano, pocet)} z ${pocet}`;
    document.getElementById("krok-pruh").style.width = (ukazano / pocet * 100) + "%";
    const hotovo = ukazano >= pocet;
    tlDalsi.textContent = hotovo ? "Dokončit lekci ✓" : "Další →";
    if (posunout) {
      const novy = bloky[ukazano - 1];
      novy.classList.add("novy");
      novy.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  tlDalsi.addEventListener("click", function () {
    if (ukazano < pocet) {
      ukazano++;
      obnov(true);
    } else {
      // konec lekce: schovej „Další“ a ukaž shrnutí
      tlDalsi.parentElement.hidden = true;
      const konec = document.getElementById("konec-lekce");
      konec.hidden = false;
      konec.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.AidenEfekty) AidenEfekty.konfety();
    }
  });

  document.getElementById("ukaz-vse").addEventListener("click", function () {
    ukazano = pocet;
    obnov(false);
    this.hidden = true;
  });

  obnov(false);
}
