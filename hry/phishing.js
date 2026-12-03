// =========================================================
// hry/phishing.js – Phishing detektiv
// Podvodné zprávy se tváří jako známé firmy. Prozradí je
// adresa odesílatele, odkaz, spěch, výhra nebo žádost o heslo.
// Všechny firmy a adresy jsou vymyšlené.
// =========================================================

const H = AidenHra;

// uroven: 1 = jasné, 2 = chce to pozornost, 3 = velmi věrohodné
const ZPRAVY = [
  { uroven: 1, podvod: true, od: "Blokcraft Podpora", adresa: "blokcraft.vyhra@seznamka-free.xyz",
    predmet: "VYHRÁL JSI 10 000 DIAMANTŮ!!!", text: "Gratulujeme!!! Jsi náš 1 000 000. hráč. Pro získání diamantů zadej své jméno a heslo do 10 minut, jinak výhra propadne!",
    odkaz: "http://blokcraft-diamanty.xyz/login", stopy: "Výhra, kterou jsi nečekal(a), spěch (10 minut), cizí adresa a žádost o heslo. Žádná firma po tobě heslo e-mailem nechce." },
  { uroven: 1, podvod: false, od: "Žákovská knížka", adresa: "info@zakovska-skola.cz",
    predmet: "Nová známka z matematiky", text: "Dobrý den, v žákovské knížce máte novou známku. Podrobnosti uvidíte po přihlášení v aplikaci, kterou běžně používáte.",
    odkaz: "", stopy: "Nic nechce, nespěchá, nemá podezřelý odkaz. Prostě tě jen informuje – přihlásíš se sám(a) přes aplikaci." },
  { uroven: 1, podvod: true, od: "Banka", adresa: "bezpecnost@banka-overeni.top",
    predmet: "Váš účet bude ZABLOKOVÁN", text: "Vážený kliente, váš účet byl napaden. Okamžitě potvrďte číslo karty a PIN na odkazu níže, jinak bude účet zrušen.",
    odkaz: "http://banka-overeni.top/pin", stopy: "Banka NIKDY nechce PIN ani číslo karty e-mailem. Strašení zablokováním a neznámá doména .top jsou typické triky." },
  { uroven: 1, podvod: false, od: "Paní učitelka Nováková", adresa: "novakova@zs-lipova.cz",
    predmet: "Zítřejší exkurze", text: "Ahoj třído, zítra se scházíme v 7:45 před školou. Vezměte si svačinu a pohodlné boty. Těším se!",
    odkaz: "", stopy: "Školní adresa, normální obsah, nic po tobě nechce. Bezpečné." },
  { uroven: 1, podvod: true, od: "Pixelo Obchod", adresa: "darky@pixelo-zdarma.ru",
    predmet: "Nový mobil ZDARMA jen dnes!!!", text: "Byl jste vybrán k získání telefonu zadarmo. Stačí zaplatit poštovné 1 Kč – zadejte údaje o platební kartě.",
    odkaz: "http://pixelo-zdarma.ru/karta", stopy: "Nic není zadarmo. „Poštovné 1 Kč“ je trik, jak získat údaje o kartě." },
  { uroven: 1, podvod: false, od: "Knihovna Lípa", adresa: "vypujcky@knihovna-lipa.cz",
    predmet: "Připomínka: vraťte knihu", text: "Dobrý den, výpůjční lhůta knihy „Tajemství robotů“ končí v pátek. Knihu můžete vrátit na pultu nebo prodloužit v knihovně.",
    odkaz: "", stopy: "Normální připomínka bez odkazu a bez žádosti o údaje." },
  { uroven: 1, podvod: true, od: "Neznámý", adresa: "kamarad8843@mail-anonym.biz",
    predmet: "koukni co o tobe pisou!!", text: "nekdo o tobe napsal tohle, rychle klikni a prihlas se at to vidis",
    odkaz: "http://foto-prihlaseni.biz", stopy: "Neznámý odesílatel, zvědavost a spěch, přihlašování přes cizí odkaz – typický lov na hesla." },
  { uroven: 1, podvod: false, od: "Fotbalový klub Jiskra", adresa: "trener@fkjiskra.cz",
    predmet: "Trénink se přesouvá", text: "Ahoj, kvůli dešti bude trénink ve středu v tělocvičně místo na hřišti. Čas zůstává stejný.",
    odkaz: "", stopy: "Známý odesílatel, běžná informace, nic nechce." },

  { uroven: 2, podvod: true, od: "StreamBox", adresa: "platby@streambox-ucty.com",
    predmet: "Problém s platbou předplatného", text: "Dobrý den, poslední platba neprošla. Aby vám nebyl zrušen přístup, aktualizujte platební údaje do 24 hodin.",
    odkaz: "http://streambox-ucty.com/platba", stopy: "Pravá firma má adresu streambox.cz, tady je „streambox-ucty.com“. Spěch (24 hodin) a žádost o platební údaje." },
  { uroven: 2, podvod: false, od: "StreamBox", adresa: "noreply@streambox.cz",
    predmet: "Nové díly tvého seriálu", text: "Ahoj, právě vyšly nové díly seriálu, který sleduješ. Najdeš je v aplikaci v sekci Pokračovat ve sledování.",
    odkaz: "https://www.streambox.cz/novinky", stopy: "Správná doména streambox.cz, nic po tobě nechce, odkaz vede na oficiální web." },
  { uroven: 2, podvod: true, od: "Doručovací služba BalíkPro", adresa: "zasilky@balikpro-cz.info",
    predmet: "Zásilku nelze doručit", text: "Vaše zásilka čeká na doplatek 29 Kč za clo. Bez zaplacení bude vrácena odesílateli.",
    odkaz: "http://balikpro-cz.info/doplatek", stopy: "Nečekaný doplatek, doména „balikpro-cz.info“ místo balikpro.cz. Podvodníci rádi zneužívají čekání na balík." },
  { uroven: 2, podvod: false, od: "Doručovací služba BalíkPro", adresa: "info@balikpro.cz",
    predmet: "Zásilka je na cestě", text: "Vaše zásilka č. 4821 byla předána kurýrovi. Stav můžete sledovat v aplikaci BalíkPro.",
    odkaz: "https://www.balikpro.cz/sledovani", stopy: "Správná doména, žádné placení ani hesla, jen informace o doručení." },
  { uroven: 2, podvod: true, od: "Správce školní sítě", adresa: "admin@skolni-sit-helpdesk.net",
    predmet: "Vaše schránka je plná", text: "Vaše školní schránka překročila limit. Pro zachování e-mailů se přihlaste školním heslem na odkazu níže.",
    odkaz: "http://skolni-sit-helpdesk.net/login", stopy: "Škola používá vlastní doménu (zs-lipova.cz). Cizí doména chce tvé školní heslo – to je phishing." },
  { uroven: 2, podvod: false, od: "Blokcraft", adresa: "novinky@blokcraft.com",
    predmet: "Nová aktualizace hry", text: "Vyšla aktualizace 2.4 s novými bloky. Stáhneš ji automaticky ve hře – nemusíš nic dělat.",
    odkaz: "https://www.blokcraft.com/aktualizace", stopy: "Oficiální doména, nic nechce, aktualizace jde přes samotnou hru." },

  { uroven: 3, podvod: true, od: "Pixelo", adresa: "ucet@pixeIo.cz",
    predmet: "Neobvyklé přihlášení k účtu", text: "Zaznamenali jsme přihlášení z nového zařízení. Pokud jste to nebyli vy, ověřte účet na odkazu níže.",
    odkaz: "https://pixeIo.cz/overeni", stopy: "Pozor na adresu: „pixeIo“ má místo malého l velké I! Vypadá to stejně. Raději se přihlas přímo v aplikaci, ne přes odkaz." },
  { uroven: 3, podvod: false, od: "Pixelo", adresa: "ucet@pixelo.cz",
    predmet: "Neobvyklé přihlášení k účtu", text: "Zaznamenali jsme přihlášení z nového zařízení. Pokud jste to nebyli vy, změňte si heslo v aplikaci Pixelo v Nastavení → Zabezpečení.",
    odkaz: "", stopy: "Pravá adresa pixelo.cz a hlavně: neposílá odkaz na přihlášení, radí jít přímo do aplikace. Takhle píšou skutečné firmy." },
  { uroven: 3, podvod: true, od: "Ředitelství školy", adresa: "reditel@zs-lipova.cz.dokumenty-online.com",
    predmet: "Důležité: rozvrh na příští pololetí", text: "Dobrý den, v příloze najdete nový rozvrh. Pro otevření dokumentu je nutné přihlášení školním účtem.",
    odkaz: "http://zs-lipova.cz.dokumenty-online.com", stopy: "Adresa končí „dokumenty-online.com“ – rozhoduje konec adresy! Začátek „zs-lipova.cz“ je jen převlek." },
  { uroven: 3, podvod: false, od: "Ředitelství školy", adresa: "reditel@zs-lipova.cz",
    predmet: "Rozvrh na příští pololetí", text: "Dobrý den, nový rozvrh je vyvěšený na nástěnce a ve školním systému v sekci Rozvrh.",
    odkaz: "https://www.zs-lipova.cz/rozvrh", stopy: "Adresa i odkaz končí správně na zs-lipova.cz a nic po tobě nechce." },
  { uroven: 3, podvod: true, od: "Kamarád Matěj", adresa: "matej.kral@posta-mail.cz",
    predmet: "Pomoc prosím", text: "Ahoj, ztratil jsem mobil a potřebuju nutně dobít kredit. Pošleš mi kód z dárkové karty? Vrátím ti to zítra ve škole.",
    odkaz: "", stopy: "Někdo se může vydávat za kamaráda. Žádost o kódy dárkových karet a spěch = podvod. Ověř si to u kamaráda osobně nebo telefonem." },
  { uroven: 3, podvod: true, od: "Bezpečnostní tým Blokcraft", adresa: "security@blokcraft.com-support.help",
    predmet: "Ověření věku hráče", text: "Kvůli novým pravidlům musí každý hráč ověřit věk. Zadejte datum narození a fotku průkazu rodiče.",
    odkaz: "http://blokcraft.com-support.help/vek", stopy: "Doména končí „support.help“, ne blokcraft.com. A fotku průkazu rodičů nikdy neposílej přes odkaz z e-mailu." }
];

const UROVNE = { lehka: [1], stredni: [1, 2], tezka: [2, 3] };
let balicek = [];

H.spust({
  nazev: "Phishing detektiv",
  ikona: "🎣",
  popis: "Do schránky ti chodí e-maily. Některé jsou podvodné – chtějí tvoje heslo nebo peníze. Odhal je dřív, než naletíš!",
  jakHrat: "Prohlédni si odesílatele (hlavně konec adresy za @), předmět, text i kam vede odkaz. Pak rozhodni: bezpečný, nebo podvod? Podvody prozrazuje spěch, výhry, strašení a žádost o heslo, PIN nebo platbu.",
  obtiznosti: [
    { id: "lehka", nazev: "Lehká", popis: "Podvody poznáš na první pohled" },
    { id: "stredni", nazev: "Střední", popis: "Falešné adresy podobné pravým" },
    { id: "tezka", nazev: "Těžká", popis: "Velmi věrohodné podvody" }
  ],
  pocetUloh: 8,

  vytvorUlohu: function (obt, poradi) {
    if (poradi === 0) {
      balicek = H.zamichej(ZPRAVY.filter(function (z) { return UROVNE[obt].indexOf(z.uroven) !== -1; }));
    }
    return balicek[poradi % balicek.length];
  },

  vykresli: function (z, misto, hotovo) {
    misto.innerHTML = `
      <h2>📥 Nová zpráva ve schránce</h2>
      <div class="email">
        <div class="email-hlava">
          <div><span class="email-stitek">Od:</span> <b class="e-od"></b> <span class="e-adresa"></span></div>
          <div><span class="email-stitek">Předmět:</span> <b class="e-predmet"></b></div>
        </div>
        <p class="e-text"></p>
        <div class="e-odkaz"></div>
      </div>
      <div class="email-volba">
        <button class="bezpecny">✅ Bezpečný</button>
        <button class="podvod">🎣 Podvod</button>
      </div>`;
    H.text(misto.querySelector(".e-od"), z.od);
    H.text(misto.querySelector(".e-adresa"), "<" + z.adresa + ">");
    H.text(misto.querySelector(".e-predmet"), z.predmet);
    H.text(misto.querySelector(".e-text"), z.text);
    if (z.odkaz) {
      const o = misto.querySelector(".e-odkaz");
      o.innerHTML = '<span class="falesny-odkaz">👉 Klikni zde</span> <small>odkaz vede na: <code></code></small>';
      H.text(o.querySelector("code"), z.odkaz);
    }
    misto.querySelectorAll(".email-volba button").forEach(function (b) {
      b.addEventListener("click", function () {
        misto.querySelectorAll(".email-volba button").forEach(function (x) { x.disabled = true; });
        const tipPodvod = b.classList.contains("podvod");
        b.classList.add(tipPodvod === z.podvod ? "spravne" : "spatne");
        hotovo(tipPodvod === z.podvod, (z.podvod ? "🎣 Byl to podvod. " : "✅ Zpráva byla bezpečná. ") + z.stopy);
      });
    });
  }
});
