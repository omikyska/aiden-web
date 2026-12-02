// =========================================================
// pocitac-mise.js – mise ve virtuálním počítači
//
// Mise jsou rozdělené podle obtížnosti. Každá má:
//   zadani    – co je cílem
//   kroky     – průvodce krok za krokem
//   lekce     – který soubor ve složce Lekce se k ní hodí
//   napoveda  – ukázka kódu, když si nevíš rady
//   splneno   – kontrola: dostane výsledek spuštění programu
//               v = { cesta, jmeno, kod, text, uspech }
//                 kod    = kód programu
//                 text   = co program vypsal
//                 uspech = skončil bez chyby?
// =========================================================

// Pomocník: kolikrát se v kódu objevuje daný text
function pocet(kod, hledany) {
  return kod.split(hledany).length - 1;
}

// Pomocník: řádky výstupu bez prázdných
function radkyVystupu(text) {
  return text.split("\n").map(function (r) { return r.trim(); }).filter(function (r) { return r !== ""; });
}

const UROVNE_MISI = [
  {
    nazev: "🟢 Lehké – první kroky",
    popis: "Naučíš se spouštět programy, vypisovat text a používat proměnné.",
    mise: [
      {
        id: "prvni-program",
        nazev: "Spusť svůj první program",
        zadani: "Spusť program ahoj.py ve složce Dokumenty.",
        kroky: [
          "Na ploše dvakrát klikni na ikonu Soubory.",
          "Dvakrát klikni na složku Dokumenty a pak na ahoj.py.",
          "V okně programu zmáčkni zelené tlačítko ▶ Spustit.",
          "Dole uvidíš, co program vypsal."
        ],
        lekce: "01-co-je-python.py",
        napoveda: "Stačí otevřít soubor a kliknout na ▶ Spustit.",
        splneno: function (v) { return v.jmeno === "ahoj.py" && v.uspech; }
      },
      {
        id: "pozdrav",
        nazev: "Pozdrav sám sebe",
        zadani: "Uprav ahoj.py, aby místo „Ahoj, světe!“ pozdravil tebe.",
        kroky: [
          "Otevři ahoj.py.",
          "V řádku print(\"Ahoj, světe!\") přepiš text mezi uvozovkami, třeba na Ahoj, Ondro!",
          "Ulož (💾 nebo Ctrl + S) a spusť."
        ],
        lekce: "02-vypisovani-textu.py",
        napoveda: 'print("Ahoj, Ondro!")',
        splneno: function (v) { return v.jmeno === "ahoj.py" && v.uspech && /ahoj/i.test(v.text) && !/světe/i.test(v.text); }
      },
      {
        id: "vizitka",
        nazev: "Moje vizitka",
        zadani: "Vytvoř program vizitka.py, který o tobě vypíše aspoň 3 řádky: jméno, třídu a koníček. Použij proměnné.",
        kroky: [
          "V okně Soubory otevři Dokumenty a klikni na + Soubor.",
          "Pojmenuj ho vizitka.py.",
          "Vytvoř proměnné jmeno, trida a konicek.",
          "Každou vypiš pomocí print() a spusť."
        ],
        lekce: "03-promenne.py",
        napoveda: 'jmeno = "Ondra"\ntrida = "8.B"\nkonicek = "programování"\n\nprint("Jméno:", jmeno)\nprint("Třída:", trida)\nprint("Koníček:", konicek)',
        splneno: function (v) { return v.jmeno === "vizitka.py" && v.uspech && radkyVystupu(v.text).length >= 3 && v.kod.includes("="); }
      },
      {
        id: "kalkulacka",
        nazev: "Vylepši kalkulačku",
        zadani: "Kalkulačka v Dokumentech umí sčítat, odčítat a násobit. Přidej do ní dělení.",
        kroky: [
          "Otevři Dokumenty/kalkulacka.py a jednou ji spusť, ať víš, co dělá.",
          "Pod poslední print přidej řádek, který vypíše podíl a / b.",
          "Ulož a spusť. Zkus i dělení nulou – co se stane?"
        ],
        lekce: "04-pocitani.py",
        napoveda: 'print("Podíl je", a / b)',
        splneno: function (v) { return v.jmeno === "kalkulacka.py" && v.uspech && /a\s*\/\s*b/.test(v.kod); }
      }
    ]
  },

  {
    nazev: "🟡 Střední – rozhodování a opakování",
    popis: "Program se bude ptát, rozhodovat a opakovat.",
    mise: [
      {
        id: "odpocet",
        nazev: "Odpočet",
        zadani: "Vytvoř odpocet.py, který vypíše čísla od 10 do 1, každé na nový řádek.",
        kroky: [
          "Vytvoř nový soubor odpocet.py.",
          "Použij cyklus for a range, který počítá pozpátku.",
          "Uvnitř cyklu (odsazeně!) vypiš číslo."
        ],
        lekce: "07-cykly.py",
        napoveda: "for i in range(10, 0, -1):\n    print(i)",
        splneno: function (v) { return v.jmeno === "odpocet.py" && v.uspech && radkyVystupu(v.text).join(",") === "10,9,8,7,6,5,4,3,2,1"; }
      },
      {
        id: "heslo",
        nazev: "Tajný vchod",
        zadani: "Vytvoř heslo.py, který se zeptá na heslo. Když je správné, vypíše „Přístup povolen“, jinak „Špatné heslo“.",
        kroky: [
          "Ulož odpověď z input() do proměnné.",
          "Porovnej ji s heslem pomocí == v podmínce if.",
          "Do větve else dej zprávu o špatném hesle.",
          "Vyzkoušej správné i špatné heslo."
        ],
        lekce: "06-podminky.py",
        napoveda: 'heslo = input("Zadej heslo: ")\n\nif heslo == "aiden123":\n    print("Přístup povolen")\nelse:\n    print("Špatné heslo")',
        splneno: function (v) { return v.jmeno === "heslo.py" && v.uspech && v.kod.includes("input(") && v.kod.includes("if") && v.kod.includes("=="); }
      },
      {
        id: "nasobilka",
        nazev: "Násobilka na přání",
        zadani: "Vytvoř nasobilka.py: zeptá se na číslo a vypíše jeho násobilku od 1 do 10.",
        kroky: [
          "Zeptej se na číslo a převeď ho pomocí int().",
          "Udělej cyklus for i in range(1, 11).",
          "V cyklu vypiš i, číslo a jejich součin."
        ],
        lekce: "07-cykly.py",
        napoveda: 'cislo = int(input("Které číslo? "))\nfor i in range(1, 11):\n    print(i, "×", cislo, "=", i * cislo)',
        splneno: function (v) { return v.jmeno === "nasobilka.py" && v.uspech && v.kod.includes("input(") && v.kod.includes("for") && radkyVystupu(v.text).length >= 10; }
      },
      {
        id: "hadej",
        nazev: "Uhodni číslo",
        zadani: "Ve složce Hry spusť hadej-cislo.py a uhodni tajné číslo. Pak si přečti kód – rozumíš, jak funguje?",
        kroky: [
          "Otevři Hry/hadej-cislo.py a spusť ho.",
          "Začni tipem 10 a podle nápovědy se přibližuj.",
          "Po výhře najdi v kódu while True a break – podívej se do lekce o cyklech, co dělají."
        ],
        lekce: "10-nahoda.py",
        napoveda: "Nejrychlejší strategie: vždy tipni číslo uprostřed zbývajícího rozsahu.",
        splneno: function (v) { return v.jmeno === "hadej-cislo.py" && /Uhodl jsi/.test(v.text); }
      }
    ]
  },

  {
    nazev: "🔴 Těžké – seznamy, funkce a soubory",
    popis: "Nástroje, které používají opravdoví programátoři.",
    mise: [
      {
        id: "seznam",
        nazev: "Nákupní seznam",
        zadani: "Vytvoř seznam.py se seznamem aspoň 4 věcí a vypiš je očíslované (1. mléko, 2. chleba…).",
        kroky: [
          "Vytvoř seznam v hranatých závorkách.",
          "Připrav si počítadlo poradi = 1.",
          "Projdi seznam cyklem for, vypiš poradi a věc a počítadlo zvětši o 1."
        ],
        lekce: "08-seznamy.py",
        napoveda: 'nakup = ["mléko", "chleba", "jablka", "sýr"]\nporadi = 1\nfor vec in nakup:\n    print(str(poradi) + ".", vec)\n    poradi = poradi + 1',
        splneno: function (v) { return v.jmeno === "seznam.py" && v.uspech && v.kod.includes("[") && v.kod.includes("for") && radkyVystupu(v.text).length >= 4; }
      },
      {
        id: "funkce",
        nazev: "Vlastní příkaz",
        zadani: "Vytvoř funkce.py s vlastní funkcí (def), která něco vypíše nebo spočítá, a zavolej ji aspoň dvakrát s různými hodnotami.",
        kroky: [
          "Napiš def jmeno_funkce(parametr): a pod to odsazený kód.",
          "Pod funkci (už bez odsazení) ji dvakrát zavolej.",
          "Spusť a zkontroluj, že se výsledek vypsal dvakrát."
        ],
        lekce: "09-funkce.py",
        napoveda: 'def hvezdicky(pocet):\n    print("*" * pocet)\n\nhvezdicky(3)\nhvezdicky(7)',
        splneno: function (v) { return v.jmeno === "funkce.py" && v.uspech && v.kod.includes("def ") && radkyVystupu(v.text).length >= 2; }
      },
      {
        id: "knp",
        nazev: "Kámen, nůžky, papír",
        zadani: "Vytvoř knp.py: hráč napíše kámen, nůžky nebo papír, počítač náhodně vybere a program vyhlásí vítěze.",
        kroky: [
          "import random a seznam moznosti = [\"kámen\", \"nůžky\", \"papír\"].",
          "Volbu počítače vyber pomocí random.choice(moznosti).",
          "Volbu hráče získej přes input().",
          "Podmínkami if/elif rozhodni: remíza, výhra, nebo prohra.",
          "Bonus: hraj v cyklu na 3 vítězná kola."
        ],
        lekce: "10-nahoda.py",
        napoveda: 'import random\nmoznosti = ["kámen", "nůžky", "papír"]\npocitac = random.choice(moznosti)\nhrac = input("kámen, nůžky, nebo papír? ")\nprint("Počítač má:", pocitac)\n\nif hrac == pocitac:\n    print("Remíza!")\nelif (hrac == "kámen" and pocitac == "nůžky") or (hrac == "nůžky" and pocitac == "papír") or (hrac == "papír" and pocitac == "kámen"):\n    print("Vyhrál jsi!")\nelse:\n    print("Prohrál jsi.")',
        splneno: function (v) { return v.jmeno === "knp.py" && v.uspech && v.kod.includes("random") && v.kod.includes("input(") && v.kod.includes("if"); }
      },
      {
        id: "denik",
        nazev: "Program, který píše soubory",
        zadani: "Napiš program, který vytvoří soubor pozdrav.txt s libovolným textem. Pak ho najdi v okně Soubory a otevři.",
        kroky: [
          "Vytvoř nový soubor .py, třeba zapis.py.",
          "Použij with open(\"pozdrav.txt\", \"w\") as f: a f.write(...).",
          "Spusť a otevři složku, ve které program je – soubor tam přibude."
        ],
        lekce: "11-soubory.py",
        napoveda: 'with open("pozdrav.txt", "w") as f:\n    f.write("Ahoj ze souboru!")',
        splneno: function () { return existujeKdekoli(disk, "pozdrav.txt"); }
      }
    ]
  },

  {
    nazev: "⭐ Tvůrce – vytvoř něco vlastního",
    popis: "Žádné hotové řešení. Vymysli si vlastní program a použij všechno, co umíš.",
    mise: [
      {
        id: "vlastni-kviz",
        nazev: "Vlastní kvíz",
        zadani: "Vytvoř muj-kviz.py: aspoň 3 otázky na téma, které tě baví, počítání bodů a výsledek na konci.",
        kroky: [
          "Vymysli téma (fotbal, Minecraft, zvířata…) a 3 otázky se správnými odpověďmi.",
          "Na začátku nastav body = 0.",
          "U každé otázky: input() → if odpověď == správná → body = body + 1.",
          "Na konci vypiš počet bodů.",
          "Bonus: otázky a odpovědi dej do seznamů a projdi je cyklem."
        ],
        lekce: "06-podminky.py",
        napoveda: 'body = 0\n\nodpoved = input("Hlavní město Francie? ")\nif odpoved == "Paříž":\n    body = body + 1\n\n# ... další otázky ...\n\nprint("Máš", body, "bodů ze 3")',
        splneno: function (v) { return v.jmeno === "muj-kviz.py" && v.uspech && (pocet(v.kod, "input(") >= 3 || (v.kod.includes("for") && v.kod.includes("input("))) && v.kod.includes("if"); }
      },
      {
        id: "pribeh",
        nazev: "Textová hra – příběh s volbami",
        zadani: "Vytvoř pribeh.py: hráč aspoň dvakrát volí, kudy půjde, a podle voleb dojde k různým koncům.",
        kroky: [
          "Napiš začátek příběhu pomocí print().",
          "Zeptej se hráče na první volbu (např. „vlevo / vpravo“).",
          "Pro každou volbu napiš pokračování (if / else).",
          "Uvnitř větví přidej druhou volbu – vznikne strom příběhu.",
          "Vymysli aspoň 3 různé konce."
        ],
        lekce: "06-podminky.py",
        napoveda: 'print("Stojíš před temnou jeskyní.")\nvolba = input("Vejdeš dovnitř? (ano/ne) ")\nif volba == "ano":\n    print("Uvnitř je truhla a drak.")\n    volba2 = input("Otevřeš truhlu, nebo utečeš? ")\n    if volba2 == "otevřu":\n        print("Našel jsi poklad! 💰")\n    else:\n        print("Utekl jsi včas.")\nelse:\n    print("Jdeš domů na večeři.")',
        splneno: function (v) { return v.jmeno === "pribeh.py" && v.uspech && pocet(v.kod, "input(") >= 2 && pocet(v.kod, "if ") >= 2; }
      },
      {
        id: "vlastni-projekt",
        nazev: "Můj vlastní projekt",
        zadani: "Ve složce Moje projekty vytvoř úplně vlastní program – cokoli tě napadne. Musí mít aspoň 15 řádků kódu a proběhnout bez chyby.",
        kroky: [
          "Vymysli nápad: generátor přezdívek, hra s kostkou, převodník jednotek, kalkulačka kapesného…",
          "Rozděl ho na menší části (dekompozice!) – co program udělá jako první, co potom?",
          "Otevři složku Moje projekty a vytvoř nový soubor .py.",
          "Piš po malých kouscích a často spouštěj – chyby se tak hledají snadno.",
          "Na začátek dej komentář # s popisem, co program dělá."
        ],
        lekce: "09-funkce.py",
        napoveda: "Nápady: převodník (km → míle, °C → °F), generátor hesel ze slov, hra „kdo dřív k 21“, tamagoči, které má hlad a žízeň, náhodný výběr oběda.",
        splneno: function (v) {
          const radkyKodu = v.kod.split("\n").filter(function (r) { return r.trim() !== "" && !r.trim().startsWith("#"); });
          return v.cesta.indexOf("Moje projekty/") === 0 && v.uspech && radkyKodu.length >= 15;
        }
      }
    ]
  }
];
