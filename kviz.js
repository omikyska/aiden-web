// =========================================================
// kviz.js – jeden kvíz z obsah.js
// Adresa kviz.html?id=sifry → otázky z lekce s id "sifry"
// Otázky samotné najdeš v obsah.js u každé lekce (kviz: [...]).
// =========================================================

const id = new URLSearchParams(location.search).get("id");
const lekce = LEKCE.find(function (l) { return l.id === id; });
const kviz = document.getElementById("kviz");

// STAV KVÍZU – proměnné, které se během hry mění
let aktualniSada = [];   // otázky, které se právě hrají
let index = 0;           // na které otázce jsme
let body = 0;            // kolik správných odpovědí
let chyby = [];          // otázky, ve kterých hráč chyboval


// Spustí kvíz s danými otázkami (všechny, nebo jen chyby)
function spustKviz(sada) {
  aktualniSada = sada;
  index = 0;
  body = 0;
  chyby = [];
  ukazOtazku();
}

// Vykreslí aktuální otázku
function ukazOtazku() {
  const o = aktualniSada[index];

  // Otázky mají stejné jemné barevné bloky jako lekce
  const barva = ["modra", "zelena", "fialova", "zluta", "ruzova"][index % 5];
  kviz.innerHTML = `
    <div class="postup-pruh"><div style="width: ${index / aktualniSada.length * 100}%"></div></div>
    <p class="pocitadlo">Otázka ${index + 1} z ${aktualniSada.length} · Body: ${body}</p>
    <div class="blok blok-${barva} blok-otazka"><h2></h2></div>
    <div class="moznosti" id="moznosti"></div>
    <div id="zpetna-vazba"></div>
  `;
  kviz.querySelector("h2").textContent = o.otazka;

  // Zamíchej pořadí možností, aby správná odpověď nebyla pořád na stejném místě
  const poradi = o.moznosti.map(function (_, i) { return i; });
  for (let i = poradi.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const docasne = poradi[i];
    poradi[i] = poradi[j];
    poradi[j] = docasne;
  }

  // Pro každou možnost vytvoř tlačítko
  const moznosti = document.getElementById("moznosti");
  poradi.forEach(function (i) {
    const btn = document.createElement("button");
    btn.textContent = o.moznosti[i];
    btn.dataset.puvodni = i;          // zapamatuj si, která to byla možnost
    btn.addEventListener("click", function () {
      vyhodnot(i);
    });
    moznosti.appendChild(btn);
  });
}

// Zkontroluje odpověď, kterou hráč vybral
function vyhodnot(vybrana) {
  const o = aktualniSada[index];
  const tlacitka = document.querySelectorAll("#moznosti button");

  // Zamkni tlačítka a obarvi je
  tlacitka.forEach(function (btn) {
    const i = Number(btn.dataset.puvodni);
    btn.disabled = true;
    if (i === o.spravne) btn.classList.add("spravne");
    if (i === vybrana && vybrana !== o.spravne) btn.classList.add("spatne");
  });

  let nadpis;
  if (vybrana === o.spravne) {
    body = body + 1;
    nadpis = "✅ Správně!";
  } else {
    chyby.push(o);       // zapamatuj si otázku na opakování
    nadpis = "❌ Tohle nevyšlo.";
  }

  const posledni = index === aktualniSada.length - 1;
  document.getElementById("zpetna-vazba").innerHTML = `
    <div class="blok ${vybrana === o.spravne ? "blok-zelena" : "blok-ruzova"} vysvetleni">
      <b>${nadpis}</b><br>${o.vysvetleni}
      <div class="blok-asistent"></div>
    </div>
    <button id="dalsi">${posledni ? "Zobrazit výsledek" : "Další otázka →"}</button>
  `;

  // AI asistent vysvětlí otázku jinak (posíláme číslo otázky v celém kvízu,
  // protože při opakování chyb je aktualniSada jen výběr)
  AidenAsistent.tlacitko(document.querySelector("#zpetna-vazba .blok-asistent"), { lekce: lekce.id, otazka: lekce.kviz.indexOf(o) });

  document.getElementById("dalsi").addEventListener("click", function () {
    if (posledni) {
      ukazVysledek();
    } else {
      index = index + 1;
      ukazOtazku();
    }
  });
}

// Zobrazí výsledek na konci
function ukazVysledek() {
  const celkem = aktualniSada.length;
  let pochvala;
  if (body === celkem) pochvala = "Perfektní! Všechno správně. 🏆";
  else if (body >= celkem / 2) pochvala = "Dobrá práce! Ještě si zopakuj chyby.";
  else pochvala = "Nevadí – přečti si lekci znovu a zkus to ještě jednou.";

  kviz.innerHTML = `
    <div class="karta" style="text-align: center;">
      <p class="pocitadlo">Výsledek</p>
      <div class="vysledek">${body} / ${celkem}</div>
      <p>${pochvala}</p>
      <div class="ovladani" style="justify-content: center; flex-wrap: wrap;">
        ${chyby.length > 0 ? '<button id="opakovat-chyby">Zopakovat chyby (' + chyby.length + ')</button>' : ""}
        <button id="znovu" class="vedlejsi">Celý kvíz znovu</button>
      </div>
      <p><a class="odkaz" href="lekce.html?id=${lekce.id}">← Zpět na lekci</a></p>
    </div>
  `;

  // Opakování: spustíme kvíz jen s otázkami, ve kterých byla chyba
  if (chyby.length > 0) {
    const kOpakovani = chyby.slice();   // kopie seznamu chyb
    document.getElementById("opakovat-chyby").addEventListener("click", function () {
      spustKviz(kOpakovani);
    });
  }

  document.getElementById("znovu").addEventListener("click", function () {
    spustKviz(lekce.kviz);
  });
}


// START
if (!lekce) {
  document.getElementById("kviz-nazev").textContent = "Kvíz nenalezen";
} else {
  document.title = "Kvíz: " + lekce.nazev + " – AIden";
  document.getElementById("kviz-rocnik").textContent = lekce.rocnik + ". ročník · Procvičování";
  document.getElementById("kviz-nazev").textContent = "Kvíz: " + lekce.nazev;
  spustKviz(lekce.kviz);
}
