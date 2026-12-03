// =========================================================
// hry/zaklad.js – společná kostra her AIdenu
//
// Každá hra jen popíše, jak vytvořit a vykreslit jednu úlohu.
// O zbytek se postará tahle kostra:
//   1. úvodní obrazovka a výběr obtížnosti
//   2. úlohy jedna po druhé, ukazatel postupu a body
//   3. po každé odpovědi vysvětlení
//   4. na konci výsledek a „Oprav si chyby“
//
// Použití ve hře:
//   AidenHra.spust({
//     nazev, ikona, popis, jakHrat,
//     obtiznosti: [{ id, nazev, popis }],
//     pocetUloh: 8,
//     vytvorUlohu: function (obtiznost, poradi) { return {...}; },
//     vykresli: function (uloha, misto, hotovo) { ... hotovo(spravne, vysvetleni); }
//   });
// =========================================================

const AidenHra = (function () {

  // ---------- pomocníci pro hry ----------
  function nahodne(min, max) {            // celé číslo od min do max (včetně)
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function vyber(seznam) {                // náhodná položka seznamu
    return seznam[Math.floor(Math.random() * seznam.length)];
  }

  function zamichej(seznam) {             // zamíchaná kopie seznamu
    const kopie = seznam.slice();
    for (let i = kopie.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const x = kopie[i]; kopie[i] = kopie[j]; kopie[j] = x;
    }
    return kopie;
  }

  function text(el, obsah) {              // bezpečně vloží text (bez HTML)
    el.textContent = obsah;
    return el;
  }

  // Tlačítka s možnostmi (častý typ úlohy)
  function moznosti(misto, seznam, spravna, hotovo, vysvetleni) {
    const box = document.createElement("div");
    box.className = "moznosti";
    zamichej(seznam).forEach(function (m) {
      const b = document.createElement("button");
      b.textContent = m;
      b.addEventListener("click", function () {
        box.querySelectorAll("button").forEach(function (x) {
          x.disabled = true;
          if (x.textContent === spravna) x.classList.add("spravne");
        });
        if (m !== spravna) b.classList.add("spatne");
        hotovo(m === spravna, vysvetleni);
      });
      box.appendChild(b);
    });
    misto.appendChild(box);
  }


  // Políčko na odpověď + tlačítko „Ověřit“ (Enter funguje taky)
  function odpovedPole(misto, zastupny, kontrola) {
    const radek = document.createElement("div");
    radek.className = "odpoved-radek";
    radek.innerHTML = '<input type="text" autocomplete="off"><button>Ověřit</button>';
    const pole = radek.querySelector("input");
    const tl = radek.querySelector("button");
    pole.placeholder = zastupny || "Tvoje odpověď";
    function odesli() {
      if (pole.value.trim() === "") { pole.focus(); return; }
      pole.disabled = true;
      tl.disabled = true;
      kontrola(pole.value.trim());
    }
    tl.addEventListener("click", odesli);
    pole.addEventListener("keydown", function (e) { if (e.key === "Enter") odesli(); });
    misto.appendChild(radek);
    setTimeout(function () { pole.focus(); }, 0);
    return pole;
  }

  // Velká písmena bez diakritiky (pro porovnávání odpovědí)
  function normalizuj(t) {
    return t.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().trim();
  }


  // ---------- samotná kostra ----------
  function spust(hra) {
    const koren = document.getElementById("hra");
    let obtiznost = null;
    let aktualni = [];
    let index = 0;
    let body = 0;
    let chyby = [];
    let oprava = false;

    document.title = hra.nazev + " – AIden";

    function uvod() {
      koren.innerHTML = `
        <div class="karta hra-uvod">
          <div class="hra-velka-ikona">${hra.ikona}</div>
          <h1></h1>
          <p class="hra-popis"></p>
          <h2>Vyber obtížnost</h2>
          <div class="obtiznosti"></div>
          ${hra.jakHrat ? '<details class="jak-hrat"><summary>Jak se hraje?</summary><p></p></details>' : ""}
        </div>`;
      text(koren.querySelector("h1"), hra.nazev);
      text(koren.querySelector(".hra-popis"), hra.popis);
      if (hra.jakHrat) text(koren.querySelector(".jak-hrat p"), hra.jakHrat);

      hra.obtiznosti.forEach(function (o) {
        const b = document.createElement("button");
        b.className = "obtiznost";
        b.innerHTML = "<b></b><small></small>";
        text(b.querySelector("b"), o.nazev);
        text(b.querySelector("small"), o.popis);
        b.addEventListener("click", function () {
          obtiznost = o;
          const pocet = hra.pocetUloh || 8;
          const ulohy = [];
          for (let i = 0; i < pocet; i++) ulohy.push(hra.vytvorUlohu(o.id, i));
          oprava = false;
          start(ulohy);
        });
        koren.querySelector(".obtiznosti").appendChild(b);
      });
    }

    function start(seznam) {
      aktualni = seznam;
      index = 0;
      body = 0;
      chyby = [];
      dalsiUloha();
    }

    function dalsiUloha() {
      if (index >= aktualni.length) { konec(); return; }

      const uloha = aktualni[index];
      const procenta = Math.round(100 * index / aktualni.length);

      koren.innerHTML = `
        <div class="hra-hlavicka">
          <span>${oprava ? "🔁 Oprava chyb · " : ""}${obtiznost.nazev} · Úloha ${index + 1} z ${aktualni.length}</span>
          <span>⭐ ${body}</span>
        </div>
        <div class="mise-ukazatel"><div style="width: ${procenta}%"></div></div>
        <div class="karta hra-uloha"></div>
        <div class="hra-zpetna-vazba"></div>`;

      let odpovezeno = false;
      hra.vykresli(uloha, koren.querySelector(".hra-uloha"), function hotovo(spravne, vysvetleni) {
        if (odpovezeno) return;
        odpovezeno = true;
        if (spravne) body = body + 1;
        else chyby.push(uloha);

        const zv = koren.querySelector(".hra-zpetna-vazba");
        zv.innerHTML = `<div class="vysvetleni"><b>${spravne ? "✅ Správně!" : "❌ Tohle nevyšlo."}</b><br><span></span></div>
                        <button id="dalsi">${index === aktualni.length - 1 ? "Zobrazit výsledek" : "Další úloha →"}</button>`;
        text(zv.querySelector("span"), vysvetleni || "");
        const tl = zv.querySelector("#dalsi");
        tl.addEventListener("click", function () { index = index + 1; dalsiUloha(); });
        tl.focus();
      });
    }

    function konec() {
      const celkem = aktualni.length;
      let pochvala;
      if (body === celkem) pochvala = "Perfektní! Všechno správně. 🏆";
      else if (body >= celkem * 0.7) pochvala = "Výborně! Oprav si ještě pár chyb.";
      else if (body >= celkem / 2) pochvala = "Dobrá práce. Oprav si chyby, ať to příště sedí.";
      else pochvala = "Nevadí – oprav si chyby a zkus to znovu.";

      koren.innerHTML = `
        <div class="karta hra-uvod">
          <p class="pocitadlo">${oprava ? "Oprava chyb hotová" : "Výsledek"}</p>
          <div class="vysledek">${body} / ${celkem}</div>
          <p>${pochvala}</p>
          <div class="ovladani" style="justify-content: center; flex-wrap: wrap;">
            ${chyby.length ? '<button id="opravit">🔁 Oprav si chyby (' + chyby.length + ')</button>' : ""}
            <button id="znovu" class="vedlejsi">Hrát znovu</button>
          </div>
          <p><a class="odkaz" href="../menu.html#hry">← Zpět na hry</a></p>
        </div>`;

      if (chyby.length) {
        const kOprave = chyby.slice();
        koren.querySelector("#opravit").addEventListener("click", function () {
          oprava = true;
          start(kOprave);
        });
      }
      koren.querySelector("#znovu").addEventListener("click", uvod);
    }

    uvod();
  }

  return {
    spust: spust, nahodne: nahodne, vyber: vyber, zamichej: zamichej, text: text,
    moznosti: moznosti, odpovedPole: odpovedPole, normalizuj: normalizuj
  };
})();
