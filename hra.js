// =========================================================
// hra.js – bloková hra „Doveď data do procesoru“
// Hráč skládá bloky (jdi dopředu, otoč se, opakuj),
// my je pak přečteme a balíček dat podle nich pohneme.
// =========================================================


// ---------- 1) ÚROVNĚ ----------
// Mapa je seznam řádků. Každý znak je jedno políčko:
//   #  = zeď      .  = cesta      S = start      C = cíl (procesor)
const urovne = [
  {
    zadani: "Doveď balíček dat 📦 rovně až do procesoru.",
    mapa: [
      "#######",
      "#S...C#",
      "#######"
    ]
  },
  {
    zadani: "Cesta zatáčí! Použij bloky „otoč se vpravo“ a „otoč se vlevo“.",
    mapa: [
      "#######",
      "#S..###",
      "###.###",
      "###..C#",
      "#######"
    ]
  },
  {
    zadani: "Schody! Najdi, co se opakuje, a použij blok „opakuj“. Zvládneš to s 5 bloky?",
    mapa: [
      "######",
      "#S.###",
      "##..##",
      "###..#",
      "####C#",
      "######"
    ]
  }
];


// ---------- 2) BLOKY ----------
// Popis vzhledu bloků. %1 = místo, kam se vloží políčko nebo další bloky.
Blockly.common.defineBlocksWithJsonArray([
  {
    type: "start",
    message0: "▶ když klikneš na Spustit",
    nextStatement: null,
    colour: "#f59e0b"
  },
  {
    type: "dopredu",
    message0: "jdi dopředu",
    previousStatement: null,
    nextStatement: null,
    colour: "#3b82f6"
  },
  {
    type: "vlevo",
    message0: "otoč se vlevo ↺",
    previousStatement: null,
    nextStatement: null,
    colour: "#06b6d4"
  },
  {
    type: "vpravo",
    message0: "otoč se vpravo ↻",
    previousStatement: null,
    nextStatement: null,
    colour: "#06b6d4"
  },
  {
    type: "opakuj",
    message0: "opakuj %1 krát",
    args0: [{ type: "field_number", name: "POCET", value: 3, min: 1, max: 10, precision: 1 }],
    message1: "%1",
    args1: [{ type: "input_statement", name: "TELO" }],
    previousStatement: null,
    nextStatement: null,
    colour: "#7c3aed"
  }
]);

// Tmavý vzhled podle barev AIdenu
const tema = Blockly.Theme.defineTheme("aiden", {
  base: Blockly.Themes.Classic,
  componentStyles: {
    workspaceBackgroundColour: "#11112b",
    flyoutBackgroundColour: "#1a1a3d",
    flyoutOpacity: 1,
    scrollbarColour: "#4b4b80"
  }
});

// Vložíme editor bloků do <div id="bloky">
const plocha = Blockly.inject("bloky", {
  renderer: "zelos",            // kulatý, „hravý“ vzhled bloků
  theme: tema,
  media: "https://unpkg.com/blockly@11/media/",  // obrázky koše a lupy
  trashcan: true,              // koš na mazání bloků
  zoom: { controls: true, startScale: 0.9 },
  toolbox: {
    kind: "flyoutToolbox",      // nabídka bloků vlevo
    contents: [
      { kind: "block", type: "dopredu" },
      { kind: "block", type: "vlevo" },
      { kind: "block", type: "vpravo" },
      { kind: "block", type: "opakuj" }
    ]
  }
});

// Na plochu dáme startovní blok, který nejde smazat
function pripravPlochu() {
  plocha.clear();
  const start = plocha.newBlock("start");
  start.initSvg();
  start.render();
  start.moveBy(40, 30);
  start.setDeletable(false);
  plocha.scroll(0, 0);          // posuň pohled do levého horního rohu
}


// ---------- 3) HŘIŠTĚ (kreslení na <canvas>) ----------
const platno = document.getElementById("hriste");
const kresli = platno.getContext("2d");
const POLICKO = 60;   // velikost jednoho políčka v pixelech

// Směry: 0 = doprava, 1 = dolů, 2 = doleva, 3 = nahoru
const POSUN_X = [1, 0, -1, 0];
const POSUN_Y = [0, 1, 0, -1];

let cisloUrovne = 0;
let mapa;
let robot;            // { x, y, smer }
let bezi = false;     // právě se přehrává program?

function nactiUroven() {
  const u = urovne[cisloUrovne];
  mapa = u.mapa;

  // Najdi start
  for (let y = 0; y < mapa.length; y++) {
    const x = mapa[y].indexOf("S");
    if (x !== -1) robot = { x: x, y: y, smer: 0 };
  }

  platno.width = mapa[0].length * POLICKO;
  platno.height = mapa.length * POLICKO;

  document.getElementById("uroven-text").textContent =
    "Úroveň " + (cisloUrovne + 1) + " ze " + urovne.length;
  document.getElementById("zadani").textContent = u.zadani;
  document.getElementById("zprava").textContent = "";
  document.getElementById("dalsi-uroven").style.display = "none";

  vykresli();
}

function vykresli() {
  kresli.clearRect(0, 0, platno.width, platno.height);

  // Políčka
  for (let y = 0; y < mapa.length; y++) {
    for (let x = 0; x < mapa[y].length; x++) {
      const znak = mapa[y][x];
      kresli.fillStyle = znak === "#" ? "#07071a" : "#1e1e4a";
      kresli.fillRect(x * POLICKO + 2, y * POLICKO + 2, POLICKO - 4, POLICKO - 4);

      if (znak === "C") {
        // Procesor = fialovo-modrý čtverec s nápisem CPU
        const g = kresli.createLinearGradient(x * POLICKO, y * POLICKO, (x + 1) * POLICKO, (y + 1) * POLICKO);
        g.addColorStop(0, "#7c3aed");
        g.addColorStop(1, "#3b82f6");
        kresli.fillStyle = g;
        kresli.fillRect(x * POLICKO + 10, y * POLICKO + 10, POLICKO - 20, POLICKO - 20);
        kresli.fillStyle = "white";
        kresli.font = "bold 13px Poppins, Arial";
        kresli.textAlign = "center";
        kresli.textBaseline = "middle";
        kresli.fillText("CPU", x * POLICKO + POLICKO / 2, y * POLICKO + POLICKO / 2);
      }
    }
  }

  // Balíček dat
  const stredX = robot.x * POLICKO + POLICKO / 2;
  const stredY = robot.y * POLICKO + POLICKO / 2;
  kresli.font = "30px serif";
  kresli.textAlign = "center";
  kresli.textBaseline = "middle";
  kresli.fillText("📦", stredX, stredY);

  // Šipka, kterým směrem se balíček dívá
  kresli.fillStyle = "#facc15";
  kresli.beginPath();
  const dx = POSUN_X[robot.smer], dy = POSUN_Y[robot.smer];
  const spickaX = stredX + dx * 26, spickaY = stredY + dy * 26;
  kresli.moveTo(spickaX, spickaY);
  kresli.lineTo(stredX + dx * 16 - dy * 7, stredY + dy * 16 + dx * 7);
  kresli.lineTo(stredX + dx * 16 + dy * 7, stredY + dy * 16 - dx * 7);
  kresli.fill();
}


// ---------- 4) PŘEČTENÍ BLOKŮ ----------
// Projde bloky jeden po druhém a vytvoří seznam příkazů,
// např. ["dopredu", "vpravo", "dopredu"].
function prectiBloky(blok, prikazy) {
  while (blok) {
    if (blok.type === "opakuj") {
      const pocet = Number(blok.getFieldValue("POCET"));
      const vnitrek = blok.getInputTargetBlock("TELO");
      for (let i = 0; i < pocet; i++) {
        prectiBloky(vnitrek, prikazy);
      }
    } else {
      prikazy.push(blok.type);
    }
    blok = blok.getNextBlock();   // další blok pod tímhle
  }
  return prikazy;
}


// ---------- 5) SPUŠTĚNÍ PROGRAMU ----------
function spust() {
  if (bezi) return;

  const start = plocha.getBlocksByType("start")[0];
  const prikazy = prectiBloky(start.getNextBlock(), []);
  const zprava = document.getElementById("zprava");

  if (prikazy.length === 0) {
    zprava.textContent = "Přetáhni nějaké bloky pod oranžový blok „Spustit“.";
    return;
  }

  nactiUroven();              // balíček zpátky na start
  bezi = true;
  let krok = 0;

  // Každých 400 ms provedeme jeden příkaz
  const casovac = setInterval(function () {
    const prikaz = prikazy[krok];

    if (prikaz === "vlevo") robot.smer = (robot.smer + 3) % 4;
    if (prikaz === "vpravo") robot.smer = (robot.smer + 1) % 4;
    if (prikaz === "dopredu") {
      const noveX = robot.x + POSUN_X[robot.smer];
      const noveY = robot.y + POSUN_Y[robot.smer];
      if (mapa[noveY][noveX] === "#") {
        konec("💥 Au! Balíček narazil do zdi. Zkus program upravit.");
        return;
      }
      robot.x = noveX;
      robot.y = noveY;
    }

    vykresli();

    if (mapa[robot.y][robot.x] === "C") {
      konec("🎉 Výborně! Data dorazila do procesoru.", true);
      return;
    }

    krok = krok + 1;
    if (krok >= prikazy.length) {
      konec("🤔 Program skončil, ale balíček ještě není v cíli.");
    }
  }, 400);

  function konec(text, vyhra) {
    clearInterval(casovac);
    bezi = false;
    zprava.textContent = text;
    if (vyhra) {
      if (cisloUrovne < urovne.length - 1) {
        document.getElementById("dalsi-uroven").style.display = "inline-block";
      } else {
        zprava.textContent = "🏆 Hotovo! Prošel jsi všechny úrovně. Jsi programátor!";
      }
    }
  }
}


// ---------- 6) TLAČÍTKA ----------
document.getElementById("spustit").addEventListener("click", spust);

document.getElementById("znovu").addEventListener("click", function () {
  if (!bezi) nactiUroven();
});

document.getElementById("dalsi-uroven").addEventListener("click", function () {
  cisloUrovne = cisloUrovne + 1;
  pripravPlochu();
  nactiUroven();
});


// ---------- START ----------
pripravPlochu();
nactiUroven();
