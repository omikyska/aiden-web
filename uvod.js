// =========================================================
// uvod.js – části úvodní stránky, které se tvoří z dat
//   - přehled témat podle ročníků (z obsah.js)
//   - pás s hrami (z AIDEN_HRY v rozvrzeni.js)
//   - počítadla čísel, která „naběhnou“, když na ně dojedeš
// =========================================================

// ---------- Témata podle ročníků ----------
const rocnikyEl = document.getElementById("rocniky");
[6, 7, 8, 9].forEach(function (rocnik) {
  const sloupec = document.createElement("div");
  sloupec.className = "karta rocnik-karta";
  let html = `<h3><span class="rocnik-cislo">${rocnik}.</span> ročník</h3>`;
  LEKCE.filter(function (l) { return l.rocnik === rocnik; }).forEach(function (l) {
    html += `<a href="lekce.html?id=${l.id}"><span>${l.ikona}</span>${l.nazev}</a>`;
  });
  sloupec.innerHTML = html;
  rocnikyEl.appendChild(sloupec);
});

// ---------- Pás s hrami ----------
const pas = document.getElementById("hry-pas");
AIDEN_HRY.forEach(function (h) {
  const a = document.createElement("a");
  a.className = "karta karta-odkaz hra-dlazdice";
  a.href = h.odkaz;
  a.innerHTML = `<div class="ikona">${h.ikona}</div><h3></h3><span class="stitek"></span>`;
  a.querySelector("h3").textContent = h.nazev;
  a.querySelector(".stitek").textContent = h.kategorie;
  pas.appendChild(a);
});

// ---------- Počítadla ----------
const CISLA = {
  lekce: LEKCE.length,
  otazky: LEKCE.reduce(function (soucet, l) { return soucet + l.kviz.length; }, 0),
  hry: AIDEN_HRY.length,
  mise: 15
};

function rozbehni(el) {
  const cil = CISLA[el.dataset.cil];
  const zacatek = performance.now();
  function krok(ted) {
    const hotovo = Math.min(1, (ted - zacatek) / 1200);
    // zpomalí se ke konci (vypadá to přirozeněji)
    el.textContent = Math.round(cil * (1 - Math.pow(1 - hotovo, 3)));
    if (hotovo < 1) requestAnimationFrame(krok);
  }
  requestAnimationFrame(krok);
}

const pozorovatel = new IntersectionObserver(function (zaznamy) {
  zaznamy.forEach(function (z) {
    if (z.isIntersecting) {
      rozbehni(z.target);
      pozorovatel.unobserve(z.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll("[data-cil]").forEach(function (el) { pozorovatel.observe(el); });

// ---------- Sekce se objevují při posouvání ----------
const sekce = new IntersectionObserver(function (zaznamy) {
  zaznamy.forEach(function (z) {
    if (z.isIntersecting) {
      z.target.classList.add("videt");
      sekce.unobserve(z.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".sekce").forEach(function (el) { sekce.observe(el); });
