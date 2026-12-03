// =========================================================
// hry/overovna.js – Ověřovna zpráv
// Mediální gramotnost: fakt, nebo názor? Je to reklama?
// Který zdroj je spolehlivý? Co udělat, než něco sdílím?
// =========================================================

const H = AidenHra;

// uroven: 1 = lehká, 2 = střední, 3 = těžká
const ULOHY = [
  // --- Fakt, nebo názor ---
  { uroven: 1, druh: "Fakt, nebo názor?", text: "Praha je hlavní město České republiky.", moznosti: ["Fakt", "Názor"], spravne: "Fakt",
    vysvetleni: "Dá se to ověřit a platí to pro každého – je to fakt." },
  { uroven: 1, druh: "Fakt, nebo názor?", text: "Matematika je nejnudnější předmět na světě.", moznosti: ["Fakt", "Názor"], spravne: "Názor",
    vysvetleni: "Někoho matematika baví, někoho ne. Je to osobní pohled = názor." },
  { uroven: 1, druh: "Fakt, nebo názor?", text: "Voda se při normálním tlaku vaří při 100 °C.", moznosti: ["Fakt", "Názor"], spravne: "Fakt",
    vysvetleni: "To se dá změřit a ověřit pokusem – fakt." },
  { uroven: 1, druh: "Fakt, nebo názor?", text: "Tahle hra má nejhezčí grafiku ze všech her.", moznosti: ["Fakt", "Názor"], spravne: "Názor",
    vysvetleni: "„Nejhezčí“ je hodnocení – každý to vidí jinak." },
  { uroven: 2, druh: "Fakt, nebo názor?", text: "Podle sčítání lidu má Brno přes 370 tisíc obyvatel.", moznosti: ["Fakt", "Názor"], spravne: "Fakt",
    vysvetleni: "Údaj s uvedeným zdrojem (sčítání lidu), který lze dohledat – fakt." },
  { uroven: 2, druh: "Fakt, nebo názor?", text: "Telefony by se měly ve škole úplně zakázat.", moznosti: ["Fakt", "Názor"], spravne: "Názor",
    vysvetleni: "Slova „měly by“ prozrazují názor. O tom se dá diskutovat." },
  { uroven: 3, druh: "Fakt, nebo názor?", text: "Vědci zjistili, že nová svačina je určitě nejzdravější na světě.", moznosti: ["Fakt", "Názor", "Vypadá jako fakt, ale je to nepodložené tvrzení"], spravne: "Vypadá jako fakt, ale je to nepodložené tvrzení",
    vysvetleni: "„Vědci zjistili“ bez jména a zdroje a přehnané „nejzdravější na světě“ – tvrzení se tváří jako fakt, ale nedá se ověřit." },

  // --- Reklama ---
  { uroven: 1, druh: "Je to reklama?", text: "Influencerka ve videu: „Tyhle boty nosím každý den, odkaz se slevou máte v popisku!“", moznosti: ["Ano, je to reklama", "Ne, je to jen její názor"], spravne: "Ano, je to reklama",
    vysvetleni: "Odkaz se slevou = za prodej dostává peníze. Taková spolupráce má být označená jako reklama." },
  { uroven: 2, druh: "Je to reklama?", text: "Článek „10 tipů pro lepší spánek“ – všech 10 tipů doporučuje matraci jedné značky a na konci je tlačítko Koupit.", moznosti: ["Ano, skrytá reklama", "Ne, užitečný článek"], spravne: "Ano, skrytá reklama",
    vysvetleni: "Článek se tváří jako rady, ale cílem je prodat jednu matraci. Hledej nápis „komerční sdělení“ nebo „partner článku“." },
  { uroven: 2, druh: "Je to reklama?", text: "Školní web: „Ve čtvrtek je den otevřených dveří, přijďte se podívat.“", moznosti: ["Ne, je to informace", "Ano, je to reklama"], spravne: "Ne, je to informace",
    vysvetleni: "Škola jen informuje o akci, nic neprodává." },
  { uroven: 3, druh: "Je to reklama?", text: "Youtuber hraje novou hru a na začátku videa je malý nápis „Obsahuje placenou propagaci“.", moznosti: ["Ano, je to reklama", "Ne, hraje ji jen pro radost"], spravne: "Ano, je to reklama",
    vysvetleni: "Placená propagace = firma zaplatila. Youtuber to správně označil, takže víš, že je to reklama." },

  // --- Clickbait ---
  { uroven: 1, druh: "Který titulek je clickbait (návnada na kliknutí)?", moznosti: ["NEUVĚŘÍTE, co se stalo, když otevřel lednici!!! 😱", "Obec otevřela nové dětské hřiště u školy", "Zítra bude podle meteorologů pršet"], spravne: "NEUVĚŘÍTE, co se stalo, když otevřel lednici!!! 😱",
    vysvetleni: "Clickbait láká na zvědavost, nic konkrétního neřekne a používá vykřičníky a emoce." },
  { uroven: 2, druh: "Který titulek je clickbait (návnada na kliknutí)?", moznosti: ["Tenhle trik učitelé nenávidí! Číslo 7 tě šokuje", "Žáci 8. třídy vyhráli krajské kolo soutěže v robotice", "Knihovna prodlužuje otevírací dobu"], spravne: "Tenhle trik učitelé nenávidí! Číslo 7 tě šokuje",
    vysvetleni: "„Tohle tě šokuje“ a „číslo 7“ jsou typické návnady – chtějí kliknutí, ne informovat." },

  // --- Spolehlivý zdroj ---
  { uroven: 1, druh: "Kde si ověříš, jestli zítra nebude škola kvůli sněhu?", moznosti: ["Na webu školy nebo ve zprávě od třídní učitelky", "V anonymním příspěvku na sociální síti", "Od spolužáka, který to slyšel od bratrance"], spravne: "Na webu školy nebo ve zprávě od třídní učitelky",
    vysvetleni: "Nejspolehlivější je oficiální zdroj – ten, kdo o věci rozhoduje." },
  { uroven: 2, druh: "Který zdroj je nejspolehlivější pro informace o zdraví?", moznosti: ["Web ministerstva zdravotnictví nebo lékař", "Video neznámého člověka bez uvedených zdrojů", "Komentář pod článkem"], spravne: "Web ministerstva zdravotnictví nebo lékař",
    vysvetleni: "Odborníci a oficiální instituce ručí za to, co píšou. Anonymní video ani komentář ne." },
  { uroven: 3, druh: "Fotka „žraloka v zaplavené ulici“ obletěla internet. Jak nejlépe ověříš, jestli je pravá?", moznosti: ["Zpětným vyhledáváním obrázku a hledáním zpráv z ověřených médií", "Podle počtu lajků", "Když ji sdílelo hodně kamarádů, je pravá"], spravne: "Zpětným vyhledáváním obrázku a hledáním zpráv z ověřených médií",
    vysvetleni: "Zpětné vyhledávání ukáže, kde se fotka objevila poprvé – často jde o starou nebo upravenou fotku. Lajky pravdu nepotvrzují." },
  { uroven: 3, druh: "Jak poznáš, že obrázek mohla vytvořit umělá inteligence?", moznosti: ["Divné prsty, rozmazaný text, nesmyslné detaily v pozadí", "Je barevný", "Má vysoké rozlišení"], spravne: "Divné prsty, rozmazaný text, nesmyslné detaily v pozadí",
    vysvetleni: "AI často chybuje v detailech: ruce, písmo, odrazy. Jistotu ale dá jen ověření zdroje." },

  // --- Co udělat ---
  { uroven: 1, druh: "Kamarád ti poslal šokující zprávu a píše „Pošli dál všem!“. Co uděláš?", moznosti: ["Nejdřív si ověřím, jestli je pravdivá", "Hned ji pošlu všem", "Přidám k ní ještě vlastní vymyšlené detaily"], spravne: "Nejdřív si ověřím, jestli je pravdivá",
    vysvetleni: "„Pošli dál“ je typický znak řetězových zpráv a hoaxů. Nejdřív ověřit, pak (možná) sdílet." },
  { uroven: 2, druh: "Co je hoax?", moznosti: ["Poplašná nepravdivá zpráva, která se šíří dál", "Druh počítačového viru", "Ověřená zpráva z novin"], spravne: "Poplašná nepravdivá zpráva, která se šíří dál",
    vysvetleni: "Hoax = falešná zpráva, která straší nebo pobuřuje a vyzývá k dalšímu šíření." },
  { uroven: 3, druh: "Článek nemá autora ani datum, web se jmenuje „pravda-ktera-se-taji.info“. Co to naznačuje?", moznosti: ["Zdroj je nedůvěryhodný, informace si ověřím jinde", "Je to tajná pravda, které mám věřit", "Chybějící autor nevadí"], spravne: "Zdroj je nedůvěryhodný, informace si ověřím jinde",
    vysvetleni: "Seriózní článek má autora, datum a zdroje. Název webu, který slibuje „utajovanou pravdu“, je varovný signál." },
  { uroven: 2, druh: "Fakt, nebo názor?", text: "Internet vznikl v 60. letech 20. století jako vojenský a vědecký projekt.", moznosti: ["Fakt", "Názor"], spravne: "Fakt",
    vysvetleni: "Historický údaj, který si ověříš v encyklopedii – fakt." },
  { uroven: 3, druh: "Je to reklama?", text: "Video „Testovali jsme 5 sluchátek“ – vítěz je od firmy, která video sponzorovala, a sponzor je zmíněný jen malým písmem na konci.", moznosti: ["Recenze může být ovlivněná sponzorem", "Je to úplně nezávislý test"], spravne: "Recenze může být ovlivněná sponzorem",
    vysvetleni: "Když test platí firma, jejíž výrobek vyhrál, je potřeba být opatrný. Porovnej víc nezávislých recenzí." }
];

const UROVNE = { lehka: [1], stredni: [1, 2], tezka: [2, 3] };
let balicek = [];

H.spust({
  nazev: "Ověřovna zpráv",
  ikona: "🔍",
  popis: "Na internetu se míchají fakta, názory, reklamy a hoaxy. Trénuj kritické myšlení a nauč se poznat, čemu věřit.",
  jakHrat: "Přečti si zprávu nebo otázku a vyber správnou odpověď. Po každé odpovědi uvidíš vysvětlení, podle čeho se to pozná.",
  obtiznosti: [
    { id: "lehka", nazev: "Lehká", popis: "Fakta, názory a jasné návnady" },
    { id: "stredni", nazev: "Střední", popis: "Skrytá reklama, zdroje, hoaxy" },
    { id: "tezka", nazev: "Těžká", popis: "Nepodložená tvrzení, AI obrázky" }
  ],
  pocetUloh: 8,

  vytvorUlohu: function (obt, poradi) {
    if (poradi === 0) {
      balicek = H.zamichej(ULOHY.filter(function (u) { return UROVNE[obt].indexOf(u.uroven) !== -1; }));
    }
    return balicek[poradi % balicek.length];
  },

  vykresli: function (u, misto, hotovo) {
    misto.innerHTML = '<p class="pocitadlo"></p><h2></h2>';
    H.text(misto.querySelector(".pocitadlo"), u.druh);
    if (u.text) {
      H.text(misto.querySelector("h2"), "„" + u.text + "“");
    } else {
      H.text(misto.querySelector("h2"), u.druh);
      misto.querySelector(".pocitadlo").remove();
    }
    H.moznosti(misto, u.moznosti, u.spravne, hotovo, u.vysvetleni);
  }
});
