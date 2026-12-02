// =========================================================
// pocitac-lekce.js – lekce Pythonu pro virtuální počítač
// Každá lekce je jeden soubor .py ve složce „Lekce“:
//   nahoře vysvětlení (komentáře), pak příklad, který jde spustit,
//   a na konci úkol „ZKUS SÁM“.
// =========================================================

const PYTHON_LEKCE = {

"01-co-je-python.py": `# ==============================================
#  LEKCE 1: CO JE PYTHON
# ==============================================
#
# Python je programovací jazyk. Programovací jazyk
# je způsob, jak počítači přesně říct, co má dělat.
#
# PROČ ZROVNA PYTHON?
#  • Čte se skoro jako angličtina – ideální na začátek.
#  • Používají ho opravdoví programátoři po celém světě.
#
# KDE SE PYTHON POUŽÍVÁ:
#  • umělá inteligence – chatboti, rozpoznávání obrázků
#  • weby a aplikace – třeba části Instagramu
#  • věda a vesmír – NASA v něm počítá a simuluje
#  • hry, roboti a automatizace nudné práce
#
# Řádky, které začínají znakem #, jsou KOMENTÁŘE.
# Python je přeskočí – jsou jen pro lidi.
#
# ----------------------------------------------
#  JAK TO POUŽÍT
# ----------------------------------------------
# Příkaz print() vypíše na obrazovku to, co mu dáš
# do závorek. Text musí být v uvozovkách.
#
# 👉 Zmáčkni nahoře ▶ Spustit a podívej se dolů.

print("Ahoj! Tohle je program v Pythonu.")
print("Python umí i počítat:", 2 + 3)

# ----------------------------------------------
#  ZKUS SÁM
# ----------------------------------------------
# 1. Pod tenhle řádek napiš vlastní print() s libovolným textem.
# 2. Ulož (💾 Uložit nebo Ctrl + S) a znovu spusť.
`,

"02-vypisovani-textu.py": `# ==============================================
#  LEKCE 2: VYPISOVÁNÍ TEXTU – print()
# ==============================================
#
# print() je nejpoužívanější příkaz. Vypíše cokoli.
#
# PRAVIDLA:
#  • Text patří do uvozovek: "takhle"
#  • Každý print() vypíše jeden řádek.
#  • Víc věcí oddělíš čárkou – Python mezi ně dá mezeru.
#  • print() bez ničeho vypíše prázdný řádek.

print("Jmenuji se Python.")
print("Je mi", 35, "let.")      # text a číslo dohromady
print()                          # prázdný řádek
print("Ahoj" + "světe")          # + spojí texty BEZ mezery
print("Ha" * 3)                  # * text zopakuje: HaHaHa

# ----------------------------------------------
#  CHYBY, KTERÉ DĚLÁ KAŽDÝ
# ----------------------------------------------
#  print(Ahoj)      ← chybí uvozovky → NameError
#  print("Ahoj)     ← chybí uvozovka na konci → SyntaxError
#  Print("Ahoj")    ← velké P – Python rozlišuje velká a malá písmena

# ----------------------------------------------
#  ZKUS SÁM
# ----------------------------------------------
# Napiš program, který nakreslí obrázek ze znaků, třeba:
#
#    /\\
#   /  \\
#  /____\\
#
# Každý řádek obrázku = jeden print().
`,

"03-promenne.py": `# ==============================================
#  LEKCE 3: PROMĚNNÉ
# ==============================================
#
# Proměnná je krabička se jménem. Uložíš do ní hodnotu
# a později ji použiješ – stačí napsat jméno krabičky.
#
#   jmeno = "Eva"     ← do krabičky jmeno ulož text "Eva"
#
# Rovnítko = znamená „ulož“, ne „rovná se“.
#
# PRAVIDLA PRO JMÉNA PROMĚNNÝCH:
#  • bez mezer (místo mezery použij _ : moje_body)
#  • nesmí začínat číslem
#  • radši bez háčků a čárek
#  • vyber jméno, ze kterého je jasné, co v krabičce je

jmeno = "Eva"
vek = 13
oblibene_jidlo = "palačinky"

print("Jmenuji se", jmeno)
print("Je mi", vek)
print("Nejradši mám", oblibene_jidlo)

# Hodnotu v proměnné můžeš změnit:
vek = vek + 1
print("Za rok mi bude", vek)

# ----------------------------------------------
#  ZKUS SÁM
# ----------------------------------------------
# 1. Přepiš hodnoty nahoře na své vlastní.
# 2. Přidej proměnnou oblibena_hra a vypiš ji.
`,

"04-pocitani.py": `# ==============================================
#  LEKCE 4: POČÍTÁNÍ
# ==============================================
#
# Python je skvělá kalkulačka.
#
#   +   sčítání            5 + 2   → 7
#   -   odčítání           5 - 2   → 3
#   *   násobení           5 * 2   → 10
#   /   dělení             5 / 2   → 2.5
#   //  celočíselné dělení 5 // 2  → 2
#   %   zbytek po dělení   5 % 2   → 1
#   **  mocnina            5 ** 2  → 25
#
# Platí přednost násobení před sčítáním, stejně jako
# v matematice. Závorky () ji mění.

print(5 + 2 * 3)       # 11
print((5 + 2) * 3)     # 21

# Počítat jde i s proměnnými:
cena_pizzy = 189
pocet_lidi = 4
print("Každý zaplatí", cena_pizzy / pocet_lidi, "Kč")

# Zbytek po dělení dvěma prozradí, jestli je číslo sudé:
cislo = 17
print("Zbytek po dělení 2 je", cislo % 2, "→ 0 znamená sudé, 1 liché")

# Pozor: desetinná čárka se v Pythonu píše jako TEČKA: 2.5

# ----------------------------------------------
#  ZKUS SÁM
# ----------------------------------------------
# Spočítej, kolik je ti DNÍ (přibližně):
#   vek = ...
#   print(vek * 365)
`,

"05-vstup-od-uzivatele.py": `# ==============================================
#  LEKCE 5: VSTUP OD UŽIVATELE – input()
# ==============================================
#
# input() se zeptá uživatele a počká na odpověď.
# Odpověď můžeš uložit do proměnné.
#
#   jmeno = input("Jak se jmenuješ? ")
#
# DŮLEŽITÉ: input() vrací vždycky TEXT.
# I když uživatel napíše 12, dostaneš text "12".
# S textem se nedá počítat – převeď ho na číslo pomocí int():
#
#   vek = int(input("Kolik ti je let? "))

jmeno = input("Jak se jmenuješ? ")
print("Ahoj,", jmeno + "!")

vek = int(input("Kolik ti je let? "))
print("Za 10 let ti bude", vek + 10)

# Co se stane bez int()? Python by se pokusil sečíst
# text a číslo a skončil by chybou TypeError.

# ----------------------------------------------
#  ZKUS SÁM
# ----------------------------------------------
# Zeptej se na dvě čísla a vypiš jejich součin.
`,

"06-podminky.py": `# ==============================================
#  LEKCE 6: PODMÍNKY – if, elif, else
# ==============================================
#
# Podmínka rozhoduje, co se stane.
#
#   if PODMÍNKA:         ← když platí...
#       příkaz           ← ...udělej tohle (ODSAZENO 4 mezerami!)
#   elif JINÁ_PODMÍNKA:  ← jinak, když platí tohle...
#       příkaz
#   else:                ← ve všech ostatních případech
#       příkaz
#
# Nezapomeň na DVOJTEČKU na konci řádku s if/elif/else.
#
# POROVNÁVÁNÍ:
#   ==  rovná se        !=  nerovná se
#   >   větší           <   menší
#   >=  větší nebo rovno  <=  menší nebo rovno
#
# SPOJOVÁNÍ PODMÍNEK:
#   and = obě musí platit     or = stačí jedna

body = int(input("Kolik máš bodů z testu (0–100)? "))

if body >= 90:
    print("Výborně! Jednička.")
elif body >= 70:
    print("Dobrá práce.")
elif body >= 50:
    print("Prošel jsi, ale ještě potrénuj.")
else:
    print("Nevadí, příště to vyjde!")

if body == 100:
    print("A navíc plný počet bodů! 🏆")

# ----------------------------------------------
#  ZKUS SÁM
# ----------------------------------------------
# Zeptej se na heslo. Když je "aiden123", vypiš
# "Přístup povolen", jinak "Špatné heslo".
`,

"07-cykly.py": `# ==============================================
#  LEKCE 7: CYKLY – for a while
# ==============================================
#
# Cyklus opakuje příkazy, abys je nemusel psát znovu.
#
# CYKLUS FOR – když víš, kolikrát opakovat:
#
#   for i in range(5):     ← opakuj 5×, i bude 0, 1, 2, 3, 4
#       print(i)
#
#   range(1, 6)      → 1, 2, 3, 4, 5   (konec se NEpočítá)
#   range(10, 0, -1) → 10, 9, ... 1    (třetí číslo = krok)
#
# CYKLUS WHILE – opakuj, dokud platí podmínka:
#
#   while podmínka:
#       příkazy
#
# break = okamžitě ukonči cyklus.

print("Malá násobilka sedmi:")
for i in range(1, 11):
    print(i, "× 7 =", i * 7)

print()
print("Odpočet:")
cislo = 5
while cislo > 0:
    print(cislo)
    cislo = cislo - 1     # bez tohohle by cyklus nikdy neskončil!
print("Start! 🚀")

# ----------------------------------------------
#  POZOR NA NEKONEČNÝ CYKLUS
# ----------------------------------------------
# Když podmínka u while nikdy nepřestane platit, program
# se nezastaví a prohlížeč zamrzne. Pak stačí obnovit stránku.

# ----------------------------------------------
#  ZKUS SÁM
# ----------------------------------------------
# Vypiš všechna sudá čísla od 2 do 20.
# Nápověda: range(2, 21, 2)
`,

"08-seznamy.py": `# ==============================================
#  LEKCE 8: SEZNAMY
# ==============================================
#
# Seznam je proměnná, ve které je víc hodnot najednou.
# Píše se do hranatých závorek, hodnoty odděluje čárka.
#
#   ovoce = ["jablko", "banán", "hruška"]
#
# Každá položka má POŘADÍ (index). Počítá se od NULY:
#   ovoce[0] → "jablko"
#   ovoce[1] → "banán"
#
# UŽITEČNÉ VĚCI:
#   seznam.append(x)   přidá x na konec
#   len(seznam)        kolik má položek
#   for vec in seznam  projde všechny položky

predmety = ["matika", "čeština", "informatika"]

print("První předmět:", predmety[0])
print("Počet předmětů:", len(predmety))

predmety.append("tělocvik")

print("Můj rozvrh:")
for predmet in predmety:
    print("-", predmet)

# ----------------------------------------------
#  ZKUS SÁM
# ----------------------------------------------
# Vytvoř seznam svých 3 oblíbených her a vypiš je
# očíslované:  1. Minecraft  2. ...
# Nápověda: počítadlo poradi = poradi + 1 uvnitř cyklu.
`,

"09-funkce.py": `# ==============================================
#  LEKCE 9: FUNKCE – vlastní příkazy
# ==============================================
#
# Funkce je kus kódu, který si pojmenuješ a pak ho
# můžeš spustit kolikrát chceš – jako vlastní příkaz.
#
#   def jmeno_funkce(parametr):    ← def = „definuj“
#       příkazy                    ← odsazené
#
#   jmeno_funkce("něco")           ← zavolání funkce
#
# PARAMETR je hodnota, kterou funkci pošleš.
# RETURN funkce vrátí výsledek zpátky.

def pozdrav(jmeno):
    print("Ahoj,", jmeno + "! Vítej v AIdenu.")

pozdrav("Eva")
pozdrav("Tomáš")
pozdrav("Ondra")


def obsah_obdelniku(a, b):
    return a * b

print("Obsah obdélníku 3 × 4 je", obsah_obdelniku(3, 4))
print("Obsah obdélníku 5 × 8 je", obsah_obdelniku(5, 8))

# PROČ FUNKCE?
#  • Nepíšeš stejný kód pořád dokola.
#  • Když najdeš chybu, opravíš ji na jednom místě.
#  • Program je přehlednější.

# ----------------------------------------------
#  ZKUS SÁM
# ----------------------------------------------
# Napiš funkci dvojnasobek(cislo), která vrátí cislo * 2,
# a vypiš dvojnasobek(21).
`,

"10-nahoda.py": `# ==============================================
#  LEKCE 10: NÁHODA – modul random
# ==============================================
#
# Hry potřebují náhodu: hod kostkou, náhodný nepřítel...
# Python na to má modul random. Nejdřív ho musíš NAČÍST:
#
#   import random
#
#   random.randint(1, 6)        náhodné celé číslo 1 až 6
#   random.choice(seznam)       náhodná položka ze seznamu

import random

hod = random.randint(1, 6)
print("Hodil jsi kostkou:", hod)

if hod == 6:
    print("Šestka! Házíš znovu. 🎲")

odpovedi = ["Určitě ano", "Spíš ne", "Zeptej se později", "Bez pochyb!"]
otazka = input("Zeptej se kouzelné koule na cokoli: ")
print("🔮", random.choice(odpovedi))

# Každé spuštění dá jiný výsledek – zkus to několikrát.

# ----------------------------------------------
#  ZKUS SÁM
# ----------------------------------------------
# Napiš generátor přezdívek: dva seznamy (přídavná jména
# a zvířata) a vypiš náhodnou kombinaci, třeba „Rychlý Tygr“.
`,

"11-soubory.py": `# ==============================================
#  LEKCE 11: PRÁCE SE SOUBORY
# ==============================================
#
# Programy umí soubory číst i vytvářet. Data tak
# zůstanou uložená, i když program skončí.
#
#   with open("jmeno.txt", "w") as f:    ← "w" = zapsat (přepíše)
#       f.write("text")
#
#   with open("jmeno.txt", "a") as f:    ← "a" = připsat na konec
#       f.write("další text")
#
#   with open("jmeno.txt") as f:         ← čtení
#       obsah = f.read()
#
# "with" zajistí, že se soubor po práci zase zavře.
#
# Soubor vznikne ve stejné složce, ve které je program.
# Po spuštění ho najdeš v okně Soubory.

with open("denik.txt", "w") as f:
    f.write("Dnes jsem se učil Python.")

with open("denik.txt", "a") as f:
    f.write(" A bavilo mě to!")

with open("denik.txt") as f:
    print("V deníku je:", f.read())

# ----------------------------------------------
#  ZKUS SÁM
# ----------------------------------------------
# Zeptej se uživatele na jeho přání (input) a zapiš ho
# do souboru prani.txt. Pak soubor otevři v okně Soubory.
`
};
