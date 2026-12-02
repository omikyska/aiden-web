// =========================================================
// kviz.js – kvíz k lekci „Z čeho se skládá počítač“
// =========================================================

// 1) OTÁZKY
// Každá otázka je „objekt“ ve složených závorkách { }.
// spravne = pořadí správné odpovědi (počítá se od 0!)
const otazky = [
  {
    otazka: "Která součástka je „mozek“ počítače a provádí příkazy?",
    moznosti: ["Grafická karta", "Procesor (CPU)", "Zdroj", "Monitor"],
    spravne: 1,
    vysvetleni: "Procesor (CPU) počítá a rozhoduje – provádí miliardy příkazů za sekundu."
  },
  {
    otazka: "Co se stane s daty v operační paměti (RAM), když počítač vypneš?",
    moznosti: ["Zůstanou tam", "Přesunou se na monitor", "Vymažou se", "Vytisknou se"],
    spravne: 2,
    vysvetleni: "RAM je jako pracovní stůl – po vypnutí se „uklidí“. Natrvalo se data ukládají na disk."
  },
  {
    otazka: "Kam si počítač ukládá fotky a hry natrvalo?",
    moznosti: ["Na disk (SSD nebo HDD)", "Do RAM", "Do zdroje", "Do myši"],
    spravne: 0,
    vysvetleni: "Disk je jako knihovna – data na něm zůstanou i po vypnutí."
  },
  {
    otazka: "Která součástka vytváří obraz, který vidíš na monitoru?",
    moznosti: ["Zdroj", "Klávesnice", "Základní deska", "Grafická karta (GPU)"],
    spravne: 3,
    vysvetleni: "Grafická karta je jako malíř – rychle kreslí obrázky pro monitor."
  },
  {
    otazka: "Co dělá základní deska?",
    moznosti: [
      "Propojuje všechny součástky",
      "Chladí procesor",
      "Ukládá fotky",
      "Přehrává zvuk"
    ],
    spravne: 0,
    vysvetleni: "Základní deska je jako síť silnic – všechny součástky se do ní zapojují a posílají si přes ni data."
  },
  {
    otazka: "K čemu slouží zdroj?",
    moznosti: [
      "Ke zrychlení internetu",
      "Rozvádí elektřinu ke všem součástkám",
      "Ukládá hesla",
      "Kreslí obraz"
    ],
    spravne: 1,
    vysvetleni: "Zdroj bere elektřinu ze zásuvky a rozvádí ji. Bez energie nic nefunguje."
  },
  {
    otazka: "Které z těchto zařízení je VSTUPNÍ?",
    moznosti: ["Monitor", "Reproduktory", "Klávesnice", "Tiskárna"],
    spravne: 2,
    vysvetleni: "Klávesnicí posíláš informace DO počítače. Ostatní jsou výstupní – posílají informace Z počítače."
  },
  {
    otazka: "Které z těchto zařízení je VÝSTUPNÍ?",
    moznosti: ["Myš", "Mikrofon", "Webkamera", "Sluchátka"],
    spravne: 3,
    vysvetleni: "Sluchátka ti přinášejí zvuk Z počítače. Myš, mikrofon a webkamera posílají informace DO počítače."
  }
];

// 2) STAV KVÍZU – proměnné, které se během hry mění
let aktualniSada = [];   // otázky, které se právě hrají
let index = 0;           // na které otázce jsme
let body = 0;            // kolik správných odpovědí
let chyby = [];          // otázky, ve kterých hráč chyboval

// Místo na stránce, kam kvíz kreslíme
const kviz = document.getElementById("kviz");


// 3) FUNKCE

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

  kviz.innerHTML = `
    <p class="pocitadlo">Otázka ${index + 1} z ${aktualniSada.length} · Body: ${body}</p>
    <h2>${o.otazka}</h2>
    <div class="moznosti" id="moznosti"></div>
    <div id="zpetna-vazba"></div>
  `;

  // Pro každou možnost vytvoř tlačítko
  const moznosti = document.getElementById("moznosti");
  o.moznosti.forEach(function (text, i) {
    const btn = document.createElement("button");
    btn.textContent = text;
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
  tlacitka.forEach(function (btn, i) {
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
    <div class="vysvetleni"><b>${nadpis}</b><br>${o.vysvetleni}</div>
    <button id="dalsi">${posledni ? "Zobrazit výsledek" : "Další otázka →"}</button>
  `;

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
      <p><a class="zpet" href="lekce-pocitac.html" style="color: var(--sedy-text);">← Zpět na lekci</a></p>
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
    spustKviz(otazky);
  });
}


// 4) START – po načtení stránky spusť kvíz se všemi otázkami
spustKviz(otazky);
