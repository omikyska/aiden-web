// =========================================================
// efekty.js – pohyb a efekty pro celý web AIden
//
//  1. Pozadí: síť svítících teček, které se pomalu pohybují
//     a spojují čarami (jako neurony v umělé inteligenci).
//  2. Karty: světlo, které sleduje myš, a mírné naklonění.
//  3. Postupné objevování prvků (jeden po druhém).
//  4. Konfety, když se objeví dobrý výsledek.
//
// Kdo má v systému zapnuté „omezit animace“, pohyb nedostane.
// =========================================================

(function () {
  const bezPohybu = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- 1) Pozadí se sítí teček ----------
  function pozadi() {
    const platno = document.createElement("canvas");
    platno.className = "pozadi-sit";
    platno.setAttribute("aria-hidden", "true");
    document.body.prepend(platno);
    const c = platno.getContext("2d");

    let sirka, vyska, tecky;
    const mys = { x: -9999, y: -9999 };

    function velikost() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      sirka = window.innerWidth;
      vyska = window.innerHeight;
      platno.width = sirka * dpr;
      platno.height = vyska * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      // počet teček podle velikosti obrazovky
      const pocet = Math.round(Math.min(90, (sirka * vyska) / 16000));
      tecky = [];
      for (let i = 0; i < pocet; i++) {
        tecky.push({
          x: Math.random() * sirka,
          y: Math.random() * vyska,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.6,
          modra: Math.random() < 0.5
        });
      }
    }

    function kresli() {
      c.clearRect(0, 0, sirka, vyska);
      const dosah = 130;
      for (let i = 0; i < tecky.length; i++) {
        const t = tecky[i];
        t.x += t.vx;
        t.y += t.vy;
        if (t.x < 0 || t.x > sirka) t.vx *= -1;
        if (t.y < 0 || t.y > vyska) t.vy *= -1;

        // tečky blízko myši se k ní lehce přitáhnou
        const mx = mys.x - t.x, my = mys.y - t.y;
        const dm = Math.sqrt(mx * mx + my * my);
        if (dm < 180) { t.x += mx * 0.004; t.y += my * 0.004; }

        for (let j = i + 1; j < tecky.length; j++) {
          const u = tecky[j];
          const dx = t.x - u.x, dy = t.y - u.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < dosah) {
            c.strokeStyle = "rgba(130, 120, 255," + (0.18 * (1 - d / dosah)) + ")";
            c.lineWidth = 1;
            c.beginPath();
            c.moveTo(t.x, t.y);
            c.lineTo(u.x, u.y);
            c.stroke();
          }
        }
        c.fillStyle = t.modra ? "rgba(96, 165, 250, 0.8)" : "rgba(167, 139, 250, 0.8)";
        c.beginPath();
        c.arc(t.x, t.y, t.r, 0, Math.PI * 2);
        c.fill();
      }
      if (!document.hidden) requestAnimationFrame(kresli);
    }

    window.addEventListener("resize", velikost);
    window.addEventListener("mousemove", function (e) { mys.x = e.clientX; mys.y = e.clientY; });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) requestAnimationFrame(kresli); });
    velikost();
    requestAnimationFrame(kresli);
  }

  // ---------- 2) Světlo pod myší a naklonění karet ----------
  const SVITICI = ".karta, .banner, .polozka";
  const NAKLONENE = ".banner, .karta-odkaz";

  document.addEventListener("mousemove", function (e) {
    const el = e.target.closest && e.target.closest(SVITICI);
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", (e.clientX - r.left) + "px");
    el.style.setProperty("--my", (e.clientY - r.top) + "px");

    const n = e.target.closest(NAKLONENE);
    if (n && !bezPohybu) {
      const rn = n.getBoundingClientRect();
      const px = (e.clientX - rn.left) / rn.width - 0.5;
      const py = (e.clientY - rn.top) / rn.height - 0.5;
      n.style.transform = "perspective(900px) rotateX(" + (-py * 7) + "deg) rotateY(" + (px * 9) + "deg) translateY(-6px)";
    }
  });

  document.addEventListener("mouseout", function (e) {
    const n = e.target.closest && e.target.closest(NAKLONENE);
    if (n && !n.contains(e.relatedTarget)) n.style.transform = "";
  });

  // ---------- 3) Postupné objevování ----------
  // Každému prvku dáme pořadí --i, CSS podle něj zpozdí animaci.
  const OBJEVUJICI = ".banner, .mrizka > *, .polozka, .psani-lekce > *, .obtiznosti > *, .moznosti > *";
  function ocisluj(koren) {
    (koren || document).querySelectorAll(OBJEVUJICI).forEach(function (el) {
      if (el.style.getPropertyValue("--i")) return;
      const sourozenci = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty("--i", Math.min(sourozenci, 14));
    });
  }

  // ---------- 4) Konfety ----------
  function konfety() {
    if (bezPohybu) return;
    const barvy = ["#7c3aed", "#3b82f6", "#a78bfa", "#60a5fa", "#f472b6", "#facc15", "#4ade80"];
    const obal = document.createElement("div");
    obal.className = "konfety";
    for (let i = 0; i < 90; i++) {
      const k = document.createElement("i");
      k.style.left = Math.random() * 100 + "vw";
      k.style.background = barvy[i % barvy.length];
      k.style.animationDelay = Math.random() * 0.6 + "s";
      k.style.animationDuration = 2.2 + Math.random() * 1.8 + "s";
      k.style.setProperty("--posun", (Math.random() - 0.5) * 300 + "px");
      k.style.setProperty("--otoceni", Math.random() * 900 + "deg");
      obal.appendChild(k);
    }
    document.body.appendChild(obal);
    setTimeout(function () { obal.remove(); }, 4500);
  }

  // Sledujeme stránku: když se objeví výsledek (např. „7 / 8“)
  // s aspoň 70 %, vystřelí konfety. Nové prvky taky očíslujeme.
  function sleduj() {
    const pozorovatel = new MutationObserver(function () {
      ocisluj();
      const v = document.querySelector(".vysledek:not([data-oslaveno])");
      if (!v) return;
      v.setAttribute("data-oslaveno", "1");
      const cisla = v.textContent.match(/(\d+)\s*\/\s*(\d+)/);
      if (cisla && Number(cisla[1]) / Number(cisla[2]) >= 0.7) konfety();
    });
    pozorovatel.observe(document.body, { childList: true, subtree: true });
  }

  window.AidenEfekty = { konfety: konfety };

  function start() {
    if (!bezPohybu) pozadi();
    ocisluj();
    sleduj();
    document.body.classList.add("nacteno");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
