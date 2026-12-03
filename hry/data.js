// =========================================================
// hry/data.js – Datová laboratoř
// Data v tabulce: řadíš, filtruješ, hledáš maximum, počítáš
// součet a průměr a odhaluješ chybné údaje.
// =========================================================

const H = AidenHra;

// ---------- 1) Generátory tabulek ----------
const JMENA = ["Adam", "Bára", "Cyril", "Dana", "Ema", "Filip", "Gábina", "Hugo", "Ivana", "Jakub", "Klára",
  "Lukáš", "Marie", "Nikola", "Ondra", "Petra", "Radek", "Sára", "Tomáš", "Vojta", "Zuzka"];
const VYROBKY = [["Rohlík se šunkou", "jídlo"], ["Jablko", "ovoce"], ["Voda", "pití"], ["Kakao", "pití"],
  ["Müsli tyčinka", "sladkost"], ["Bageta", "jídlo"], ["Jogurt", "jídlo"], ["Džus", "pití"], ["Banán", "ovoce"],
  ["Sušenky", "sladkost"], ["Čaj", "pití"], ["Croissant", "sladkost"], ["Pizza řez", "jídlo"], ["Hruška", "ovoce"]];

// Každá tabulka: sloupce (první = název řádku), řádky a pro číselné
// sloupce rozsah povolených hodnot (kvůli úloze „najdi chybu“)
const TABULKY = [
  {
    nazev: "🏆 Školní soutěž v programování",
    polozka: "žák",
    sloupce: [
      { nazev: "Jméno" },
      { nazev: "Třída", kategorie: ["6.A", "6.B", "7.A", "7.B"] },
      { nazev: "Body", min: 0, max: 100, chyba: 140, proc: "body jsou jen od 0 do 100" },
      { nazev: "Čas (min)", min: 5, max: 60, chyba: -12, proc: "čas nemůže být záporný" }
    ],
    vytvorRadek: function (i) { return [JMENA[i], H.vyber(["6.A", "6.B", "7.A", "7.B"]), H.nahodne(10, 100), H.nahodne(8, 60)]; }
  },
  {
    nazev: "🌦️ Měření počasí na školní meteostanici",
    polozka: "den",
    sloupce: [
      { nazev: "Den" },
      { nazev: "Obloha", kategorie: ["jasno", "polojasno", "déšť"] },
      { nazev: "Teplota (°C)", min: -5, max: 30, chyba: 85, proc: "85 °C venku u nás nikdy nebylo" },
      { nazev: "Srážky (mm)", min: 0, max: 25, chyba: -7, proc: "srážky nemohou být záporné" }
    ],
    vytvorRadek: function (i) {
      const obloha = H.vyber(["jasno", "polojasno", "déšť"]);
      return [(i + 1) + ". 4.", obloha, H.nahodne(2, 24), obloha === "déšť" ? H.nahodne(2, 25) : 0];
    }
  },
  {
    nazev: "🥐 Prodej ve školním bufetu",
    polozka: "výrobek",
    sloupce: [
      { nazev: "Výrobek" },
      { nazev: "Druh", kategorie: ["jídlo", "pití", "ovoce", "sladkost"] },
      { nazev: "Cena (Kč)", min: 5, max: 60, chyba: -25, proc: "cena nemůže být záporná" },
      { nazev: "Prodáno (ks)", min: 0, max: 80, chyba: 9999, proc: "tolik kusů za den bufet neprodá" }
    ],
    vytvorRadek: function (i) { return [VYROBKY[i][0], VYROBKY[i][1], H.nahodne(8, 45), H.nahodne(3, 60)]; }
  }
];

const TYPY = {
  lehka: ["max", "pocetKat", "min", "max", "pocetKat", "min", "max", "pocetKat"],
  stredni: ["pocetVic", "soucet", "min", "pocetKat", "max", "soucet", "pocetVic", "chyba"],
  tezka: ["prumer", "kombinace", "chyba", "soucet", "pocetVic", "prumer", "kombinace", "chyba"]
};
const RADKU = { lehka: 6, stredni: 10, tezka: 14 };


// ---------- 2) Úloha = tabulka + otázka + správná odpověď ----------
function vytvorUlohu(obt, poradi) {
  const t = H.vyber(TABULKY);
  const pocet = RADKU[obt];
  const poradiRadku = H.zamichej(Array.from({ length: (t.polozka === "den" ? 14 : (t.polozka === "žák" ? JMENA.length : VYROBKY.length)) }, function (_, i) { return i; }));
  let radky = [];
  for (let i = 0; i < pocet; i++) radky.push(t.vytvorRadek(t.polozka === "den" ? i : poradiRadku[i]));

  const typ = TYPY[obt][poradi % 8];
  const ciselny = H.vyber([2, 3]);                  // index číselného sloupce
  const sl = t.sloupce[ciselny];
  const kat = t.sloupce[1];
  const hodnoty = radky.map(function (r) { return r[ciselny]; });
  const u = { tabulka: t, radky: radky, typ: typ };

  if (typ === "max" || typ === "min") {
    const cil = typ === "max" ? Math.max.apply(null, hodnoty) : Math.min.apply(null, hodnoty);
    u.otazka = "Klikni na řádek: který " + t.polozka + " má " + (typ === "max" ? "NEJVYŠŠÍ" : "NEJNIŽŠÍ") + " hodnotu ve sloupci „" + sl.nazev + "“?";
    u.radekOdpoved = true;
    u.spravneRadky = radky.map(function (r, i) { return r[ciselny] === cil ? i : -1; }).filter(function (i) { return i >= 0; });
    u.vysvetleni = (typ === "max" ? "Nejvyšší" : "Nejnižší") + " hodnota je " + cil + ". Pomůže seřadit tabulku kliknutím na záhlaví sloupce.";

  } else if (typ === "pocetKat") {
    const hodnota = H.vyber(radky)[1];
    u.cislo = radky.filter(function (r) { return r[1] === hodnota; }).length;
    u.otazka = "Kolik řádků má ve sloupci „" + kat.nazev + "“ hodnotu „" + hodnota + "“?";
    u.vysvetleni = "Správně je " + u.cislo + ". Rychle to zjistíš, když napíšeš „" + hodnota + "“ do filtru.";

  } else if (typ === "pocetVic") {
    const hranice = Math.round((Math.min.apply(null, hodnoty) + Math.max.apply(null, hodnoty)) / 2);
    u.cislo = hodnoty.filter(function (h) { return h > hranice; }).length;
    u.otazka = "Kolik řádků má ve sloupci „" + sl.nazev + "“ hodnotu VĚTŠÍ než " + hranice + "?";
    u.vysvetleni = "Správně je " + u.cislo + ". Seřaď sloupec a spočítej řádky nad hranicí " + hranice + " (samotné " + hranice + " se nepočítá).";

  } else if (typ === "soucet") {
    u.cislo = hodnoty.reduce(function (a, b) { return a + b; }, 0);
    u.otazka = "Jaký je SOUČET všech hodnot ve sloupci „" + sl.nazev + "“?";
    u.vysvetleni = "Součet je " + u.cislo + ". V tabulkovém editoru to spočítá vzorec =SUMA(…).";

  } else if (typ === "prumer") {
    const soucet = hodnoty.reduce(function (a, b) { return a + b; }, 0);
    u.cislo = Math.round(soucet / hodnoty.length);
    u.tolerance = 1;
    u.otazka = "Jaký je PRŮMĚR sloupce „" + sl.nazev + "“? Zaokrouhli na celé číslo.";
    u.vysvetleni = "Průměr = součet ÷ počet = " + soucet + " ÷ " + hodnoty.length + " ≈ " + (soucet / hodnoty.length).toFixed(1) + ", zaokrouhleno " + u.cislo + ".";

  } else if (typ === "kombinace") {
    const hodnota = H.vyber(radky)[1];
    const hranice = Math.round((Math.min.apply(null, hodnoty) + Math.max.apply(null, hodnoty)) / 2);
    u.cislo = radky.filter(function (r) { return r[1] === hodnota && r[ciselny] > hranice; }).length;
    u.otazka = "Kolik řádků má „" + kat.nazev + "“ = " + hodnota + " A ZÁROVEŇ „" + sl.nazev + "“ větší než " + hranice + "?";
    u.vysvetleni = "Správně je " + u.cislo + ". Nejdřív vyfiltruj „" + hodnota + "“, potom seřaď podle sloupce „" + sl.nazev + "“.";

  } else if (typ === "chyba") {
    const kde = H.nahodne(0, radky.length - 1);
    radky[kde][ciselny] = sl.chyba;
    u.otazka = "Do tabulky se vloudil jeden nesmyslný údaj. Klikni na řádek s chybou.";
    u.radekOdpoved = true;
    u.spravneRadky = [kde];
    u.vysvetleni = "Chyba: hodnota " + sl.chyba + " ve sloupci „" + sl.nazev + "“ – " + sl.proc + ". Kontrola dat je důležitá, jinak vyjdou špatné výsledky.";
  }
  return u;
}


// ---------- 3) Vykreslení tabulky s řazením a filtrem ----------
function vykresli(u, misto, hotovo) {
  misto.innerHTML = `<h2></h2>
    <p class="otazka-data"></p>
    <div class="data-nastroje">
      <input type="search" placeholder="🔎 Filtr – napiš, co hledáš…">
      <span>Tip: kliknutím na záhlaví sloupce tabulku seřadíš.</span>
    </div>
    <div class="data-obal"><table class="data-tabulka"><thead><tr></tr></thead><tbody></tbody></table></div>`;
  H.text(misto.querySelector("h2"), u.tabulka.nazev);
  H.text(misto.querySelector(".otazka-data"), "❓ " + u.otazka);

  const hlava = misto.querySelector("thead tr");
  const telo = misto.querySelector("tbody");
  const filtr = misto.querySelector("input");
  let razeni = { sloupec: -1, smer: 1 };
  let odpovezeno = false;

  // každý řádek si pamatuje své původní číslo (kvůli kontrole)
  const radky = u.radky.map(function (r, i) { return { data: r, id: i }; });

  u.tabulka.sloupce.forEach(function (s, i) {
    const th = document.createElement("th");
    th.textContent = s.nazev;
    th.addEventListener("click", function () {
      razeni = { sloupec: i, smer: razeni.sloupec === i ? -razeni.smer : 1 };
      prekresli();
    });
    hlava.appendChild(th);
  });

  function prekresli() {
    const hledat = filtr.value.trim().toLowerCase();
    let zobrazene = radky.filter(function (r) {
      return hledat === "" || r.data.some(function (b) { return String(b).toLowerCase().indexOf(hledat) !== -1; });
    });
    if (razeni.sloupec >= 0) {
      const s = razeni.sloupec;
      zobrazene = zobrazene.slice().sort(function (a, b) {
        const x = a.data[s], y = b.data[s];
        return (typeof x === "number" ? x - y : String(x).localeCompare(String(y), "cs", { numeric: true })) * razeni.smer;
      });
    }
    hlava.querySelectorAll("th").forEach(function (th, i) {
      th.dataset.razeni = razeni.sloupec === i ? (razeni.smer === 1 ? "▲" : "▼") : "";
    });

    telo.innerHTML = "";
    zobrazene.forEach(function (r) {
      const tr = document.createElement("tr");
      r.data.forEach(function (b) {
        const td = document.createElement("td");
        td.textContent = b;
        tr.appendChild(td);
      });
      if (u.radekOdpoved) {
        tr.classList.add("klikaci");
        if (odpovezeno && u.spravneRadky.indexOf(r.id) !== -1) tr.classList.add("spravny-radek");
        if (odpovezeno && r.id === odpovezeno.id && u.spravneRadky.indexOf(r.id) === -1) tr.classList.add("spatny-radek");
        tr.addEventListener("click", function () {
          if (odpovezeno) return;
          odpovezeno = { id: r.id };
          prekresli();
          hotovo(u.spravneRadky.indexOf(r.id) !== -1, u.vysvetleni);
        });
      }
      telo.appendChild(tr);
    });
    if (zobrazene.length === 0) telo.innerHTML = '<tr><td colspan="4">Filtru nic neodpovídá.</td></tr>';
  }

  filtr.addEventListener("input", prekresli);
  prekresli();

  if (!u.radekOdpoved) {
    H.odpovedPole(misto, "Číslo", function (odp) {
      const cislo = parseFloat(odp.replace(",", "."));
      hotovo(Math.abs(cislo - u.cislo) <= (u.tolerance || 0), u.vysvetleni);
    });
  }
}

H.spust({
  nazev: "Datová laboratoř",
  ikona: "📊",
  popis: "Jsi datový analytik. Prozkoumej tabulky ze školy, seřaď je, vyfiltruj a odpověz na otázky. Pozor – někdy se do dat vloudí chyba!",
  jakHrat: "Kliknutím na záhlaví sloupce tabulku seřadíš (podruhé obráceně). Do filtru napiš text a uvidíš jen řádky, které ho obsahují. Na otázky odpovídáš buď kliknutím na řádek, nebo napsáním čísla.",
  obtiznosti: [
    { id: "lehka", nazev: "Lehká", popis: "6 řádků · největší, nejmenší, počet" },
    { id: "stredni", nazev: "Střední", popis: "10 řádků · součet, porovnání, chyba" },
    { id: "tezka", nazev: "Těžká", popis: "14 řádků · průměr, dvě podmínky" }
  ],
  pocetUloh: 8,
  vytvorUlohu: vytvorUlohu,
  vykresli: vykresli
});
