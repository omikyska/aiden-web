// =========================================================
// hry/robot.js – Robot kurýr
// Přečti program (posloupnost příkazů a cykly) a zjisti,
// kam robot doveze balík. Učí číst algoritmy „v hlavě“.
// =========================================================

const H = AidenHra;

// Směry: 0 = nahoru, 1 = doprava, 2 = dolů, 3 = doleva
const POHYB = [[0, -1], [1, 0], [0, 1], [-1, 0]];
const SIPKY = ["⬆️", "➡️", "⬇️", "⬅️"];
const NAZVY_SMERU = ["nahoru", "doprava", "dolů", "doleva"];

const NASTAVENI = {
  lehka: { velikost: 5, prikazu: [2, 3], otoceni: false, cyklus: false },
  stredni: { velikost: 6, prikazu: [3, 5], otoceni: true, cyklus: false },
  tezka: { velikost: 7, prikazu: [3, 4], otoceni: true, cyklus: true }
};

// Náhodný příkaz
function nahodnyPrikaz(n, predchozi) {
  if (n.otoceni && predchozi && predchozi.typ === "vpred" && Math.random() < 0.5) {
    return { typ: H.vyber(["vlevo", "vpravo"]) };
  }
  return { typ: "vpred", kroku: H.nahodne(1, 3) };
}

// Vykoná program a vrátí všechna políčka, kudy robot jel
// (nebo null, když vyjede z mapy)
function simuluj(program, start, smer, velikost) {
  let x = start[0], y = start[1], s = smer;
  const cesta = [[x, y]];
  function proved(p) {
    if (p.typ === "vlevo") s = (s + 3) % 4;
    else if (p.typ === "vpravo") s = (s + 1) % 4;
    else if (p.typ === "vpred") {
      for (let i = 0; i < p.kroku; i++) {
        x = x + POHYB[s][0];
        y = y + POHYB[s][1];
        if (x < 0 || y < 0 || x >= velikost || y >= velikost) return false;
        cesta.push([x, y]);
      }
    } else if (p.typ === "opakuj") {
      for (let k = 0; k < p.krat; k++) {
        for (const q of p.telo) if (!proved(q)) return false;
      }
    }
    return true;
  }
  for (const p of program) if (!proved(p)) return null;
  return { cesta: cesta, konec: [x, y], smer: s };
}

function vytvorUlohu(obt) {
  const n = NASTAVENI[obt];
  for (let pokus = 0; pokus < 500; pokus++) {
    const start = [H.nahodne(0, n.velikost - 1), H.nahodne(0, n.velikost - 1)];
    const smer = n.otoceni ? H.nahodne(0, 3) : 1;
    const program = [];
    const pocet = H.nahodne(n.prikazu[0], n.prikazu[1]);
    for (let i = 0; i < pocet; i++) program.push(nahodnyPrikaz(n, program[program.length - 1]));

    if (!n.otoceni) {
      // lehká: jen rovně, dolů a doprava (bez otáčení se směr mění příkazem „otoč se“)
      program.forEach(function (p, i) { if (i % 2 === 1) p.smer = 2; });
    }

    if (n.cyklus) {
      // vloží cyklus „opakuj 2–3× [vpřed, otoč se]“
      const telo = [{ typ: "vpred", kroku: H.nahodne(1, 2) }, { typ: H.vyber(["vlevo", "vpravo"]) }];
      program.splice(H.nahodne(0, program.length), 0, { typ: "opakuj", krat: H.nahodne(2, 3), telo: telo });
    }

    const vysledek = n.otoceni ? simuluj(program, start, smer, n.velikost) : simulujLehkou(program, start, n.velikost);
    if (!vysledek) continue;
    if (vysledek.konec[0] === start[0] && vysledek.konec[1] === start[1]) continue;
    if (vysledek.cesta.length < 3) continue;
    return { velikost: n.velikost, start: start, smer: smer, program: program, vysledek: vysledek, otoceni: n.otoceni };
  }
}

// Lehká obtížnost: příkazy „jdi doprava N“ a „jdi dolů N“ (bez otáčení)
function simulujLehkou(program, start, velikost) {
  let x = start[0], y = start[1];
  const cesta = [[x, y]];
  for (const p of program) {
    const s = p.smer === 2 ? 2 : 1;
    for (let i = 0; i < p.kroku; i++) {
      x = x + POHYB[s][0];
      y = y + POHYB[s][1];
      if (x >= velikost || y >= velikost) return null;
      cesta.push([x, y]);
    }
  }
  return { cesta: cesta, konec: [x, y], smer: 1 };
}

// Program jako barevné bloky (podobně jako v blokové hře)
function blok(p, otoceni) {
  const el = document.createElement("div");
  if (p.typ === "opakuj") {
    el.className = "r-blok r-cyklus";
    el.innerHTML = "<span>🔁 opakuj " + p.krat + "×</span>";
    const vnitrek = document.createElement("div");
    vnitrek.className = "r-vnitrek";
    p.telo.forEach(function (q) { vnitrek.appendChild(blok(q, otoceni)); });
    el.appendChild(vnitrek);
  } else if (p.typ === "vpred") {
    el.className = "r-blok r-pohyb";
    el.textContent = otoceni
      ? "🚶 jdi vpřed o " + p.kroku
      : (p.smer === 2 ? "⬇️ jdi dolů o " : "➡️ jdi doprava o ") + p.kroku;
  } else {
    el.className = "r-blok r-otoc";
    el.textContent = p.typ === "vlevo" ? "↺ otoč se vlevo" : "↻ otoč se vpravo";
  }
  return el;
}

function vykresli(u, misto, hotovo) {
  misto.innerHTML = `<h2>📦 Kam robot doveze balík?</h2>
    <p>Robot ${u.otoceni ? "stojí na startu a dívá se směrem " + SIPKY[u.smer] + " (" + NAZVY_SMERU[u.smer] + ")" : "stojí na startu"}.
       Projdi program a klikni na políčko, kde robot skončí.</p>
    <div class="robot-hra">
      <div class="r-program"><b>Program</b></div>
      <div class="r-mrizka"></div>
    </div>`;

  const prog = misto.querySelector(".r-program");
  u.program.forEach(function (p) { prog.appendChild(blok(p, u.otoceni)); });

  const mrizka = misto.querySelector(".r-mrizka");
  mrizka.style.gridTemplateColumns = "repeat(" + u.velikost + ", 1fr)";
  const policka = [];
  for (let y = 0; y < u.velikost; y++) {
    for (let x = 0; x < u.velikost; x++) {
      const b = document.createElement("button");
      b.className = "r-pole";
      if (x === u.start[0] && y === u.start[1]) {
        b.textContent = "🤖";
        b.classList.add("r-start");
      }
      b.addEventListener("click", function () {
        mrizka.querySelectorAll("button").forEach(function (q) { q.disabled = true; });
        const ok = x === u.vysledek.konec[0] && y === u.vysledek.konec[1];
        // ukážeme cestu robota
        u.vysledek.cesta.forEach(function (c, i) {
          const pole = policka[c[1] * u.velikost + c[0]];
          if (i > 0) pole.classList.add("r-cesta");
        });
        const cil = policka[u.vysledek.konec[1] * u.velikost + u.vysledek.konec[0]];
        cil.textContent = "📦";
        cil.classList.add("r-cil");
        if (!ok) b.classList.add("r-spatne");
        hotovo(ok, ok
          ? "Přesně tak! Robot ujel " + (u.vysledek.cesta.length - 1) + " políček. Fialová políčka ukazují jeho cestu."
          : "Robot skončil na políčku s balíkem 📦. Projdi cestu (fialová políčka) krok za krokem." +
            (u.program.some(function (p) { return p.typ === "opakuj"; }) ? " Nezapomeň, že cyklus opakuje VŠECHNY příkazy uvnitř." : ""));
      });
      mrizka.appendChild(b);
      policka.push(b);
    }
  }
}

H.spust({
  nazev: "Robot kurýr",
  ikona: "🤖",
  popis: "Robot rozváží balíky po městě podle programu. Přečti program jako počítač – krok za krokem – a urči, kde robot zastaví.",
  jakHrat: "„jdi vpřed o 2“ = robot popojede o 2 políčka tam, kam se právě dívá. „otoč se vlevo/vpravo“ = otočí se na místě, nikam nejede. „opakuj 3×“ = všechno uvnitř bloku se provede třikrát za sebou.",
  obtiznosti: [
    { id: "lehka", nazev: "Lehká", popis: "Mapa 5×5 · jen doprava a dolů" },
    { id: "stredni", nazev: "Střední", popis: "Mapa 6×6 · otáčení robota" },
    { id: "tezka", nazev: "Těžká", popis: "Mapa 7×7 · otáčení a cyklus" }
  ],
  pocetUloh: 6,
  vytvorUlohu: vytvorUlohu,
  vykresli: vykresli
});
