// =========================================================
// obsah.js – VŠECHNY LEKCE A KVÍZY AIdenu na jednom místě
//
// Témata vycházejí z RVP ZV (2021), vzdělávací obor Informatika,
// 2. stupeň. RVP nedělí učivo do ročníků – rozdělení do 6.–9.
// ročníku je náš návrh.
//
// JAK PŘIDAT NOVOU LEKCI:
//   zkopíruj jeden celý blok { id: ..., kviz: [...] }, vlož ho
//   na konec seznamu a přepiš texty. Stránky se vytvoří samy.
//
// spravne = pořadí správné odpovědi, POČÍTÁ SE OD NULY
//           (0 = první možnost, 1 = druhá, ...)
// =========================================================

const OKRUHY = {
  data: "Data, informace a modelování",
  algoritmy: "Algoritmizace a programování",
  systemy: "Informační systémy",
  technologie: "Digitální technologie"
};

const LEKCE = [

  // ======================= 6. ROČNÍK =======================
  {
    id: "pocitac",
    rocnik: 6,
    okruh: "technologie",
    ikona: "🖥️",
    nazev: "Z čeho se skládá počítač",
    minuty: 10,
    rvp: ["I-9-4-01"],
    uvod: "Počítač není jedna věc. Je to tým součástek a každá má svou práci. Funguje trochu jako lidské tělo: něco přemýšlí, něco si pamatuje a něco dodává energii.",
    karty: [
      { ikona: "🧠", nadpis: "Procesor (CPU)", text: "Počítá a rozhoduje. Provádí všechny příkazy, které počítač dostane – miliardy za sekundu.", prirovnani: "Je to <b>mozek</b> počítače." },
      { ikona: "📋", nadpis: "Operační paměť (RAM)", text: "Drží to, s čím počítač právě pracuje: otevřené programy, hru, rozepsaný text. Je hodně rychlá, ale <b>po vypnutí se vymaže</b>.", prirovnani: "Je to <b>pracovní stůl</b> – co máš zrovna rozložené." },
      { ikona: "💾", nadpis: "Úložiště (disk SSD nebo HDD)", text: "Uchovává soubory, fotky, hry i samotný systém. Data na něm <b>zůstanou i po vypnutí</b>.", prirovnani: "Je to <b>knihovna</b>, kam věci ukládáš natrvalo." },
      { ikona: "🖼️", nadpis: "Grafická karta (GPU)", text: "Vytváří obraz, který vidíš na monitoru. Hodně se nadře u her a videí.", prirovnani: "Je to <b>malíř</b>, který rychle kreslí obrázky." },
      { ikona: "🔌", nadpis: "Základní deska", text: "Velká deska, do které se všechny součástky zapojují. Propojuje je, aby si mohly posílat data.", prirovnani: "Je to <b>síť silnic</b> mezi součástkami." },
      { ikona: "⚡", nadpis: "Zdroj", text: "Bere elektřinu ze zásuvky a rozvádí ji ke všem součástkám.", prirovnani: "Je to <b>jídlo a pití</b> – bez energie nic nefunguje." },
      { ikona: "⌨️", nadpis: "Vstupní zařízení", text: "Posílají informace <b>do</b> počítače: klávesnice, myš, mikrofon, webkamera, skener." },
      { ikona: "🔈", nadpis: "Výstupní zařízení", text: "Posílají informace <b>z</b> počítače k nám: monitor, reproduktory, sluchátka, tiskárna." }
    ],
    shrnuti: "Procesor přemýšlí, RAM si pamatuje, co se děje teď, disk si pamatuje natrvalo, grafická karta kreslí, základní deska všechno propojuje a zdroj dodává energii.",
    kviz: [
      { otazka: "Která součástka je „mozek“ počítače a provádí příkazy?", moznosti: ["Grafická karta", "Procesor (CPU)", "Zdroj", "Monitor"], spravne: 1, vysvetleni: "Procesor (CPU) počítá a rozhoduje – provádí miliardy příkazů za sekundu." },
      { otazka: "Co se stane s daty v operační paměti (RAM), když počítač vypneš?", moznosti: ["Zůstanou tam", "Přesunou se na monitor", "Vymažou se", "Vytisknou se"], spravne: 2, vysvetleni: "RAM je jako pracovní stůl – po vypnutí se „uklidí“. Natrvalo se data ukládají na disk." },
      { otazka: "Kam si počítač ukládá fotky a hry natrvalo?", moznosti: ["Na disk (SSD nebo HDD)", "Do RAM", "Do zdroje", "Do myši"], spravne: 0, vysvetleni: "Disk je jako knihovna – data na něm zůstanou i po vypnutí." },
      { otazka: "Která součástka vytváří obraz, který vidíš na monitoru?", moznosti: ["Zdroj", "Klávesnice", "Základní deska", "Grafická karta (GPU)"], spravne: 3, vysvetleni: "Grafická karta je jako malíř – rychle kreslí obrázky pro monitor." },
      { otazka: "Co dělá základní deska?", moznosti: ["Propojuje všechny součástky", "Chladí procesor", "Ukládá fotky", "Přehrává zvuk"], spravne: 0, vysvetleni: "Základní deska je jako síť silnic – součástky se do ní zapojují a posílají si přes ni data." },
      { otazka: "K čemu slouží zdroj?", moznosti: ["Ke zrychlení internetu", "Rozvádí elektřinu ke všem součástkám", "Ukládá hesla", "Kreslí obraz"], spravne: 1, vysvetleni: "Zdroj bere elektřinu ze zásuvky a rozvádí ji. Bez energie nic nefunguje." },
      { otazka: "Které z těchto zařízení je VSTUPNÍ?", moznosti: ["Monitor", "Reproduktory", "Klávesnice", "Tiskárna"], spravne: 2, vysvetleni: "Klávesnicí posíláš informace DO počítače. Ostatní jsou výstupní." },
      { otazka: "Které z těchto zařízení je VÝSTUPNÍ?", moznosti: ["Myš", "Mikrofon", "Webkamera", "Sluchátka"], spravne: 3, vysvetleni: "Sluchátka ti přinášejí zvuk Z počítače. Myš, mikrofon a webkamera posílají informace DO počítače." }
    ]
  },

  {
    id: "soubory",
    rocnik: 6,
    okruh: "technologie",
    ikona: "📁",
    nazev: "Soubory, složky a operační systém",
    minuty: 10,
    rvp: ["I-9-4-01", "I-9-4-02"],
    uvod: "Když zapneš počítač, jako první se spustí operační systém. Stará se o to, aby všechno fungovalo – a aby ses v počítači vyznal i ty.",
    karty: [
      { ikona: "🪟", nadpis: "Operační systém", text: "Hlavní program počítače. Spouští ostatní programy, hlídá paměť a ovládá zařízení jako myš nebo tiskárnu. Příklady: Windows, macOS, Linux, Android, iOS.", prirovnani: "Je to <b>ředitel školy</b> – sám neučí, ale řídí, aby všechno běželo." },
      { ikona: "📄", nadpis: "Soubor", text: "Jedna uložená věc: fotka, text, písnička, program. Každý soubor má <b>jméno</b> a <b>příponu</b>." },
      { ikona: "🏷️", nadpis: "Přípona", text: "Část názvu za tečkou. Říká, jaký typ dat soubor obsahuje a jakým programem se otevře.", kod: `prazdniny.jpg   → obrázek
pisnicka.mp3    → zvuk
video.mp4       → video
referat.pdf     → dokument
poznamky.txt    → obyčejný text
hra.py          → program v Pythonu` },
      { ikona: "📂", nadpis: "Složka", text: "Krabice na soubory. Může obsahovat soubory i další složky – díky tomu máš v počítači pořádek.", prirovnani: "Jsou to <b>šuplíky ve skříni</b>." },
      { ikona: "🧭", nadpis: "Cesta k souboru", text: "Přesná adresa souboru. Každé lomítko znamená „uvnitř“.", kod: `C:\\Users\\Jana\\Dokumenty\\Skola\\referat.pdf
           soubor referat.pdf je ve složce Skola,
           ta je ve složce Dokumenty...` },
      { ikona: "🗜️", nadpis: "Formát a komprese", text: "Formát vybírej podle toho, co s daty uděláš: fotku ulož jako <b>.jpg</b>, obrázek s průhledným pozadím jako <b>.png</b>. Víc souborů můžeš zabalit do <b>.zip</b> – zabere méně místa a líp se posílá." }
    ],
    shrnuti: "Operační systém řídí celý počítač. Data jsou v souborech, soubory třídíme do složek a přípona prozradí, co v souboru je.",
    odkaz: { text: "Vyzkoušej si soubory a složky ve virtuálním počítači →", href: "pocitac.html" },
    kviz: [
      { otazka: "Co je operační systém?", moznosti: ["Hra na počítači", "Hlavní program, který řídí počítač a spouští ostatní programy", "Kabel do zásuvky", "Webová stránka"], spravne: 1, vysvetleni: "Operační systém (např. Windows nebo Android) řídí celý počítač – je jako ředitel školy." },
      { otazka: "Které z toho je operační systém?", moznosti: ["Word", "Android", "YouTube", "Minecraft"], spravne: 1, vysvetleni: "Android je operační systém mobilů. Word, YouTube i Minecraft jsou programy nebo služby, které běží „nad“ operačním systémem." },
      { otazka: "Co je v souboru vylet.mp3?", moznosti: ["Obrázek", "Zvuk nebo hudba", "Obyčejný text", "Program"], spravne: 1, vysvetleni: "Přípona .mp3 znamená zvuk. Obrázky mají třeba .jpg nebo .png." },
      { otazka: "K čemu jsou složky?", moznosti: ["K třídění souborů, aby byl v počítači pořádek", "Ke zrychlení internetu", "K nabíjení baterie", "Ke kreslení obrázků"], spravne: 0, vysvetleni: "Složky jsou jako šuplíky – pomáhají soubory roztřídit." },
      { otazka: "Co znamená cesta Dokumenty\\Skola\\referat.txt?", moznosti: ["Soubor Skola je uvnitř souboru referat.txt", "Soubor referat.txt je ve složce Skola a ta je ve složce Dokumenty", "Jsou to tři různé soubory", "Je to webová adresa"], spravne: 1, vysvetleni: "Cesta se čte zleva doprava a každé lomítko znamená „uvnitř“." },
      { otazka: "Proč se soubory balí do .zip?", moznosti: ["Aby byly barevnější", "Aby zabraly méně místa a líp se posílaly", "Aby se smazaly", "Aby nešly nikdy otevřít"], spravne: 1, vysvetleni: "Komprese (zip) zmenší velikost a víc souborů zabalí do jednoho." }
    ]
  },

  {
    id: "algoritmy",
    rocnik: 6,
    okruh: "algoritmy",
    ikona: "🧩",
    nazev: "Co je algoritmus",
    minuty: 10,
    rvp: ["I-9-2-01", "I-9-2-02"],
    uvod: "Počítač sám od sebe nic neumí. Udělá jen to, co mu přesně popíšeš. Takovému přesnému popisu postupu se říká algoritmus.",
    karty: [
      { ikona: "📝", nadpis: "Algoritmus", text: "Přesný postup krok za krokem, který vede k cíli. Algoritmy znáš i z běžného života.", prirovnani: "Je to <b>recept</b> nebo <b>návod na stavebnici</b>." },
      { ikona: "🎯", nadpis: "Musí být přesný", text: "Člověk si domyslí, co jsi myslel. Počítač ne. Každý krok musí být jasný a nic nesmí chybět.", kod: `Algoritmus „uvař čaj“:
1. Napusť vodu do konvice.
2. Zapni konvici.
3. Dej sáček čaje do hrnku.
4. Až voda vře, nalij ji do hrnku.
5. Počkej 3 minuty.
6. Vyndej sáček.` },
      { ikona: "✂️", nadpis: "Dekompozice", text: "Velký problém rozdělíš na menší části, které vyřešíš jednu po druhé. Třídní výlet = doprava + jídlo + program + peníze." },
      { ikona: "🧱", nadpis: "Tři stavební kameny", text: "<b>Posloupnost</b> – kroky jdou po sobě. <b>Opakování</b> – „udělej 10 dřepů“. <b>Větvení</b> – „když prší, vezmi deštník“. Z těchhle tří věcí se skládá každý program." },
      { ikona: "🐞", nadpis: "Chyba v algoritmu", text: "Když nějaký krok chybí nebo je ve špatném pořadí, výsledek je špatně. Programátoři chybě říkají <b>bug</b>. Najdeš ji tak, že postup projdeš krok po kroku „jako počítač“." }
    ],
    shrnuti: "Algoritmus je přesný postup. Skládá se z posloupnosti, opakování a větvení. Velké úlohy dělíme na menší a chyby hledáme procházením krok po kroku.",
    odkaz: { text: "Zkus si algoritmus v blokové hře →", href: "hra-bloky.html" },
    kviz: [
      { otazka: "Co je algoritmus?", moznosti: ["Druh počítače", "Přesný postup krok za krokem, který vede k cíli", "Počítačový virus", "Program na kreslení"], spravne: 1, vysvetleni: "Algoritmus je přesný postup – jako recept nebo návod." },
      { otazka: "Co je dekompozice?", moznosti: ["Rozdělení velkého problému na menší části", "Smazání programu", "Zrychlení počítače", "Druh šifry"], spravne: 0, vysvetleni: "Menší části se řeší snáz, a pak je spojíš dohromady." },
      { otazka: "„Když prší, vezmi si deštník.“ To je příklad:", moznosti: ["Opakování", "Větvení (podmínky)", "Dekompozice", "Chyby"], spravne: 1, vysvetleni: "Podle toho, jestli prší, se rozhodneš – postup se „větví“." },
      { otazka: "„Udělej 10 dřepů.“ To je příklad:", moznosti: ["Opakování", "Větvení", "Chyby", "Operačního systému"], spravne: 0, vysvetleni: "Stejná činnost se provede vícekrát – to je opakování (cyklus)." },
      { otazka: "Proč musí být algoritmus pro počítač tak přesný?", moznosti: ["Protože počítač je pomalý", "Protože si počítač nedomyslí, co jsi myslel", "Protože jinak se rozbije monitor", "Nemusí být přesný"], spravne: 1, vysvetleni: "Počítač dělá přesně to, co mu napíšeš – nic víc, nic míň." },
      { otazka: "Algoritmus: 1. Dej sáček do hrnku. 2. Nalij do hrnku vodu z kohoutku. 3. Počkej 3 minuty. Co je špatně?", moznosti: ["Nic, je to správně", "Chybí krok, kdy se voda ohřeje", "Sáček se dává až nakonec", "Má být 5 minut"], spravne: 1, vysvetleni: "Ze studené vody čaj nebude – chybí krok „uvař vodu“. To je typický bug." }
    ]
  },

  {
    id: "hesla",
    rocnik: 6,
    okruh: "technologie",
    ikona: "🔑",
    nazev: "Bezpečná hesla a ochrana účtu",
    minuty: 8,
    rvp: ["I-9-4-05"],
    uvod: "Heslo je klíč k tvému účtu – k e-mailu, hrám i sociálním sítím. Když ho někdo zjistí, může se za tebe vydávat. Pojďme si ukázat, jak se chránit.",
    karty: [
      { ikona: "💪", nadpis: "Silné heslo", text: "Je <b>dlouhé</b> (aspoň 12 znaků) a nedá se uhodnout. Nepoužívej své jméno, datum narození ani jméno mazlíčka. Nejlíp funguje <b>heslová věta</b>:", kod: `slabé:   petr2012
slabé:   123456
silné:   ZelenyDrakSnedl3Palacinky!` },
      { ikona: "🔁", nadpis: "Každý účet jiné heslo", text: "Když jedno heslo unikne, útočník ho zkusí i jinde. Jiné heslo pro každý účet = únik jednoho hesla neotevře ostatní." },
      { ikona: "🗝️", nadpis: "Správce hesel", text: "Aplikace, která si bezpečně pamatuje všechna hesla za tebe. Ty si pamatuješ jen jedno hlavní." },
      { ikona: "📱", nadpis: "Dvoufázové ověření (2FA)", text: "Kromě hesla musíš zadat ještě kód z mobilu. I když někdo heslo zjistí, bez tvého mobilu se nepřihlásí." },
      { ikona: "🤐", nadpis: "Heslo nikomu", text: "Ani kamarádovi. Žádná škola, banka ani hra po tobě heslo e-mailem nechce – když o něj někdo žádá, je to podvod. Řekni to rodičům." }
    ],
    shrnuti: "Dlouhé heslo, pro každý účet jiné, zapnuté dvoufázové ověření a heslo nikomu nesdělovat.",
    kviz: [
      { otazka: "Které heslo je nejbezpečnější?", moznosti: ["petr2012", "123456", "ModryKonikSkaceNaMesic7!", "heslo"], spravne: 2, vysvetleni: "Je dlouhé a nedá se uhodnout. Ostatní patří mezi nejčastější hesla na světě." },
      { otazka: "Proč nemít jedno heslo všude?", moznosti: ["Protože by se ho počítač naučil", "Když unikne, útočník se dostane i do ostatních účtů", "Protože hesla vyprší", "Je to v pořádku, klidně můžeš"], spravne: 1, vysvetleni: "Útočníci zkoušejí uniklá hesla i na jiných stránkách." },
      { otazka: "Co je dvoufázové ověření (2FA)?", moznosti: ["Dvě stejná hesla", "Kromě hesla ještě další ověření, třeba kód z mobilu", "Přihlášení dvakrát za den", "Druh antiviru"], spravne: 1, vysvetleni: "Druhý krok (mobil) chrání účet, i když někdo heslo zjistí." },
      { otazka: "Kamarád chce tvoje heslo do hry, že ti pomůže vylepšit postavu. Co uděláš?", moznosti: ["Dám mu ho, je to kamarád", "Heslo mu nedám", "Pošlu mu ho přes chat", "Napíšu ho na papírek do lavice"], spravne: 1, vysvetleni: "Heslo je jen tvoje. Kamarádství se může změnit a účet je pak v cizích rukou." },
      { otazka: "Přijde e-mail: „Pošlete nám heslo, jinak do 24 hodin zrušíme váš účet!“", moznosti: ["Rychle heslo pošlu", "Je to podvod – nereaguju a ukážu ho dospělému", "Pošlu jen polovinu hesla", "Odpovím, ať mi napíšou jejich heslo"], spravne: 1, vysvetleni: "Spěch a výhrůžky jsou typické znaky podvodu. Žádná firma heslo e-mailem nechce." },
      { otazka: "Co dělá správce hesel?", moznosti: ["Hádá cizí hesla", "Bezpečně si pamatuje tvoje hesla", "Mění heslo každý den", "Posílá hesla kamarádům"], spravne: 1, vysvetleni: "Díky správci hesel můžeš mít všude jiné silné heslo a nemusíš si je pamatovat." }
    ]
  },

  // ======================= 7. ROČNÍK =======================
  {
    id: "kodovani",
    rocnik: 7,
    okruh: "data",
    ikona: "🔢",
    nazev: "Bity a bajty: jak počítač ukládá data",
    minuty: 12,
    rvp: ["I-9-1-02"],
    uvod: "Fotky, písničky, zprávy – pro počítač je to všechno jen spousta nul a jedniček. Jak je možné, že z nul a jedniček vznikne obrázek?",
    karty: [
      { ikona: "💡", nadpis: "Bit", text: "Nejmenší kousek informace. Může být jen <b>0</b> nebo <b>1</b> – vypnuto, nebo zapnuto.", prirovnani: "Je to <b>vypínač</b> světla." },
      { ikona: "🔢", nadpis: "Dvojková soustava", text: "My počítáme s deseti číslicemi (0–9), počítač jen se dvěma (0 a 1). I tak zapíše jakékoli číslo:", kod: `desítkově   dvojkově
    0          0
    1          1
    2         10
    3         11
    4        100
    5        101` },
      { ikona: "📦", nadpis: "Bajt a větší jednotky", text: "<b>8 bitů = 1 bajt</b>. Jeden bajt má 256 možných hodnot (0–255).", kod: `1 kB (kilobajt) ≈ tisíc bajtů
1 MB (megabajt) ≈ milion bajtů   – jedna fotka
1 GB (gigabajt) ≈ miliarda bajtů – film
1 TB (terabajt) ≈ tisíc GB       – celý disk` },
      { ikona: "🔤", nadpis: "Písmena", text: "Každý znak má své číslo – <b>kód</b>. Například velké A má kód 65. Celosvětový seznam znaků se jmenuje <b>Unicode</b> a má svůj kód i každé emoji 😀." },
      { ikona: "🎨", nadpis: "Barvy a obrázky", text: "Obrázek je mřížka bodů – <b>pixelů</b>. Barvu každého pixelu poskládá obrazovka z červené, zelené a modré (<b>RGB</b>), každá má hodnotu 0–255.", kod: `červená = (255,   0,   0)
zelená  = (  0, 255,   0)
bílá    = (255, 255, 255)
černá   = (  0,   0,   0)` },
      { ikona: "🔊", nadpis: "Zvuk", text: "Zvuková vlna se mnohokrát za sekundu změří (u hudby asi 44 tisíckrát) a každé měření se uloží jako číslo." }
    ],
    shrnuti: "Všechno v počítači jsou čísla zapsaná nulami a jedničkami. 8 bitů je bajt. Písmena mají kódy, barvy se míchají z RGB a obrázek je mřížka pixelů.",
    kviz: [
      { otazka: "Kolik různých hodnot může mít jeden bit?", moznosti: ["1", "2", "8", "10"], spravne: 1, vysvetleni: "Bit je buď 0, nebo 1 – tedy dvě hodnoty." },
      { otazka: "Kolik bitů má jeden bajt?", moznosti: ["2", "4", "8", "1000"], spravne: 2, vysvetleni: "1 bajt = 8 bitů." },
      { otazka: "Jak se zapíše číslo 2 ve dvojkové soustavě?", moznosti: ["2", "10", "11", "01"], spravne: 1, vysvetleni: "0, 1, a pak už číslice dojdou – proto 2 = 10 (jako když po 9 přijde 10)." },
      { otazka: "Která jednotka je největší?", moznosti: ["1 kB", "1 MB", "1 GB", "1 B"], spravne: 2, vysvetleni: "B < kB < MB < GB < TB. Gigabajt je asi miliarda bajtů." },
      { otazka: "Jakou barvu má v RGB hodnota (255, 0, 0)?", moznosti: ["Červenou", "Zelenou", "Modrou", "Černou"], spravne: 0, vysvetleni: "První číslo je červená složka – je naplno, ostatní jsou nula." },
      { otazka: "Jak počítač ukládá písmena?", moznosti: ["Jako malé obrázky", "Každé písmeno má své číslo (kód)", "Nijak, písmena neumí", "Jako zvuk"], spravne: 1, vysvetleni: "Třeba A má kód 65. Tabulka kódů všech znaků se jmenuje Unicode." }
    ]
  },

  {
    id: "sifry",
    rocnik: 7,
    okruh: "data",
    ikona: "🕵️",
    nazev: "Šifry a tajné zprávy",
    minuty: 10,
    rvp: ["I-9-1-02"],
    uvod: "Lidé si posílají tajné zprávy už tisíce let. Dnes šifrování chrání tvoje zprávy, hesla i platby na internetu.",
    karty: [
      { ikona: "🔐", nadpis: "Šifrování", text: "Zprávu upravíš tak, aby ji přečetl jen ten, kdo zná <b>klíč</b>. Původní zpráva = otevřený text, zašifrovaná = šifrový text." },
      { ikona: "🔄", nadpis: "Caesarova šifra", text: "Každé písmeno posuneš v abecedě o stejný počet míst. Klíčem je velikost posunu.", kod: `posun o 3:  A→D  B→E  C→F ...  X→A  Y→B  Z→C

AHOJ  →  DKRM` },
      { ikona: "🔨", nadpis: "Proč je slabá", text: "Posunů je jen 25, takže útočník vyzkouší všechny – tomu se říká <b>útok hrubou silou</b>. Navíc nejčastější písmeno v šifře bude nejspíš nějaké často používané písmeno (v češtině třeba O nebo E)." },
      { ikona: "📻", nadpis: "Kód není šifra", text: "<b>Kód</b> je domluvený způsob zápisu, který zná každý – Morseovka, Unicode, čárový kód. <b>Šifra</b> je tajná – bez klíče ji nepřečteš." },
      { ikona: "🔒", nadpis: "Šifrování dnes", text: "Počítače používají matematické šifry s obrovskými klíči, které by se hrubou silou lámaly miliony let. Zámeček a <b>https://</b> v adrese stránky znamenají, že spojení je šifrované." }
    ],
    shrnuti: "Šifra skryje zprávu před každým, kdo nezná klíč. Jednoduché šifry jdou snadno prolomit, dnešní šifrování na internetu je mnohem silnější.",
    kviz: [
      { otazka: "Co je šifrování?", moznosti: ["Zmenšení souboru", "Úprava zprávy, aby ji přečetl jen ten, kdo zná klíč", "Překlad do angličtiny", "Smazání zprávy"], spravne: 1, vysvetleni: "Bez klíče je zašifrovaná zpráva nečitelná." },
      { otazka: "Zašifruj slovo PES Caesarovou šifrou s posunem o 1.", moznosti: ["QFT", "ODR", "PES", "RGU"], spravne: 0, vysvetleni: "P→Q, E→F, S→T." },
      { otazka: "Rozšifruj DKRM (šifra s posunem o 3).", moznosti: ["AHOJ", "DOMA", "HRAD", "KRAM"], spravne: 0, vysvetleni: "Posuneš o 3 zpět: D→A, K→H, R→O, M→J." },
      { otazka: "Proč je Caesarova šifra slabá?", moznosti: ["Je moc dlouhá", "Má jen 25 možných klíčů, takže se dají vyzkoušet všechny", "Nejde rozšifrovat", "Funguje jen v angličtině"], spravne: 1, vysvetleni: "Vyzkoušet 25 posunů zvládneš i ručně – počítač za zlomek sekundy." },
      { otazka: "Morseovka je:", moznosti: ["Tajná šifra", "Kód, který zná každý – není tajný", "Druh viru", "Operační systém"], spravne: 1, vysvetleni: "Kód je veřejný způsob zápisu. Šifra potřebuje tajný klíč." },
      { otazka: "Co znamená zámeček a https:// v adrese stránky?", moznosti: ["Stránka je placená", "Spojení se stránkou je šifrované", "Stránka je zamčená a nejde otevřít", "Stránka je pro dospělé"], spravne: 1, vysvetleni: "Data mezi tebou a stránkou jsou šifrovaná. Pozor ale: i podvodná stránka může mít zámeček!" }
    ]
  },

  {
    id: "cykly",
    rocnik: 7,
    okruh: "algoritmy",
    ikona: "🔁",
    nazev: "Programování: opakování (cykly)",
    minuty: 12,
    rvp: ["I-9-2-05", "I-9-2-06"],
    uvod: "Programátoři jsou líní – v dobrém slova smyslu. Když se má něco opakovat, nenapíšou to stokrát. Použijí cyklus.",
    karty: [
      { ikona: "🔁", nadpis: "Cyklus", text: "Místo abys stejný příkaz napsal 10×, napíšeš „opakuj 10×“. Program je kratší, přehlednější a má méně chyb. Znáš to z blokové hry – blok <b>opakuj</b>." },
      { ikona: "🐍", nadpis: "Cyklus for v Pythonu", text: "Opakuje příkazy daný počet krát. Do cyklu patří řádky, které jsou <b>odsazené</b> (mají mezery na začátku).", kod: `for i in range(3):
    print("Ahoj!")

# vypíše:
# Ahoj!
# Ahoj!
# Ahoj!` },
      { ikona: "🔢", nadpis: "Počítadlo v cyklu", text: "Proměnná <b>i</b> se při každém opakování zvětší. Pozor: range(1, 6) končí <b>před</b> číslem 6.", kod: `for i in range(1, 6):
    print(i)

# vypíše 1 2 3 4 5` },
      { ikona: "⏳", nadpis: "Cyklus while", text: "Opakuje, <b>dokud platí podmínka</b>. Hodí se, když dopředu nevíš, kolikrát se má opakovat.", kod: `odpocet = 3
while odpocet > 0:
    print(odpocet)
    odpocet = odpocet - 1
print("Start!")` },
      { ikona: "♾️", nadpis: "Pozor na nekonečný cyklus", text: "Když podmínka nikdy nepřestane platit, program se nezastaví. Kdybys v příkladu výše zapomněl řádek <b>odpocet = odpocet - 1</b>, odpočet by běžel navždy." }
    ],
    shrnuti: "Cyklus opakuje příkazy. for opakuje daný počet krát, while dokud platí podmínka. V Pythonu do cyklu patří odsazené řádky.",
    odkaz: { text: "Vyzkoušej cykly ve virtuálním počítači (soubor Dokumenty/cykly.py) →", href: "pocitac.html" },
    kviz: [
      { otazka: "K čemu je cyklus?", moznosti: ["K opakování příkazů bez opisování", "K mazání souborů", "K připojení k internetu", "K šifrování"], spravne: 0, vysvetleni: "Cyklus opakuje stejné příkazy, takže je nemusíš psát znovu." },
      { otazka: "Kolikrát se vypíše Ahoj?  for i in range(4): print(\"Ahoj\")", moznosti: ["3×", "4×", "5×", "Ani jednou"], spravne: 1, vysvetleni: "range(4) dá čísla 0, 1, 2, 3 – to jsou 4 opakování." },
      { otazka: "Co vypíše  for i in range(1, 4): print(i) ?", moznosti: ["1 2 3 4", "0 1 2 3", "1 2 3", "4"], spravne: 2, vysvetleni: "range(1, 4) začíná na 1 a končí PŘED 4." },
      { otazka: "Co je nekonečný cyklus?", moznosti: ["Velmi rychlý cyklus", "Cyklus, který se nikdy nezastaví", "Cyklus s jedním opakováním", "Kruhový graf"], spravne: 1, vysvetleni: "Podmínka nikdy nepřestane platit, a tak program běží pořád dál." },
      { otazka: "Jak Python pozná, které řádky patří do cyklu?", moznosti: ["Podle barvy", "Podle odsazení (mezer na začátku řádku)", "Podle délky řádku", "Nepozná"], spravne: 1, vysvetleni: "Odsazené řádky pod for nebo while patří do cyklu." },
      { otazka: "Robot má udělat 5 kroků dopředu a pak se otočit. Nejlepší program je:", moznosti: ["5× napsat „krok“ a pak „otoč se“", "opakuj 5× [krok], pak „otoč se“", "opakuj 5× [krok, otoč se]", "otoč se, pak opakuj 5× [krok]"], spravne: 1, vysvetleni: "Cyklus pro kroky, otočení až po něm. Program „opakuj 5× [krok, otoč se]“ by se otáčel po každém kroku." }
    ]
  },

  {
    id: "site",
    rocnik: 7,
    okruh: "technologie",
    ikona: "🌐",
    nazev: "Počítačové sítě a internet",
    minuty: 12,
    rvp: ["I-9-4-03"],
    uvod: "Když posíláš zprávu kamarádovi, data proletí desítkami počítačů po celém světě – za zlomek sekundy. Jak to funguje?",
    karty: [
      { ikona: "🕸️", nadpis: "Počítačová síť", text: "Propojená zařízení, která si posílají data. Malá síť je třeba doma nebo ve škole. <b>Internet</b> je obří síť, která propojuje sítě celého světa." },
      { ikona: "📶", nadpis: "Jak se připojit", text: "<b>Kabelem</b> – nejstabilnější a nejrychlejší. <b>Wi-Fi</b> – bez kabelu, ale jen v dosahu routeru. <b>Mobilní data</b> (4G, 5G) – skoro všude, kde je signál." },
      { ikona: "📡", nadpis: "Router a switch", text: "<b>Router</b> propojí domácí síť s internetem a rozdělí připojení mezi zařízení. <b>Switch</b> propojí kabelem víc zařízení v jedné síti." },
      { ikona: "🏠", nadpis: "IP adresa", text: "Každé zařízení v síti má svou adresu, aby data věděla, kam doletět.", kod: `192.168.1.15`, prirovnani: "Je to jako <b>adresa domu</b> na obálce." },
      { ikona: "🖥️", nadpis: "Klient a server", text: "Tvůj prohlížeč (<b>klient</b>) požádá o stránku a <b>server</b> – počítač, který poskytuje služby – ji pošle zpátky." },
      { ikona: "🔗", nadpis: "Web není celý internet", text: "Web (stránky) je jen jedna ze služeb internetu. Další jsou e-mail, online hry nebo videohovory. Adresa stránky se jmenuje <b>URL</b>.", kod: `https://aiden-web-teal.vercel.app/menu.html` },
      { ikona: "☁️", nadpis: "Cloud", text: "Tvoje data uložená na serverech na internetu (třeba Google Disk nebo OneDrive). Dostaneš se k nim odkudkoli, ale leží na cizím počítači." }
    ],
    shrnuti: "Síť propojuje zařízení, internet propojuje sítě. Každé zařízení má IP adresu, klient si říká o data a server je posílá.",
    kviz: [
      { otazka: "Co je internet?", moznosti: ["Jedna velká webová stránka", "Celosvětová síť, která propojuje menší sítě", "Program v počítači", "Kabel od routeru"], spravne: 1, vysvetleni: "Internet je „síť sítí“ – propojuje sítě po celém světě." },
      { otazka: "Co doma dělá router?", moznosti: ["Tiskne dokumenty", "Propojí domácí zařízení a připojí je k internetu", "Ukládá fotky", "Nabíjí mobil"], spravne: 1, vysvetleni: "Router rozděluje připojení k internetu mezi všechna zařízení v domácnosti." },
      { otazka: "Co je IP adresa?", moznosti: ["E-mail", "Heslo k Wi-Fi", "Adresa zařízení v síti", "Název webu"], spravne: 2, vysvetleni: "IP adresa určuje, kam mají data doletět – jako adresa domu." },
      { otazka: "Když otevřeš webovou stránku, tvůj prohlížeč je:", moznosti: ["Server", "Klient", "Router", "Switch"], spravne: 1, vysvetleni: "Klient o stránku žádá, server ji posílá." },
      { otazka: "Které připojení je obvykle nejstabilnější?", moznosti: ["Kabel", "Wi-Fi přes dvě zdi", "Mobilní data ve vlaku", "Bluetooth"], spravne: 0, vysvetleni: "Kabel neruší zdi ani jiná zařízení." },
      { otazka: "Co je cloud?", moznosti: ["Mrak nad serverovnou", "Ukládání dat na serverech na internetu", "Druh kabelu", "Antivirus"], spravne: 1, vysvetleni: "Data v cloudu jsou na serverech firmy, ty k nim přistupuješ přes internet." }
    ]
  },

  // ======================= 8. ROČNÍK =======================
  {
    id: "grafy",
    rocnik: 8,
    okruh: "data",
    ikona: "🗺️",
    nazev: "Modelování: grafy a schémata",
    minuty: 12,
    rvp: ["I-9-1-03", "I-9-1-04"],
    uvod: "Mapa metra nevypadá jako město – nejsou na ní domy ani stromy. Přesto podle ní najdeš cestu. Je to model: zjednodušený obraz skutečnosti.",
    karty: [
      { ikona: "🧱", nadpis: "Model", text: "Zjednodušený obraz skutečnosti, ve kterém zůstalo jen to, co potřebuješ k řešení problému." },
      { ikona: "⚪", nadpis: "Graf", text: "V informatice je graf soustava <b>uzlů</b> (bodů) a <b>hran</b> (čar mezi nimi). Uzly můžou být města, hrany silnice. Nepleť si ho se sloupcovým grafem z matematiky." },
      { ikona: "🔢", nadpis: "Ohodnocený graf", text: "Hrany mají číslo – vzdálenost, čas nebo cenu. Díky tomu hledáme nejkratší cestu.", kod: `Domov  —— 5 min ——  Škola
Domov  —— 3 min ——  Obchod
Obchod —— 4 min ——  Škola

Domov → Škola:  přímo 5 min,  přes obchod 7 min` },
      { ikona: "➡️", nadpis: "Orientovaný graf", text: "Hrany mají <b>směr</b>. Třeba jednosměrky, nebo kdo koho sleduje na sociální síti – ty můžeš sledovat někoho, kdo nesleduje tebe." },
      { ikona: "🔷", nadpis: "Vývojový diagram", text: "Schéma algoritmu. <b>Ovál</b> = začátek a konec, <b>obdélník</b> = krok, <b>kosočtverec</b> = otázka s odpověďmi ano/ne." },
      { ikona: "🌳", nadpis: "Myšlenková mapa", text: "Hlavní téma uprostřed, kolem něj větve s podtématy. Pomáhá uspořádat myšlenky." },
      { ikona: "✅", nadpis: "Kontrola modelu", text: "Má model všechna potřebná data? Když na mapě chybí nový most, najdeš delší cestu, než je ve skutečnosti nejkratší. Chybu v modelu je potřeba najít a opravit." }
    ],
    shrnuti: "Model zjednoduší skutečnost. Graf je z uzlů a hran, hrany můžou mít hodnotu nebo směr. Model je dobrý jen tehdy, když obsahuje všechna potřebná data.",
    kviz: [
      { otazka: "Co je model?", moznosti: ["Přesná kopie skutečnosti", "Zjednodušený obraz skutečnosti s tím, co je důležité", "Druh počítače", "Fotka"], spravne: 1, vysvetleni: "Model vynechá nepodstatné věci – jako mapa metra." },
      { otazka: "Z čeho se skládá graf v informatice?", moznosti: ["Ze sloupců a os", "Z uzlů a hran", "Z řádků a buněk", "Z bitů a bajtů"], spravne: 1, vysvetleni: "Uzly jsou body, hrany čáry, které je spojují." },
      { otazka: "Domov–Škola 5 min, Domov–Obchod 3 min, Obchod–Škola 4 min. Nejrychlejší cesta z domova do školy trvá:", moznosti: ["3 minuty", "4 minuty", "5 minut", "7 minut"], spravne: 2, vysvetleni: "Přímo je to 5 minut, přes obchod 3 + 4 = 7 minut." },
      { otazka: "Hrany v orientovaném grafu mají:", moznosti: ["Barvu", "Směr", "Jméno", "Tloušťku"], spravne: 1, vysvetleni: "Šipka ukazuje, kterým směrem hrana vede." },
      { otazka: "Co znamená kosočtverec ve vývojovém diagramu?", moznosti: ["Začátek programu", "Otázku nebo rozhodnutí (ano/ne)", "Konec programu", "Výpis na obrazovku"], spravne: 1, vysvetleni: "Z kosočtverce vedou dvě cesty – podle odpovědi ano, nebo ne." },
      { otazka: "Na mapě chybí nový most. Co se může stát?", moznosti: ["Nic", "Najdeme delší cestu, než je skutečná nejkratší", "Mapa se smaže", "Most zmizí i ve skutečnosti"], spravne: 1, vysvetleni: "Model neobsahuje všechna data, a proto dává špatný výsledek." }
    ]
  },

  {
    id: "podminky",
    rocnik: 8,
    okruh: "algoritmy",
    ikona: "🔀",
    nazev: "Programování: podmínky a proměnné",
    minuty: 15,
    rvp: ["I-9-2-05", "I-9-2-06"],
    uvod: "Hry se chovají podle toho, co děláš. Když sebereš minci, přičtou se body. Když spadneš, přijdeš o život. To zařídí proměnné a podmínky.",
    karty: [
      { ikona: "📦", nadpis: "Proměnná", text: "Pojmenovaná krabička, do které uložíš hodnotu. Hodnotu můžeš kdykoli změnit.", kod: `jmeno = "Eva"
body = 0
body = body + 10
print(jmeno, body)     # vypíše: Eva 10` },
      { ikona: "❓", nadpis: "Podmínka if / else", text: "<b>if</b> = když platí, udělej tohle. <b>else</b> = jinak udělej tohle.", kod: `teplota = 25
if teplota > 20:
    print("Je teplo, vezmi kraťasy.")
else:
    print("Vezmi si bundu.")` },
      { ikona: "⚖️", nadpis: "Porovnávání", text: "<b>==</b> rovná se, <b>!=</b> nerovná se, <b>&gt;</b> větší, <b>&lt;</b> menší, <b>&gt;=</b> větší nebo rovno. Pozor: <b>=</b> ukládá, <b>==</b> porovnává!" },
      { ikona: "🔀", nadpis: "Víc možností: elif", text: "Když je možností víc, použiješ <b>elif</b> (zkratka „else if“).", kod: `body = 72
if body >= 90:
    print("Výborně!")
elif body >= 50:
    print("Dobře.")
else:
    print("Ještě potrénuj.")` },
      { ikona: "⌨️", nadpis: "Vstup od uživatele", text: "<b>input()</b> se zeptá uživatele a vrátí text. Když potřebuješ číslo, převedeš ho pomocí <b>int()</b>.", kod: `vek = int(input("Kolik ti je let? "))
print("Za rok ti bude", vek + 1)` },
      { ikona: "🐞", nadpis: "Testování", text: "Program vyzkoušej s různými vstupy – hlavně s <b>hraničními</b>. Co udělá kód s teplotou výše, když bude přesně 20? (Vypíše „Vezmi si bundu“, protože 20 není větší než 20.)" }
    ],
    shrnuti: "Proměnná uchovává hodnotu, podmínka rozhoduje. = ukládá, == porovnává. Programy testuj s různými vstupy včetně hraničních.",
    odkaz: { text: "Vyzkoušej podmínky ve virtuálním počítači (soubor Dokumenty/podminky.py) →", href: "pocitac.html" },
    kviz: [
      { otazka: "Co je proměnná?", moznosti: ["Chyba v programu", "Pojmenované místo, kam se uloží hodnota", "Druh cyklu", "Soubor na disku"], spravne: 1, vysvetleni: "Proměnná je krabička se jménem, hodnotu v ní můžeš měnit." },
      { otazka: "Co vypíše:  body = 5,  body = body + 3,  print(body)", moznosti: ["5", "3", "8", "body"], spravne: 2, vysvetleni: "K původním 5 se přičte 3 a výsledek 8 se uloží zpátky do proměnné body." },
      { otazka: "Jaký je rozdíl mezi = a ==?", moznosti: ["Žádný", "= ukládá hodnotu, == porovnává", "== ukládá, = porovnává", "== je rychlejší"], spravne: 1, vysvetleni: "body = 5 uloží pětku. body == 5 se ptá: rovná se body pěti?" },
      { otazka: "teplota = 20. Co vypíše:  if teplota > 20: print(\"teplo\")  else: print(\"zima\")", moznosti: ["teplo", "zima", "nic", "chybu"], spravne: 1, vysvetleni: "20 není větší než 20, takže se provede větev else. Na hraniční hodnoty si dávej pozor!" },
      { otazka: "K čemu slouží else?", moznosti: ["Ukončí program", "Určí, co se stane, když podmínka neplatí", "Opakuje příkazy", "Uloží soubor"], spravne: 1, vysvetleni: "else je větev „jinak“." },
      { otazka: "Proč u input() často používáme int()?", moznosti: ["Aby byl program rychlejší", "input() vrací text a int() ho převede na číslo", "Aby se nevypsala chyba nikdy", "int() smaže mezery"], spravne: 1, vysvetleni: "S textem „5“ se nedá počítat, s číslem 5 ano." }
    ]
  },

  {
    id: "tabulky",
    rocnik: 8,
    okruh: "systemy",
    ikona: "📊",
    nazev: "Tabulky: řazení, filtry a vzorce",
    minuty: 12,
    rvp: ["I-9-3-02", "I-9-3-03", "I-9-1-01"],
    uvod: "Seznam celé školy, výsledky závodu, rozpočet třídního výletu – na to všechno se hodí tabulkový procesor jako Excel nebo Google Tabulky.",
    karty: [
      { ikona: "📋", nadpis: "Řádky a sloupce", text: "Každý <b>řádek</b> je jeden záznam (třeba jeden žák), každý <b>sloupec</b> jedna vlastnost (jméno, třída, body). Buňka má adresu: sloupec + řádek, například <b>B3</b>." },
      { ikona: "🔤", nadpis: "Typy dat", text: "Text, číslo, datum… Do jednoho sloupce dávej vždy jen jeden typ. Když se do čísel připlete text („asi 12“), nebude fungovat řazení ani výpočty." },
      { ikona: "↕️", nadpis: "Řazení", text: "Seřadí řádky podle vybraného sloupce – vzestupně (od nejmenšího, A→Z), nebo sestupně. Hned vidíš, kdo má nejvíc bodů." },
      { ikona: "🔍", nadpis: "Filtrování", text: "Zobrazí jen řádky, které splňují podmínku (třeba jen třída 8.A). Ostatní se jen schovají, nesmažou." },
      { ikona: "➗", nadpis: "Vzorce", text: "Začínají znakem <b>=</b> a počítají samy. Když změníš data, výsledek se přepočítá.", kod: `=SUMA(B2:B10)      součet          (anglicky SUM)
=PRŮMĚR(B2:B10)    průměr          (AVERAGE)
=MAX(B2:B10)       největší číslo
=B2*2              dvojnásobek buňky B2` },
      { ikona: "📈", nadpis: "Pozor na zavádějící grafy", text: "Když osa grafu nezačíná od nuly, malý rozdíl vypadá obrovsky. A z malého množství dat nedělej velké závěry – tři odpovědi nejsou „všichni žáci“." }
    ],
    shrnuti: "Řádek je záznam, sloupec vlastnost. Řazení a filtry pomáhají najít odpověď, vzorce počítají samy. U grafů se dívej, odkud začíná osa.",
    kviz: [
      { otazka: "V tabulce žáků představuje jeden řádek:", moznosti: ["Jednu vlastnost všech žáků", "Jeden záznam – jednoho žáka", "Celou třídu", "Vzorec"], spravne: 1, vysvetleni: "Řádek = záznam, sloupec = vlastnost." },
      { otazka: "Co udělá filtr?", moznosti: ["Smaže řádky, které nechceš", "Zobrazí jen řádky, které splňují podmínku", "Seřadí tabulku", "Spočítá průměr"], spravne: 1, vysvetleni: "Ostatní řádky jsou jen skryté – po vypnutí filtru se vrátí." },
      { otazka: "Čím začíná vzorec v tabulkovém procesoru?", moznosti: ["#", "=", "+", "@"], spravne: 1, vysvetleni: "Rovnítko říká: tohle není text, tohle spočítej." },
      { otazka: "Co spočítá =PRŮMĚR(B2:B5), když jsou v buňkách 2, 4, 6 a 8?", moznosti: ["20", "5", "8", "4"], spravne: 1, vysvetleni: "(2 + 4 + 6 + 8) / 4 = 20 / 4 = 5." },
      { otazka: "Proč dávat do sloupce jen jeden typ dat?", moznosti: ["Aby byla tabulka hezčí", "Aby fungovalo řazení a výpočty", "Je to jedno", "Aby se tabulka nedala tisknout"], spravne: 1, vysvetleni: "Text mezi čísly rozbije řazení i vzorce." },
      { otazka: "Sloupcový graf má osu Y od 90 do 100 místo od 0. Co hrozí?", moznosti: ["Nic", "Rozdíly vypadají mnohem větší, než ve skutečnosti jsou", "Graf bude prázdný", "Čísla se změní"], spravne: 1, vysvetleni: "Rozdíl 92 a 96 pak vypadá jako dvojnásobek. Je to častý trik zavádějících grafů." }
    ]
  },

  // ======================= 9. ROČNÍK =======================
  {
    id: "informacni-systemy",
    rocnik: 9,
    okruh: "systemy",
    ikona: "🏫",
    nazev: "Informační systémy kolem nás",
    minuty: 10,
    rvp: ["I-9-3-01", "I-9-3-04"],
    uvod: "Známky v mobilu, výpůjčky v knihovně, jízdní řády – za tím vším je informační systém. Používáš je každý den, i když o tom nevíš.",
    karty: [
      { ikona: "🗄️", nadpis: "Informační systém", text: "Systém, který <b>sbírá, ukládá, zpracovává a poskytuje</b> informace. Příklady: školní systém se známkami, knihovna, e-shop, rezervace u lékaře." },
      { ikona: "🧱", nadpis: "Z čeho se skládá", text: "<b>Lidé</b> (uživatelé), <b>data</b>, <b>software</b>, <b>hardware</b> (servery) a <b>pravidla</b>, kdo co smí dělat." },
      { ikona: "👥", nadpis: "Uživatelé a práva", text: "Každý má jinou <b>roli</b>. Žák vidí své známky, učitel známky zapisuje, správce systém nastavuje. Díky přístupovým právům každý vidí a mění jen to, co má." },
      { ikona: "🔗", nadpis: "Data a vztahy", text: "Data jsou v propojených tabulkách (databázi): tabulka žáků, tabulka tříd, tabulka známek. Známka patří k žákovi, žák patří do třídy." },
      { ikona: "🛡️", nadpis: "Ochrana dat", text: "IS často obsahuje <b>osobní údaje</b> – jméno, adresu, fotku. Musí být chráněné (zákon GDPR), zálohované a přístupné jen oprávněným lidem." },
      { ikona: "⚠️", nadpis: "Rizika", text: "Chyba v datech (špatně zapsaná známka), únik dat k cizím lidem, výpadek systému. Proto se systémy testují a pravidla se kontrolují." }
    ],
    shrnuti: "Informační systém pracuje s daty pro lidi. Má uživatele s různými právy, data v propojených tabulkách a musí chránit osobní údaje.",
    kviz: [
      { otazka: "Co je informační systém?", moznosti: ["Jakýkoli počítač", "Systém, který sbírá, ukládá, zpracovává a poskytuje informace", "Webový prohlížeč", "Síťový kabel"], spravne: 1, vysvetleni: "IS pracuje s daty pro své uživatele – třeba školní systém se známkami." },
      { otazka: "Co je příklad informačního systému?", moznosti: ["Kalkulačka", "Systém knihovny s výpůjčkami", "Klávesnice", "Obrázek .jpg"], spravne: 1, vysvetleni: "Knihovní systém eviduje knihy, čtenáře i výpůjčky." },
      { otazka: "Proč mají uživatelé IS různá práva?", moznosti: ["Aby byl systém pomalejší", "Aby každý viděl a měnil jen to, co má", "Kvůli barvám", "Nemají, všichni mohou vše"], spravne: 1, vysvetleni: "Žák nesmí měnit známky, učitel ano – to zajišťují přístupová práva." },
      { otazka: "Kdo ve školním systému obvykle zapisuje známky?", moznosti: ["Žák", "Učitel", "Kdokoli z internetu", "Rodiče"], spravne: 1, vysvetleni: "Učitel má právo známky zapisovat, žák a rodiče je jen vidí." },
      { otazka: "Co je osobní údaj?", moznosti: ["Oblíbená barva auta", "Informace, podle které se dá zjistit, o koho jde – jméno, adresa, fotka", "Počet tříd ve škole", "Název předmětu"], spravne: 1, vysvetleni: "Osobní údaje chrání zákon (GDPR)." },
      { otazka: "Co je riziko informačního systému?", moznosti: ["Že bude moc přehledný", "Únik osobních údajů k cizím lidem", "Že má uživatele", "Že ukládá data"], spravne: 1, vysvetleni: "Proto se data šifrují, zálohují a přístup se hlídá." }
    ]
  },

  {
    id: "bezpecnost",
    rocnik: 9,
    okruh: "technologie",
    ikona: "🛡️",
    nazev: "Kybernetická bezpečnost: útoky a obrana",
    minuty: 12,
    rvp: ["I-9-4-04", "I-9-4-05"],
    uvod: "Útočníci na internetu nechtějí jen „hacknout“ počítač. Chtějí tvoje hesla, data nebo peníze. Většina útoků přitom nezačíná technikou, ale podvodem na člověka.",
    karty: [
      { ikona: "🎣", nadpis: "Phishing", text: "Podvodná zpráva, která se vydává za banku, školu, doručovací službu nebo hru a chce heslo, údaje nebo kliknutí na odkaz. Poznáš ji podle <b>spěchu, výhrůžek, chyb</b> a <b>divné adresy</b> odesílatele nebo odkazu." },
      { ikona: "🦠", nadpis: "Malware", text: "Škodlivý program. <b>Vir</b> se šíří a škodí, <b>ransomware</b> zašifruje tvoje soubory a chce výkupné. Aplikace stahuj jen z oficiálních obchodů a nespouštěj podezřelé přílohy." },
      { ikona: "🔄", nadpis: "Aktualizace", text: "Opravují bezpečnostní díry, které útočníci znají. Neodkládej je." },
      { ikona: "🧱", nadpis: "Antivir a firewall", text: "<b>Antivir</b> hledá škodlivé programy. <b>Firewall</b> hlídá, co jde ze sítě do počítače a ven, a nepovolené spojení zastaví." },
      { ikona: "💾", nadpis: "Zálohování", text: "Kopie důležitých dat na jiném místě. Pravidlo <b>3-2-1</b>: 3 kopie, na 2 různých druzích úložiště, 1 mimo domov (třeba v cloudu). Proti ransomwaru je to nejlepší ochrana." },
      { ikona: "🧰", nadpis: "Když počítač zlobí", text: "Program nereaguje → zavři ho přes Správce úloh (Ctrl + Shift + Esc). Nejde internet → zkontroluj Wi-Fi nebo kabel a restartuj router. Podezřelé chování → odpoj se od sítě a řekni dospělému." }
    ],
    shrnuti: "Nejčastější útok je podvod (phishing). Chrání tě aktualizace, antivir, firewall, silná hesla s 2FA a hlavně zálohy.",
    kviz: [
      { otazka: "Co je phishing?", moznosti: ["Druh rybaření v aplikaci", "Podvodná zpráva, která láká heslo nebo kliknutí", "Zálohování dat", "Rychlé připojení"], spravne: 1, vysvetleni: "Útočník „loví“ údaje – vydává se za někoho, komu věříš." },
      { otazka: "Co je typický znak podvodného e-mailu?", moznosti: ["Je od kamaráda, kterého znáš, a nic nechce", "Nutí tě spěchat a vyhrožuje zrušením účtu", "Nemá žádný odkaz", "Je krátký"], spravne: 1, vysvetleni: "Spěch a strach mají zabránit tomu, abys přemýšlel." },
      { otazka: "Co dělá ransomware?", moznosti: ["Zrychlí počítač", "Zašifruje soubory a chce výkupné", "Vyčistí disk", "Aktualizuje systém"], spravne: 1, vysvetleni: "Bez klíče se k souborům nedostaneš – proto jsou zálohy tak důležité." },
      { otazka: "Proč instalovat aktualizace?", moznosti: ["Mění barvy systému", "Opravují bezpečnostní chyby", "Mažou staré fotky", "Nemá to smysl"], spravne: 1, vysvetleni: "Útočníci zneužívají známé chyby, aktualizace je opravují." },
      { otazka: "Jak se nejlépe chránit před ztrátou fotek?", moznosti: ["Mít je jen v mobilu", "Pravidelně je zálohovat", "Pojmenovat je česky", "Zmenšit je"], spravne: 1, vysvetleni: "Když se mobil ztratí nebo rozbije, záloha fotky zachrání." },
      { otazka: "Program přestal reagovat. Co uděláš jako první?", moznosti: ["Vyhodím počítač", "Zavřu program přes Správce úloh", "Smažu Windows", "Budu mačkat všechny klávesy"], spravne: 1, vysvetleni: "Ctrl + Shift + Esc otevře Správce úloh, kde program ukončíš." }
    ]
  },

  {
    id: "identita",
    rocnik: 9,
    okruh: "technologie",
    ikona: "👣",
    nazev: "Digitální stopa a identita",
    minuty: 10,
    rvp: ["I-9-4-05"],
    uvod: "Všechno, co děláš online, po sobě zanechává stopy. Některé vidí každý, jiné jen firmy. Co o tobě internet ví – a co s tím můžeš dělat?",
    karty: [
      { ikona: "👣", nadpis: "Digitální stopa", text: "Všechno, co po sobě online zanecháš: příspěvky, komentáře, lajky, fotky, vyhledávání, poloha." },
      { ikona: "♾️", nadpis: "Internet nezapomíná", text: "I smazaný příspěvek mohl někdo uložit nebo vyfotit. Než něco zveřejníš, zeptej se: <b>Vadilo by mi, kdyby to za pět let viděl kdokoli?</b>" },
      { ikona: "🍪", nadpis: "Cookies", text: "Malé soubory, které si stránka uloží v tvém prohlížeči. Pamatují si přihlášení nebo košík, ale také sledují, co děláš, kvůli reklamě. Ty reklamní můžeš v liště odmítnout." },
      { ikona: "🧲", nadpis: "Algoritmy sociálních sítí", text: "Vybírají, co uvidíš, aby ses díval co nejdéle. Ukazují víc toho, na co klikáš – a tak můžeš skončit v <b>bublině</b>, kde vidíš jen jeden názor." },
      { ikona: "🎭", nadpis: "Soukromí", text: "Nastav si soukromý profil, nesdílej adresu, školu ani polohu. Ne každý je tím, za koho se vydává." },
      { ikona: "🆘", nadpis: "Kyberšikana", text: "Neodpovídej útočníkovi, ulož důkazy (snímek obrazovky), zablokuj ho a řekni to dospělému. Pomoc nonstop: Linka bezpečí <b>116 111</b>." }
    ],
    shrnuti: "Tvoje digitální stopa zůstává. Mysli dopředu, chraň soukromí, rozuměj tomu, proč ti síť ukazuje to, co ukazuje, a při kyberšikaně si řekni o pomoc.",
    kviz: [
      { otazka: "Co je digitální stopa?", moznosti: ["Otisk prstu na displeji", "Všechno, co po sobě necháváš na internetu", "Druh viru", "Heslo"], spravne: 1, vysvetleni: "Příspěvky, lajky, vyhledávání, poloha – to vše tvoří tvou digitální stopu." },
      { otazka: "Smažeš fotku 5 minut po zveřejnění. Je pryč?", moznosti: ["Ano, úplně", "Nemusí – někdo si ji mohl uložit", "Ano, po 5 minutách se nic neukládá", "Smaže se i z cizích mobilů"], spravne: 1, vysvetleni: "Stačí jeden snímek obrazovky. Internet nezapomíná." },
      { otazka: "Co jsou cookies?", moznosti: ["Sušenky v e-shopu", "Malé soubory, které si stránka uloží v prohlížeči", "Antiviry", "Typ hesla"], spravne: 1, vysvetleni: "Pamatují si přihlášení, ale reklamní cookies sledují, co děláš." },
      { otazka: "Proč ti sociální síť ukazuje pořád podobná videa?", moznosti: ["Náhoda", "Algoritmus ukazuje to, na co klikáš, abys zůstal co nejdéle", "Jiná videa neexistují", "Tak to nastavil učitel"], spravne: 1, vysvetleni: "Algoritmus se učí z tvého chování – a může tě uzavřít v bublině." },
      { otazka: "Co bys neměl sdílet veřejně?", moznosti: ["Oblíbenou hudbu", "Adresu bydliště a aktuální polohu", "Kreslený obrázek", "Názor na film"], spravne: 1, vysvetleni: "Adresa a poloha mohou cizím lidem prozradit, kde tě najdou." },
      { otazka: "Někdo tě online opakovaně uráží. Co uděláš?", moznosti: ["Budu mu nadávat zpátky", "Uložím důkazy, zablokuju ho a řeknu to dospělému", "Smažu si všechny účty a nikomu nic neřeknu", "Pošlu mu svoje heslo"], spravne: 1, vysvetleni: "Důkazy pomůžou při řešení. Můžeš zavolat i na Linku bezpečí 116 111." }
    ]
  }
];
