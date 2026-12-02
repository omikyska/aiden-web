// =========================================================
// pocitac.js – virtuální počítač AIden
//
// Části:
//   1) Souborový systém  – složky a soubory uložené v prohlížeči
//   2) Okna              – otevírání, přesouvání, zavírání
//   3) Aplikace          – Soubory, Editor (Python), Úkoly
//   4) Python            – spouštění programů přes Pyodide
//   5) Mise              – úkoly, které se samy odškrtnou
// =========================================================


// ---------- 1) SOUBOROVÝ SYSTÉM ----------
// Složka = { typ: "slozka", deti: { "jméno": ... } }
// Soubor = { typ: "soubor", obsah: "text souboru" }

const KLIC_DISK = "aiden-pocitac-disk";
const KLIC_MISE = "aiden-pocitac-mise-v2";

const VYCHOZI_DISK = {
  typ: "slozka",
  deti: {
    "Dokumenty": {
      typ: "slozka",
      deti: {
        "ahoj.py": { typ: "soubor", obsah:
`# Tohle je komentář – Python ho přeskočí.
# Zmáčkni ▶ Spustit a podívej se dolů na výsledek.

print("Ahoj, světe!")
` },
        "cykly.py": { typ: "soubor", obsah:
`# Cyklus for opakuje odsazené řádky
for i in range(1, 6):
    print("Opakování číslo", i)

print("Hotovo!")
` },
        "podminky.py": { typ: "soubor", obsah:
`teplota = int(input("Kolik je venku stupňů? "))

if teplota >= 25:
    print("Je horko! Vezmi si kraťasy a pití.")
elif teplota >= 10:
    print("Je příjemně, stačí mikina.")
else:
    print("Je zima, vezmi si bundu.")
` },
        "kalkulacka.py": { typ: "soubor", obsah:
`a = int(input("Zadej první číslo: "))
b = int(input("Zadej druhé číslo: "))

print("Součet je", a + b)
print("Rozdíl je", a - b)
print("Součin je", a * b)
` },
        "poznamky.txt": { typ: "soubor", obsah: "Sem si můžeš psát poznámky.\n" }
      }
    },
    "Hry": {
      typ: "slozka",
      deti: {
        "hadej-cislo.py": { typ: "soubor", obsah:
`import random

tajne = random.randint(1, 20)
pokusy = 0
print("Myslím si číslo od 1 do 20. Zkus ho uhodnout!")

while True:
    tip = int(input("Tvůj tip: "))
    pokusy = pokusy + 1
    if tip < tajne:
        print("Moje číslo je větší.")
    elif tip > tajne:
        print("Moje číslo je menší.")
    else:
        print("Uhodl jsi to na", pokusy, "pokusů! 🎉")
        break
` }
      }
    },
    "Lekce": { typ: "slozka", deti: lekceJakoSoubory() },
    "Moje projekty": { typ: "slozka", deti: {} },
    "Čti mě.txt": { typ: "soubor", obsah:
`Vítej ve virtuálním počítači AIden!

Tady si můžeš zkoušet programovat a nic nerozbiješ.
Všechno se ukládá jen v tomhle prohlížeči.

JAK ZAČÍT
1. Otevři ikonu 📚 Lekce Pythonu a začni lekcí 01-co-je-python.py.
   Každá lekce je program: nahoře vysvětlení, dole příklad,
   který spustíš tlačítkem ▶ Spustit.
2. Otevři ikonu 🎯 Mise. Jsou rozdělené od lehkých po těžké
   a každá tě provede krok za krokem.
3. Ve složce Moje projekty tvoř úplně vlastní programy.

TIPY
• Dvojklikem otevřeš složku nebo soubor.
• Ctrl + S uloží soubor.
• Tlačítko „Obnovit počítač“ dole vrátí všechno do začátku.
` }
  }
};

// Ze souboru pocitac-lekce.js udělá soubory do složky Lekce
function lekceJakoSoubory() {
  const deti = {};
  Object.keys(PYTHON_LEKCE).forEach(function (jmeno) {
    deti[jmeno] = { typ: "soubor", obsah: PYTHON_LEKCE[jmeno] };
  });
  return deti;
}

let disk = nactiDisk();

function nactiDisk() {
  const ulozeny = localStorage.getItem(KLIC_DISK);
  if (ulozeny) {
    try { return doplnChybejici(JSON.parse(ulozeny)); } catch (e) { /* poškozená data → výchozí */ }
  }
  return JSON.parse(JSON.stringify(VYCHOZI_DISK));   // hluboká kopie
}

// Kdo měl počítač uložený ze starší verze, dostane nové složky a lekce
// (jeho vlastní soubory zůstanou, jak jsou)
function doplnChybejici(d) {
  ["Lekce", "Moje projekty"].forEach(function (slozka) {
    if (!d.deti[slozka]) d.deti[slozka] = JSON.parse(JSON.stringify(VYCHOZI_DISK.deti[slozka]));
  });
  if (d.deti["Lekce"].typ === "slozka") {
    Object.keys(PYTHON_LEKCE).forEach(function (jmeno) {
      if (!d.deti["Lekce"].deti[jmeno]) d.deti["Lekce"].deti[jmeno] = { typ: "soubor", obsah: PYTHON_LEKCE[jmeno] };
    });
  }
  return d;
}

function ulozDisk() {
  localStorage.setItem(KLIC_DISK, JSON.stringify(disk));
}

// "Dokumenty/ahoj.py" → ["Dokumenty", "ahoj.py"]
function casti(cesta) {
  return cesta.split("/").filter(function (c) { return c !== ""; });
}

// Najde soubor nebo složku podle cesty (nebo vrátí null)
function najdi(cesta) {
  let uzel = disk;
  for (const jmeno of casti(cesta)) {
    if (!uzel || uzel.typ !== "slozka" || !uzel.deti[jmeno]) return null;
    uzel = uzel.deti[jmeno];
  }
  return uzel;
}

function slozkaCesty(cesta) {
  const c = casti(cesta);
  c.pop();
  return c.join("/");
}

function jmenoCesty(cesta) {
  const c = casti(cesta);
  return c[c.length - 1] || "Tento počítač";
}

function spoj(slozka, jmeno) {
  return slozka ? slozka + "/" + jmeno : jmeno;
}

// Když se něco na disku změní, překreslí se všechna okna se soubory
const obnovovace = [];
function obnovVse() {
  ulozDisk();
  obnovovace.forEach(function (f) { f(); });
}


// ---------- 2) OKNA ----------
const monitor = document.getElementById("monitor");
const plocha = document.getElementById("plocha");
const panelOkna = document.getElementById("panel-okna");
let nejvyssiZ = 10;
let posunNovehoOkna = 0;

function otevriOkno(titulek, sirka, vyska) {
  const okno = document.createElement("div");
  okno.className = "okno";
  // Okno nesmí být větší než monitor (např. na menší obrazovce)
  okno.style.width = Math.min(sirka, monitor.clientWidth - 130) + "px";
  okno.style.height = Math.min(vyska, monitor.clientHeight - 80) + "px";
  okno.style.left = (120 + posunNovehoOkna) + "px";
  okno.style.top = (20 + posunNovehoOkna) + "px";
  posunNovehoOkna = (posunNovehoOkna + 30) % 150;

  okno.innerHTML = `
    <div class="okno-lista">
      <span class="okno-titulek"></span>
      <button class="okno-zavrit" title="Zavřít">✕</button>
    </div>
    <div class="okno-telo"></div>`;
  okno.querySelector(".okno-titulek").textContent = titulek;

  // Tlačítko okna v dolní liště
  const tlacitkoVPanelu = document.createElement("button");
  tlacitkoVPanelu.className = "panel-tlacitko";
  tlacitkoVPanelu.textContent = titulek;
  tlacitkoVPanelu.addEventListener("click", function () { doPopredi(okno); });
  panelOkna.appendChild(tlacitkoVPanelu);

  okno.zmenTitulek = function (text) {
    okno.querySelector(".okno-titulek").textContent = text;
    tlacitkoVPanelu.textContent = text;
  };

  okno.zavrit = function () {
    okno.remove();
    tlacitkoVPanelu.remove();
    if (okno.priZavreni) okno.priZavreni();
  };

  okno.querySelector(".okno-zavrit").addEventListener("click", okno.zavrit);
  okno.addEventListener("pointerdown", function () { doPopredi(okno); });

  // Přesouvání okna tažením za horní lištu
  const lista = okno.querySelector(".okno-lista");
  lista.addEventListener("pointerdown", function (e) {
    if (e.target.closest("button")) return;
    const startX = e.clientX - okno.offsetLeft;
    const startY = e.clientY - okno.offsetTop;
    function pohyb(e) {
      const maxX = monitor.clientWidth - 80;
      const maxY = monitor.clientHeight - 80;
      okno.style.left = Math.min(maxX, Math.max(-okno.offsetWidth + 80, e.clientX - startX)) + "px";
      okno.style.top = Math.min(maxY, Math.max(0, e.clientY - startY)) + "px";
    }
    function konec() {
      document.removeEventListener("pointermove", pohyb);
      document.removeEventListener("pointerup", konec);
    }
    document.addEventListener("pointermove", pohyb);
    document.addEventListener("pointerup", konec);
  });

  plocha.appendChild(okno);
  doPopredi(okno);
  return okno;
}

function doPopredi(okno) {
  nejvyssiZ = nejvyssiZ + 1;
  okno.style.zIndex = nejvyssiZ;
}


// ---------- 3) APLIKACE ----------

// Ikony na ploše
const IKONY = [
  { ikona: "📁", nazev: "Soubory", akce: function () { otevriSoubory(""); } },
  { ikona: "📚", nazev: "Lekce Pythonu", akce: function () { otevriSoubory("Lekce"); } },
  { ikona: "💡", nazev: "Moje projekty", akce: function () { otevriSoubory("Moje projekty"); } },
  { ikona: "🎯", nazev: "Mise", akce: otevriMise },
  { ikona: "📄", nazev: "Čti mě.txt", akce: function () { otevriSoubor("Čti mě.txt"); } }
];

IKONY.forEach(function (i) {
  const el = document.createElement("button");
  el.className = "ikona-plocha";
  el.innerHTML = `<span class="ikona-obrazek">${i.ikona}</span><span>${i.nazev}</span>`;
  el.addEventListener("dblclick", i.akce);
  el.addEventListener("keydown", function (e) { if (e.key === "Enter") i.akce(); });
  plocha.appendChild(el);
});


// --- Aplikace SOUBORY (průzkumník) ---
function otevriSoubory(startovniSlozka) {
  let slozka = startovniSlozka;
  let vybrany = null;
  const okno = otevriOkno("📁 Soubory", 460, 340);
  const telo = okno.querySelector(".okno-telo");

  telo.innerHTML = `
    <div class="nastroje">
      <button data-akce="nahoru">⬆ Nahoru</button>
      <button data-akce="soubor">+ Soubor</button>
      <button data-akce="slozka">+ Složka</button>
      <button data-akce="smazat">🗑 Smazat</button>
    </div>
    <div class="adresa"></div>
    <div class="seznam"></div>`;

  function vykresli() {
    const uzel = najdi(slozka);
    if (!uzel) { slozka = ""; return vykresli(); }

    telo.querySelector(".adresa").textContent = "📍 Tento počítač" + (slozka ? " / " + slozka.split("/").join(" / ") : "");
    okno.zmenTitulek("📁 " + jmenoCesty(slozka));

    const seznam = telo.querySelector(".seznam");
    seznam.innerHTML = "";

    // Nejdřív složky, pak soubory, obojí abecedně
    const jmena = Object.keys(uzel.deti).sort(function (a, b) {
      const sa = uzel.deti[a].typ === "slozka" ? 0 : 1;
      const sb = uzel.deti[b].typ === "slozka" ? 0 : 1;
      return sa - sb || a.localeCompare(b, "cs");
    });

    if (jmena.length === 0) {
      seznam.innerHTML = `<p class="prazdne">Složka je prázdná.</p>`;
    }

    jmena.forEach(function (jmeno) {
      const polozka = uzel.deti[jmeno];
      const radek = document.createElement("div");
      radek.className = "soubor-radek" + (vybrany === jmeno ? " vybrany" : "");
      radek.textContent = ikonaSouboru(jmeno, polozka) + "  " + jmeno;
      radek.addEventListener("click", function () { vybrany = jmeno; vykresli(); });
      radek.addEventListener("dblclick", function () {
        const cesta = spoj(slozka, jmeno);
        if (polozka.typ === "slozka") { slozka = cesta; vybrany = null; vykresli(); }
        else otevriSoubor(cesta);
      });
      seznam.appendChild(radek);
    });
  }

  telo.querySelector(".nastroje").addEventListener("click", function (e) {
    const akce = e.target.dataset.akce;
    const uzel = najdi(slozka);

    if (akce === "nahoru") {
      slozka = slozkaCesty(slozka);
      vybrany = null;
    }

    if (akce === "soubor" || akce === "slozka") {
      const navrh = akce === "soubor" ? "novy-program.py" : "Nová složka";
      const jmeno = window.prompt(akce === "soubor" ? "Název souboru (např. muj-program.py nebo text.txt):" : "Název složky:", navrh);
      if (!jmeno) return;
      if (jmeno.includes("/") || jmeno.includes("\\")) { alert("Název nesmí obsahovat lomítko."); return; }
      if (uzel.deti[jmeno]) { alert("Tady už něco se jménem „" + jmeno + "“ je."); return; }
      uzel.deti[jmeno] = akce === "soubor" ? { typ: "soubor", obsah: "" } : { typ: "slozka", deti: {} };
      vybrany = jmeno;
      obnovVse();
      if (akce === "soubor") otevriSoubor(spoj(slozka, jmeno));
      return;
    }

    if (akce === "smazat") {
      if (!vybrany) { alert("Nejdřív klikni na soubor nebo složku, kterou chceš smazat."); return; }
      if (!confirm("Smazat „" + vybrany + "“? (Je to jen ve virtuálním počítači.)")) return;
      delete uzel.deti[vybrany];
      vybrany = null;
      obnovVse();
      return;
    }

    vykresli();
  });

  obnovovace.push(vykresli);
  okno.priZavreni = function () { obnovovace.splice(obnovovace.indexOf(vykresli), 1); };
  vykresli();
}

function ikonaSouboru(jmeno, polozka) {
  if (polozka.typ === "slozka") return "📁";
  if (jmeno.endsWith(".py")) return "🐍";
  if (jmeno.endsWith(".txt")) return "📄";
  return "📃";
}


// --- Aplikace EDITOR (text i Python) ---
function otevriSoubor(cesta) {
  const soubor = najdi(cesta);
  if (!soubor || soubor.typ !== "soubor") { alert("Soubor „" + cesta + "“ neexistuje."); return; }

  const jePython = cesta.endsWith(".py");
  const okno = otevriOkno((jePython ? "🐍 " : "📄 ") + jmenoCesty(cesta), 560, jePython ? 460 : 360);
  const telo = okno.querySelector(".okno-telo");

  telo.innerHTML = `
    <div class="nastroje">
      <button data-akce="ulozit">💾 Uložit</button>
      ${jePython ? '<button data-akce="spustit" class="spustit">▶ Spustit</button>' : ""}
      <span class="stav"></span>
    </div>
    <textarea class="editor" spellcheck="false"></textarea>
    ${jePython ? '<pre class="vystup">Výstup programu se objeví tady.</pre>' : ""}`;

  const editor = telo.querySelector(".editor");
  const stav = telo.querySelector(".stav");
  const vystup = telo.querySelector(".vystup");
  editor.value = soubor.obsah;

  function uloz() {
    const aktualni = najdi(cesta);
    if (!aktualni) { stav.textContent = "Soubor byl smazán."; return false; }
    aktualni.obsah = editor.value;
    obnovVse();
    stav.textContent = "Uloženo ✓";
    return true;
  }

  editor.addEventListener("input", function () { stav.textContent = "● neuloženo"; });

  editor.addEventListener("keydown", function (e) {
    // Tab vloží 4 mezery (v Pythonu se odsazuje mezerami)
    if (e.key === "Tab") {
      e.preventDefault();
      const z = editor.selectionStart;
      editor.value = editor.value.slice(0, z) + "    " + editor.value.slice(editor.selectionEnd);
      editor.selectionStart = editor.selectionEnd = z + 4;
      stav.textContent = "● neuloženo";
    }
    // Ctrl + S uloží
    if (e.key === "s" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      uloz();
    }
  });

  telo.querySelector(".nastroje").addEventListener("click", function (e) {
    if (e.target.dataset.akce === "ulozit") uloz();
    if (e.target.dataset.akce === "spustit") {
      if (uloz()) spustPython(cesta, vystup, e.target);
    }
  });

  editor.focus();
}


// --- Aplikace MISE (průvodce) ---
// Seznam misí je v souboru pocitac-mise.js (UROVNE_MISI).

let splneneMise = JSON.parse(localStorage.getItem(KLIC_MISE) || "[]");   // id splněných misí
let vykresliMise = null;
let oknoMise = null;

function vsechnyMise() {
  return UROVNE_MISI.reduce(function (vse, u) { return vse.concat(u.mise); }, []);
}

// První nesplněná mise = ta, kterou průvodce doporučí
function doporucenaMise() {
  return vsechnyMise().find(function (m) { return !splneneMise.includes(m.id); });
}

function otevriMise() {
  // Když už je okno s misemi otevřené, jen ho přenes dopředu
  if (oknoMise) { doPopredi(oknoMise); return; }

  const okno = otevriOkno("🎯 Mise", 440, 500);
  oknoMise = okno;
  const telo = okno.querySelector(".okno-telo");
  telo.classList.add("mise");

  vykresliMise = function () {
    const vse = vsechnyMise();
    const dalsi = doporucenaMise();
    telo.innerHTML = `<p class="mise-skore">Splněno ${splneneMise.length} z ${vse.length} misí</p>
      <div class="mise-ukazatel"><div style="width: ${Math.round(100 * splneneMise.length / vse.length)}%"></div></div>`;

    UROVNE_MISI.forEach(function (uroven) {
      const hotovych = uroven.mise.filter(function (m) { return splneneMise.includes(m.id); }).length;
      const sekce = document.createElement("details");
      sekce.className = "mise-uroven";
      // Rozbalená je úroveň s doporučenou misí
      sekce.open = !!dalsi && uroven.mise.includes(dalsi);
      sekce.innerHTML = `<summary><b></b> <span class="mise-pocet">${hotovych}/${uroven.mise.length}</span></summary><p class="mise-popis"></p>`;
      sekce.querySelector("summary b").textContent = uroven.nazev;
      sekce.querySelector(".mise-popis").textContent = uroven.popis;

      uroven.mise.forEach(function (m) {
        const hotovo = splneneMise.includes(m.id);
        const blok = document.createElement("div");
        blok.className = "mise-polozka" + (hotovo ? " hotovo" : "") + (m === dalsi ? " dalsi" : "");
        blok.innerHTML = `
          <b>${hotovo ? "✅" : (m === dalsi ? "👉" : "⬜")} <span class="nazev"></span></b>
          <p class="zadani"></p>
          <ol class="kroky"></ol>
          <div class="mise-tlacitka">
            <button data-lekce>📖 Lekce</button>
          </div>
          <details><summary>💡 Nápověda (ukázka kódu)</summary><pre></pre></details>`;
        blok.querySelector(".nazev").textContent = m.nazev;
        blok.querySelector(".zadani").textContent = m.zadani;
        m.kroky.forEach(function (k) {
          const li = document.createElement("li");
          li.textContent = k;
          blok.querySelector(".kroky").appendChild(li);
        });
        blok.querySelector("pre").textContent = m.napoveda;
        blok.querySelector("[data-lekce]").addEventListener("click", function () {
          otevriSoubor("Lekce/" + m.lekce);
        });
        sekce.appendChild(blok);
      });

      telo.appendChild(sekce);
    });

    if (!dalsi) {
      const konec = document.createElement("p");
      konec.className = "mise-skore";
      konec.textContent = "🏆 Splnil jsi všechny mise! Jsi opravdový programátor. Tvoř dál ve složce Moje projekty.";
      telo.appendChild(konec);
    }
  };

  okno.priZavreni = function () { vykresliMise = null; oknoMise = null; };
  vykresliMise();
  okno.style.left = Math.max(10, monitor.clientWidth - 460) + "px";
}

function zkontrolujMise(vysledek) {
  const nove = [];
  vsechnyMise().forEach(function (m) {
    if (!splneneMise.includes(m.id) && m.splneno(vysledek)) {
      splneneMise.push(m.id);
      nove.push(m);
    }
  });
  if (nove.length > 0) {
    localStorage.setItem(KLIC_MISE, JSON.stringify(splneneMise));
    if (vykresliMise) vykresliMise();
    else otevriMise();
    oznameni("🎉 Mise splněna: " + nove.map(function (m) { return m.nazev; }).join(", "));
  }
}

// Krátká zpráva nahoře na monitoru, která sama zmizí
function oznameni(text) {
  const el = document.createElement("div");
  el.className = "oznameni";
  el.textContent = text;
  monitor.appendChild(el);
  setTimeout(function () { el.remove(); }, 4000);
}

function existujeKdekoli(uzel, jmeno) {
  if (uzel.typ !== "slozka") return false;
  return Object.keys(uzel.deti).some(function (k) {
    return (k === jmeno && uzel.deti[k].typ === "soubor") || existujeKdekoli(uzel.deti[k], jmeno);
  });
}


// ---------- 4) PYTHON ----------
// Pyodide se stáhne až při prvním spuštění programu (je to pár MB).
let pythonSlib = null;
const DOMOV = "/home/zak";

// Náhrada za input(): zeptá se oknem prohlížeče a odpověď vypíše do výstupu
const PRIPRAVA_PYTHONU = `
import builtins, js
def _aiden_input(text=""):
    odpoved = js.prompt(str(text))
    if odpoved is None:
        odpoved = ""
    print(str(text) + odpoved)
    return odpoved
builtins.input = _aiden_input
`;

async function spustPython(cesta, vystup, tlacitko) {
  tlacitko.disabled = true;

  if (!pythonSlib) {
    vystup.textContent = "⏳ Načítám Python… (poprvé to trvá pár sekund)";
    pythonSlib = loadPyodide().then(function (py) {
      py.runPython(PRIPRAVA_PYTHONU);
      return py;
    });
  }

  let py;
  try {
    py = await pythonSlib;
  } catch (e) {
    pythonSlib = null;
    vystup.textContent = "Python se nepodařilo načíst. Jsi připojený k internetu?";
    tlacitko.disabled = false;
    return;
  }

  vystup.textContent = "";
  const kod = najdi(cesta).obsah;     // kód programu (kvůli kontrole misí)
  let text = "";
  py.setStdout({ batched: function (s) { text += s + "\n"; vystup.textContent += s + "\n"; } });
  py.setStderr({ batched: function (s) { vystup.textContent += s + "\n"; } });

  let uspech = true;
  try {
    // Zkopíruj virtuální disk do Pythonu, aby programy viděly soubory.
    // Nejdřív odejdi ze složky, kterou budeme mazat (smazat otevřenou složku nejde).
    py.runPython("import os; os.chdir('/')");
    smazStrom(py.FS, DOMOV);
    py.FS.mkdirTree(DOMOV);
    zapisStrom(py.FS, DOMOV, disk);
    py.runPython("os.chdir(" + JSON.stringify(DOMOV + "/" + slozkaCesty(cesta)) + ")");

    const promenne = py.globals.get("dict")();
    promenne.set("__name__", "__main__");
    try {
      await py.runPythonAsync(najdi(cesta).obsah, { globals: promenne });
      vystup.textContent += (text ? "" : "(Program nic nevypsal.)\n") + "\n✔ Program skončil.";
    } catch (e) {
      uspech = false;
      vystup.textContent += prelozChybu(String(e.message || e));
    }
    promenne.destroy();

    // Soubory, které program vytvořil nebo změnil, zkopíruj zpátky
    disk = prectiStrom(py.FS, DOMOV);
    obnovVse();
  } catch (e) {
    uspech = false;
    vystup.textContent += "\n❌ Něco se pokazilo při spouštění: " + (e.message || e);
  }

  vystup.scrollTop = vystup.scrollHeight;
  tlacitko.disabled = false;
  zkontrolujMise({ cesta: cesta, jmeno: jmenoCesty(cesta), kod: kod, text: text, uspech: uspech });
}

function zapisStrom(FS, cesta, uzel) {
  Object.keys(uzel.deti).forEach(function (jmeno) {
    const dite = uzel.deti[jmeno];
    const plna = cesta + "/" + jmeno;
    if (dite.typ === "slozka") {
      FS.mkdir(plna);
      zapisStrom(FS, plna, dite);
    } else {
      FS.writeFile(plna, dite.obsah);
    }
  });
}

function prectiStrom(FS, cesta) {
  const uzel = { typ: "slozka", deti: {} };
  FS.readdir(cesta).forEach(function (jmeno) {
    if (jmeno === "." || jmeno === ".." || jmeno === "__pycache__") return;
    const plna = cesta + "/" + jmeno;
    if (FS.isDir(FS.stat(plna).mode)) {
      uzel.deti[jmeno] = prectiStrom(FS, plna);
    } else {
      uzel.deti[jmeno] = { typ: "soubor", obsah: FS.readFile(plna, { encoding: "utf8" }) };
    }
  });
  return uzel;
}

function smazStrom(FS, cesta) {
  if (!FS.analyzePath(cesta).exists) return;
  FS.readdir(cesta).forEach(function (jmeno) {
    if (jmeno === "." || jmeno === "..") return;
    const plna = cesta + "/" + jmeno;
    if (FS.isDir(FS.stat(plna).mode)) smazStrom(FS, plna);
    else FS.unlink(plna);
  });
  FS.rmdir(cesta);
}

// Z dlouhé anglické chybové hlášky udělá krátkou českou radu
function prelozChybu(zprava) {
  const radky = zprava.trim().split("\n");
  const posledni = radky[radky.length - 1];
  const radek = (zprava.match(/line (\d+)/g) || []).pop();

  const rady = {
    SyntaxError: "Chyba v zápisu – zkontroluj dvojtečky, závorky a uvozovky.",
    IndentationError: "Špatné odsazení – řádky uvnitř cyklu nebo podmínky musí mít na začátku mezery.",
    NameError: "Python nezná tohle jméno – nemáš překlep v názvu proměnné nebo příkazu?",
    TypeError: "Míchají se různé typy dat – třeba text a číslo. Nezapomněl jsi int()?",
    ValueError: "Špatná hodnota – například int() dostal text místo čísla.",
    ZeroDivisionError: "Dělení nulou – nulou dělit nejde.",
    FileNotFoundError: "Soubor nebyl nalezen – zkontroluj jeho jméno a složku."
  };

  let rada = "";
  Object.keys(rady).forEach(function (typ) {
    if (posledni.startsWith(typ)) rada = rady[typ];
  });

  return "\n❌ Chyba" + (radek ? " (" + radek.replace("line", "řádek") + ")" : "") + ": " + posledni +
         (rada ? "\n💡 " + rada : "");
}


// ---------- 5) LIŠTA DOLE ----------
document.getElementById("obnovit").addEventListener("click", function () {
  if (!confirm("Vrátit počítač do původního stavu? Smažou se tvoje soubory i splněné mise.")) return;
  disk = JSON.parse(JSON.stringify(VYCHOZI_DISK));
  splneneMise = [];
  localStorage.removeItem(KLIC_MISE);
  document.querySelectorAll(".okno").forEach(function (o) { o.zavrit(); });
  obnovVse();
});

function aktualizujHodiny() {
  const ted = new Date();
  document.getElementById("hodiny").textContent =
    ted.getHours() + ":" + String(ted.getMinutes()).padStart(2, "0");
}
aktualizujHodiny();
setInterval(aktualizujHodiny, 10000);

// Při prvním spuštění rovnou ukaž soubor Čti mě
if (!localStorage.getItem(KLIC_DISK)) {
  ulozDisk();
  otevriSoubor("Čti mě.txt");
}
