// =========================================================
// hry/binarni.js – Binární trezor
// Počítač zná jen 0 a 1. Každá pozice (bit) má svou hodnotu:
// 1, 2, 4, 8, 16… Číslo poskládáš sečtením rozsvícených bitů.
// =========================================================

const H = AidenHra;

// Rozloží číslo na bity, např. 11 → [1,0,1,1] (pro 4 bity)
function naBity(cislo, pocet) {
  const bity = [];
  for (let i = pocet - 1; i >= 0; i--) bity.push((cislo >> i) & 1);
  return bity;
}

// Vysvětlení, např. „11 = 8 + 2 + 1 → 1011“
function rozklad(cislo, pocet) {
  const casti = [];
  for (let i = pocet - 1; i >= 0; i--) if ((cislo >> i) & 1) casti.push(1 << i);
  return cislo + " = " + (casti.length ? casti.join(" + ") : "0") + "  →  " + naBity(cislo, pocet).join("");
}

H.spust({
  nazev: "Binární trezor",
  ikona: "🔐",
  popis: "Trezor se otevírá binárním kódem. Rozsviť správné bity, nebo přečti, jaké číslo kód skrývá. Tak počítač ukládá každé číslo.",
  jakHrat: "Každá žárovka je jeden bit. Rozsvícená = 1, zhasnutá = 0. Nad žárovkou je její hodnota (1, 2, 4, 8…). Číslo dostaneš sečtením hodnot rozsvícených žárovek. Například 1010 = 8 + 2 = 10.",
  obtiznosti: [
    { id: 4, nazev: "Lehká", popis: "4 bity · čísla 0–15 · vidíš součet" },
    { id: 6, nazev: "Střední", popis: "6 bitů · čísla 0–63" },
    { id: 8, nazev: "Těžká", popis: "8 bitů = 1 bajt · čísla 0–255" }
  ],
  pocetUloh: 8,

  vytvorUlohu: function (bitu, poradi) {
    return {
      bitu: bitu,
      typ: poradi % 2 === 0 ? "sestav" : "precti",
      cislo: H.nahodne(1, (1 << bitu) - 1)
    };
  },

  vykresli: function (u, misto, hotovo) {
    const hodnoty = [];
    for (let i = u.bitu - 1; i >= 0; i--) hodnoty.push(1 << i);
    const vysvetleni = rozklad(u.cislo, u.bitu);

    if (u.typ === "sestav") {
      misto.innerHTML = `<h2>🔒 Odemkni trezor kódem <span class="cil">${u.cislo}</span></h2>
        <p>Klikáním rozsviť žárovky tak, aby jejich součet byl ${u.cislo}.</p>
        <div class="bity"></div>
        <p class="soucet"></p>`;
      const bityEl = misto.querySelector(".bity");
      const stav = hodnoty.map(function () { return 0; });

      function prepocitej() {
        let soucet = 0;
        stav.forEach(function (b, i) { if (b) soucet = soucet + hodnoty[i]; });
        // u lehké obtížnosti ukazujeme průběžný součet
        misto.querySelector(".soucet").textContent = u.bitu === 4
          ? "Kód: " + stav.join("") + "  ·  součet: " + soucet
          : "Kód: " + stav.join("");
        return soucet;
      }

      hodnoty.forEach(function (h, i) {
        const b = document.createElement("button");
        b.className = "bit";
        b.innerHTML = `<small>${h}</small><span class="zarovka">💡</span><b>0</b>`;
        b.addEventListener("click", function () {
          stav[i] = 1 - stav[i];
          b.classList.toggle("zapnuto", stav[i] === 1);
          b.querySelector("b").textContent = stav[i];
          prepocitej();
        });
        bityEl.appendChild(b);
      });
      prepocitej();

      const otevri = document.createElement("button");
      otevri.textContent = "🔓 Odemknout";
      otevri.addEventListener("click", function () {
        misto.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
        const ok = prepocitej() === u.cislo;
        misto.querySelector("h2").textContent = ok ? "🔓 Trezor je otevřený!" : "🔒 Trezor zůstal zamčený.";
        hotovo(ok, "Správný kód: " + vysvetleni);
      });
      misto.appendChild(otevri);

    } else {
      misto.innerHTML = `<h2>🕵️ Jaké číslo skrývá tenhle kód?</h2>
        <div class="bity"></div>
        <p>Sečti hodnoty rozsvícených žárovek a napiš výsledek.</p>`;
      const bity = naBity(u.cislo, u.bitu);
      bity.forEach(function (b, i) {
        const el = document.createElement("div");
        el.className = "bit" + (b ? " zapnuto" : "");
        el.innerHTML = `<small>${hodnoty[i]}</small><span class="zarovka">💡</span><b>${b}</b>`;
        misto.querySelector(".bity").appendChild(el);
      });
      H.odpovedPole(misto, "Číslo v desítkové soustavě", function (odp) {
        hotovo(parseInt(odp, 10) === u.cislo, vysvetleni);
      });
    }
  }
});
