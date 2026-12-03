// =========================================================
// asistent.js – tlačítko „🤖 Vysvětli mi to jinak“
//
// Použití (v lekce.js a kviz.js):
//   AidenAsistent.tlacitko(misto, { lekce: "sifry", karta: 2 })
//   AidenAsistent.tlacitko(misto, { lekce: "sifry", otazka: 0 })
//
// Pod tlačítko vloží panel, kde si žák vybere styl vysvětlení.
// Dotaz jde na náš server (api/vysvetli.mjs), který se zeptá
// umělé inteligence. Když server neběží (třeba při zkoušení
// na vlastním počítači), ukáže se srozumitelná hláška.
// =========================================================

const AidenAsistent = (function () {
  const STYLY = [
    { id: "jednoduse", text: "🧒 Jednodušeji" },
    { id: "priklad", text: "🏠 Na příkladu" },
    { id: "pribeh", text: "📖 Jako příběh" },
    { id: "krok", text: "🪜 Krok za krokem" }
  ];

  async function zeptejSe(dotaz, styl) {
    const odpoved = await fetch("/api/vysvetli", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.assign({}, dotaz, { styl: styl }))
    });
    let data = null;
    try { data = await odpoved.json(); } catch (e) { /* server nevrátil JSON */ }
    if (!data) throw new Error("AI asistent je dostupný jen na zveřejněném webu.");
    if (data.chyba) throw new Error(data.chyba);
    return data.text;
  }

  function tlacitko(misto, dotaz) {
    const obal = document.createElement("div");
    obal.className = "asistent";
    obal.innerHTML = `
      <button type="button" class="asistent-otevri">🤖 Vysvětli mi to jinak</button>
      <div class="asistent-panel" hidden>
        <div class="asistent-hlava">
          <span class="asistent-avatar">🤖</span>
          <div><b>AI asistent AIden</b><small>Vyber, jak ti to mám vysvětlit:</small></div>
        </div>
        <div class="asistent-styly"></div>
        <div class="asistent-odpoved" aria-live="polite"></div>
        <p class="asistent-pozn">Odpověď píše umělá inteligence – může se splést. Když něco nesedí, zeptej se učitele.</p>
      </div>`;

    const otevri = obal.querySelector(".asistent-otevri");
    const panel = obal.querySelector(".asistent-panel");
    const styly = obal.querySelector(".asistent-styly");
    const vystup = obal.querySelector(".asistent-odpoved");

    otevri.addEventListener("click", function () {
      panel.hidden = !panel.hidden;
      otevri.classList.toggle("aktivni", !panel.hidden);
    });

    STYLY.forEach(function (s) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "cip-filtr";
      b.textContent = s.text;
      b.addEventListener("click", async function () {
        styly.querySelectorAll("button").forEach(function (x) { x.disabled = true; x.classList.remove("aktivni"); });
        b.classList.add("aktivni");
        vystup.className = "asistent-odpoved nacita";
        vystup.innerHTML = '<span class="tecky"><i></i><i></i><i></i></span> Přemýšlím…';
        try {
          const text = await zeptejSe(dotaz, s.id);
          vystup.className = "asistent-odpoved hotovo";
          vystup.textContent = text;           // textContent = žádné HTML, jen čistý text
        } catch (chyba) {
          vystup.className = "asistent-odpoved chyba";
          vystup.textContent = "⚠️ " + chyba.message;
        }
        styly.querySelectorAll("button").forEach(function (x) { x.disabled = false; });
      });
      styly.appendChild(b);
    });

    misto.appendChild(obal);
    return obal;
  }

  return { tlacitko: tlacitko };
})();
