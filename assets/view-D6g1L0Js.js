import{f as e,h as t,n,r}from"./day-CyfNZ-C-.js";import{t as i}from"./preload-helper-CyxyHGGP.js";var a=[{code:`en`,name:`English`,locale:`en`,script:`latin`},{code:`tr`,name:`Türkçe`,locale:`tr`,script:`latin`},{code:`de`,name:`Deutsch`,locale:`de`,script:`latin`},{code:`fr`,name:`Français`,locale:`fr`,script:`latin`},{code:`es`,name:`Español`,locale:`es`,script:`latin`},{code:`pt`,name:`Português (Brasil)`,locale:`pt-BR`,script:`latin`},{code:`it`,name:`Italiano`,locale:`it`,script:`latin`},{code:`ru`,name:`Русский`,locale:`ru`,script:`cyrillic`},{code:`pl`,name:`Polski`,locale:`pl`,script:`latin`},{code:`nl`,name:`Nederlands`,locale:`nl`,script:`latin`},{code:`uk`,name:`Українська`,locale:`uk`,script:`cyrillic`},{code:`ja`,name:`日本語`,locale:`ja`,script:`cjk-ja`},{code:`ko`,name:`한국어`,locale:`ko`,script:`cjk-ko`},{code:`zh-CN`,name:`简体中文`,locale:`zh-CN`,script:`cjk-sc`},{code:`zh-TW`,name:`繁體中文`,locale:`zh-TW`,script:`cjk-tc`},{code:`ar`,name:`العربية`,locale:`ar-u-nu-latn`,script:`arabic`,rtl:!0},{code:`hi`,name:`हिन्दी`,locale:`hi`,script:`devanagari`},{code:`id`,name:`Bahasa Indonesia`,locale:`id`,script:`latin`}],o={en:`Read this page in English`,tr:`Bu sayfayı Türkçe oku`,de:`Diese Seite auf Deutsch lesen`,fr:`Lire cette page en français`,es:`Leer esta página en español`,pt:`Ler esta página em português`,it:`Leggi questa pagina in italiano`,ru:`Читать эту страницу на русском`,pl:`Czytaj tę stronę po polsku`,nl:`Lees deze pagina in het Nederlands`,uk:`Читати цю сторінку українською`,ja:`このページを日本語で読む`,ko:`이 페이지를 한국어로 보기`,"zh-CN":`阅读本页的简体中文版`,"zh-TW":`閱讀本頁的繁體中文版`,ar:`اقرأ هذه الصفحة بالعربية`,hi:`यह पेज हिन्दी में पढ़ें`,id:`Baca halaman ini dalam Bahasa Indonesia`};function s(e){if(!e)return null;let t=e.toLowerCase();if(t.startsWith(`zh`))return/hant|tw|hk|mo/.test(t)?`zh-TW`:`zh-CN`;let n=t.split(/[-_]/)[0];return a.find(e=>e.code.toLowerCase()===n)?.code??null}var c={en:()=>i(()=>import(`./en-o-JI5QS-.js`),[]),tr:()=>i(()=>import(`./tr-DmFWAJGz.js`),[]),de:()=>i(()=>import(`./de-CzCbtfWh.js`),[]),fr:()=>i(()=>import(`./fr-CSP8aeug.js`),[]),es:()=>i(()=>import(`./es-D-wickJU.js`),[]),pt:()=>i(()=>import(`./pt-xLdk4YF-.js`),[]),it:()=>i(()=>import(`./it-Chw0CkTB.js`),[]),ru:()=>i(()=>import(`./ru-CA04dPAd.js`),[]),pl:()=>i(()=>import(`./pl-B4rnY4tn.js`),[]),nl:()=>i(()=>import(`./nl-B-qNzPiY.js`),[]),uk:()=>i(()=>import(`./uk-dJGdHu7H.js`),[]),ja:()=>i(()=>import(`./ja-BgM7SuIj.js`),[]),ko:()=>i(()=>import(`./ko-JmeDYPsW.js`),[]),"zh-CN":()=>i(()=>import(`./zh-CN-CrXiegqc.js`),[]),"zh-TW":()=>i(()=>import(`./zh-TW-vNR6zBqA.js`),[]),ar:()=>i(()=>import(`./ar-CxRveczx.js`),[]),hi:()=>i(()=>import(`./hi-B3OxiYAj.js`),[]),id:()=>i(()=>import(`./id-Db54Qs6D.js`),[])},l={en:()=>i(()=>import(`./en-BX62iAk1.js`),[]),tr:()=>i(()=>import(`./tr-CbBwInT3.js`),[]),de:()=>i(()=>import(`./de-IRVSdt61.js`),[]),fr:()=>i(()=>import(`./fr-xtLDl6W1.js`),[]),es:()=>i(()=>import(`./es-CG0lVwwa.js`),[]),pt:()=>i(()=>import(`./pt-BwwVBb0v.js`),[]),it:()=>i(()=>import(`./it-DrUfiiqb.js`),[]),ru:()=>i(()=>import(`./ru-y2E_DFh8.js`),[]),pl:()=>i(()=>import(`./pl-KA82uvdY.js`),[]),nl:()=>i(()=>import(`./nl-C8aZiFnR.js`),[]),uk:()=>i(()=>import(`./uk-w_aQa87J.js`),[]),ja:()=>i(()=>import(`./ja-C32wxlNL.js`),[]),ko:()=>i(()=>import(`./ko-uSV2h-vN.js`),[]),"zh-CN":()=>i(()=>import(`./zh-CN-DdCDlENM.js`),[]),"zh-TW":()=>i(()=>import(`./zh-TW-D0yfAA2v.js`),[]),ar:()=>i(()=>import(`./ar-TIVXGKx1.js`),[]),hi:()=>i(()=>import(`./hi-DcA8SrKr.js`),[]),id:()=>i(()=>import(`./id-mkAUSzhV.js`),[])},u=`hello@skid.run`,d={en:{path:`/en/`,hreflang:`en`,htmlLang:`en`,og:`en_US`},tr:{path:`/tr/`,hreflang:`tr`,htmlLang:`tr`,og:`tr_TR`},de:{path:`/de/`,hreflang:`de`,htmlLang:`de`,og:`de_DE`},fr:{path:`/fr/`,hreflang:`fr`,htmlLang:`fr`,og:`fr_FR`},es:{path:`/es/`,hreflang:`es`,htmlLang:`es`,og:`es_ES`},pt:{path:`/pt/`,hreflang:`pt`,htmlLang:`pt-BR`,og:`pt_BR`},it:{path:`/it/`,hreflang:`it`,htmlLang:`it`,og:`it_IT`},ru:{path:`/ru/`,hreflang:`ru`,htmlLang:`ru`,og:`ru_RU`},pl:{path:`/pl/`,hreflang:`pl`,htmlLang:`pl`,og:`pl_PL`},nl:{path:`/nl/`,hreflang:`nl`,htmlLang:`nl`,og:`nl_NL`},uk:{path:`/uk/`,hreflang:`uk`,htmlLang:`uk`,og:`uk_UA`},ja:{path:`/ja/`,hreflang:`ja`,htmlLang:`ja`,og:`ja_JP`},ko:{path:`/ko/`,hreflang:`ko`,htmlLang:`ko`,og:`ko_KR`},"zh-CN":{path:`/zh-CN/`,hreflang:`zh-CN`,htmlLang:`zh-CN`,og:`zh_CN`},"zh-TW":{path:`/zh-TW/`,hreflang:`zh-TW`,htmlLang:`zh-TW`,og:`zh_TW`},ar:{path:`/ar/`,hreflang:`ar`,htmlLang:`ar`,og:`ar_AR`},hi:{path:`/hi/`,hreflang:`hi`,htmlLang:`hi`,og:`hi_IN`},id:{path:`/id/`,hreflang:`id`,htmlLang:`id`,og:`id_ID`}},f={en:{privacy:`/privacy`,terms:`/terms`},tr:{privacy:`/tr/privacy/`,terms:`/tr/terms/`}},p=e=>e===`tr`?f.tr:f.en,m=[{code:`en`,name:`English`},{code:`tr`,name:`Türkçe`}],h=`2026-12-14`,g=(e,t)=>(e===`tr`?`/tr/guide/`:`/guide/`)+(t?t+`/`:``),_=(e,t)=>e===`tr`?`/tr/${t}/`:`/${t}`,v=e=>g(e===`tr`?`tr`:`en`),y={start:[`first-run`,`manual-gearbox`,`phone-and-tablet`],fast:[`finding-time`,`daily-track-and-leaderboard`],modes:[`practice-and-worlds`,`rooms`],eco:[`lugs-crates-odds`,`season-pass`],help:[`accounts-and-data`,`troubleshooting`,`faq`]},b=Object.values(y).flat(),x={en:{code:`en`,lang:`en`,skip:`Skip to the text`,navLabel:`Main`,crumbLabel:`You are here`,langName:`Language`,play:`Play SKIDRUN`,home:`Home`,guide:`Guide`,about:`About`,contact:`Contact`,privacy:`Privacy policy`,terms:`Terms of service`,updated:`Last reviewed`,contents:`On this page`,related:`Related guides`,readMore:`Read the guide`,band:{title:`Today’s road is waiting.`,text:`One track a day, the same for every driver, free in the browser. Your first run takes a minute.`,cta:`Play SKIDRUN`},foot:{made:`SKIDRUN is made by Porsuk Games in Türkiye. Questions and bug reports: hello@skid.run.`},index:{htmlTitle:`SKIDRUN Guide: Gearbox, Daily Track and Tips`,metaDesc:`How to play SKIDRUN: the manual gearbox, touch controls, the daily track and leaderboard, practice, rooms, Lugs and crates, the season pass and help.`,title:`The SKIDRUN guide`,lead:`Everything the game does not explain on screen: how a run works, how to drive the manual gearbox, where time is won and lost, and how the daily track, rooms and rewards fit together.`,intro:[`SKIDRUN keeps the screen quiet on purpose. There is no tutorial text on the road, no arrows and no narration, so this guide is where the details live. Each article is written from how the game actually works, and we update it when the game changes.`,`New here? Start with your first run and the gearbox. Already driving? The article on finding time and the one on the daily leaderboard are the ones that move you up the board.`],groups:[{h:`Start here`,slugs:y.start},{h:`Get faster`,slugs:y.fast},{h:`Other ways to play`,slugs:y.modes},{h:`Lugs and the season`,slugs:y.eco},{h:`Help`,slugs:y.help}]}},tr:{code:`tr`,lang:`tr`,skip:`Metne geç`,navLabel:`Ana menü`,crumbLabel:`Bulunduğunuz yer`,langName:`Dil`,play:`SKIDRUN’ı oyna`,home:`Ana sayfa`,guide:`Rehber`,about:`Hakkında`,contact:`İletişim`,privacy:`Gizlilik politikası`,terms:`Kullanım koşulları`,updated:`Son gözden geçirme`,contents:`Bu sayfada`,related:`İlgili yazılar`,readMore:`Rehbere göz at`,band:{title:`Bugünün yolu seni bekliyor.`,text:`Her gün tek bir parkur, herkes için aynı, tarayıcıda ücretsiz. İlk turun bir dakikanı alır.`,cta:`SKIDRUN’ı oyna`},foot:{made:`SKIDRUN’ı Türkiye’de Porsuk Games geliştiriyor. Soru ve hata bildirimi: hello@skid.run.`},index:{htmlTitle:`SKIDRUN Rehberi: Manuel Vites, Günlük Parkur, İpuçları`,metaDesc:`SKIDRUN nasıl oynanır: manuel vites, dokunmatik kontroller, günlük parkur ve sıralama, antrenman, odalar, Lugs ve sandıklar, sezon kartı ve yardım.`,title:`SKIDRUN rehberi`,lead:`Oyunun ekranda anlatmadığı her şey: bir tur nasıl işler, manuel vites nasıl kullanılır, zaman nerede kazanılıp nerede kaybedilir, günlük parkur, odalar ve ödüller nasıl birbirine bağlanır.`,intro:[`SKIDRUN’ın ekranı bilerek sade. Yolda öğretici yazı, ok ya da anlatıcı yok; ayrıntılar bu rehberde. Her yazı oyunun gerçekte nasıl çalıştığına bakılarak yazıldı ve oyun değiştikçe güncelleniyor.`,`Yeni misin? İlk turla ve vites kutusuyla başla. Zaten sürüyorsan, zaman kazanma yazısı ile günlük sıralama yazısı seni tabloda yukarı taşıyacak olanlar.`],groups:[{h:`Buradan başla`,slugs:y.start},{h:`Daha hızlı ol`,slugs:y.fast},{h:`Başka oyun yolları`,slugs:y.modes},{h:`Lugs ve sezon`,slugs:y.eco},{h:`Yardım`,slugs:y.help}]}}},S={en:{guide:`Guide`,about:`About`,contact:`Contact`,more:`More answers, driving tips and the details of every mode are in the guide.`,moreCta:`Read the guide`},tr:{guide:`Rehber`,about:`Hakkında`,contact:`İletişim`,more:`Daha fazla yanıt, sürüş ipuçları ve her modun ayrıntıları rehberde.`,moreCta:`Rehbere göz at`},de:{guide:`Anleitung (EN)`,about:`Über uns (EN)`,contact:`Kontakt (EN)`,more:`Weitere Antworten, Fahrtipps und alle Spielmodi im Detail stehen in der Anleitung (auf Englisch).`,moreCta:`Zur Anleitung`},fr:{guide:`Guide (EN)`,about:`À propos (EN)`,contact:`Contact (EN)`,more:`D’autres réponses, des conseils de pilotage et le détail de chaque mode sont dans le guide (en anglais).`,moreCta:`Lire le guide`},es:{guide:`Guía (EN)`,about:`Acerca de (EN)`,contact:`Contacto (EN)`,more:`Más respuestas, consejos de conducción y los detalles de cada modo están en la guía (en inglés).`,moreCta:`Leer la guía`},pt:{guide:`Guia (EN)`,about:`Sobre (EN)`,contact:`Contato (EN)`,more:`Mais respostas, dicas de pilotagem e os detalhes de cada modo estão no guia (em inglês).`,moreCta:`Ler o guia`},it:{guide:`Guida (EN)`,about:`Chi siamo (EN)`,contact:`Contatti (EN)`,more:`Altre risposte, consigli di guida e i dettagli di ogni modalità sono nella guida (in inglese).`,moreCta:`Leggi la guida`},ru:{guide:`Руководство (EN)`,about:`О нас (EN)`,contact:`Контакты (EN)`,more:`Другие ответы, советы по вождению и подробности о каждом режиме есть в руководстве (на английском).`,moreCta:`Открыть руководство`},pl:{guide:`Poradnik (EN)`,about:`O nas (EN)`,contact:`Kontakt (EN)`,more:`Więcej odpowiedzi, porady dotyczące jazdy i szczegóły każdego trybu znajdziesz w poradniku (po angielsku).`,moreCta:`Czytaj poradnik`},nl:{guide:`Handleiding (EN)`,about:`Over ons (EN)`,contact:`Contact (EN)`,more:`Meer antwoorden, rijtips en de details van elke modus staan in de handleiding (in het Engels).`,moreCta:`Lees de handleiding`},uk:{guide:`Посібник (EN)`,about:`Про нас (EN)`,contact:`Контакти (EN)`,more:`Більше відповідей, поради з водіння та подробиці кожного режиму є в посібнику (англійською).`,moreCta:`Відкрити посібник`},ja:{guide:`ガイド（英語）`,about:`概要（英語）`,contact:`お問い合わせ（英語）`,more:`そのほかの質問への回答、運転のコツ、各モードの詳細はガイド（英語）にあります。`,moreCta:`ガイドを読む`},ko:{guide:`가이드(영어)`,about:`소개(영어)`,contact:`문의(영어)`,more:`더 많은 답변, 운전 팁, 모드별 자세한 설명은 가이드(영어)에 있습니다.`,moreCta:`가이드 읽기`},"zh-CN":{guide:`指南（英文）`,about:`关于（英文）`,contact:`联系（英文）`,more:`更多解答、驾驶技巧和各模式的详细说明都在指南中（英文）。`,moreCta:`阅读指南`},"zh-TW":{guide:`指南（英文）`,about:`關於（英文）`,contact:`聯絡（英文）`,more:`更多解答、駕駛技巧和各模式的詳細說明都在指南中（英文）。`,moreCta:`閱讀指南`},ar:{guide:`الدليل (بالإنجليزية)`,about:`من نحن (بالإنجليزية)`,contact:`اتصل بنا (بالإنجليزية)`,more:`المزيد من الإجابات ونصائح القيادة وتفاصيل كل وضع موجودة في الدليل (بالإنجليزية).`,moreCta:`اقرأ الدليل`},hi:{guide:`गाइड (अंग्रेज़ी)`,about:`परिचय (अंग्रेज़ी)`,contact:`संपर्क (अंग्रेज़ी)`,more:`और जवाब, ड्राइविंग के सुझाव और हर मोड की पूरी जानकारी गाइड में है (अंग्रेज़ी में)।`,moreCta:`गाइड पढ़ें`},id:{guide:`Panduan (EN)`,about:`Tentang (EN)`,contact:`Kontak (EN)`,more:`Jawaban lain, tips mengemudi, dan rincian setiap mode ada di panduan (dalam bahasa Inggris).`,moreCta:`Baca panduan`}},C={hero:{base:`hero`,w:2400,h:1350},hud:{base:`hud`,w:1600,h:900},fig:{base:`fig`,w:1600,h:900,biome:`desert`},plates:[{base:`plate-a`,biome:`city`},{base:`plate-b`,biome:`volcanic`},{base:`plate-c`,biome:`coast`}]},w=[`carry`,`game`,`game`,`game`,`now`],T=[`sponsor`,`ads`,`press`,`other`],E={arch:[24,9,0],fence:[90,57,1],car:[44,63,1]},D=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),O=e=>D(e).replace(/(\S+-\S+)/g,`<span class="nw">$1</span>`),k=e=>String(e).padStart(2,`0`),A=e=>`mailto:${u}?subject=${encodeURIComponent(e)}`,j=(e,t)=>t.map(t=>`/home-img/${e}-${t}.webp ${t}w`).join(`, `),M=(e,t)=>new Date(Date.parse(e+`T00:00:00Z`)+t*864e5).toISOString().slice(0,10),N=(e,t)=>e.names[`biome.`+t]??t,P=`<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.5"/><path d="M2.5 10h15M10 2.5c-2.6 2.4-2.6 12.6 0 15M10 2.5c2.6 2.4 2.6 12.6 0 15"/></svg>`;function F(e,t,n,r,i=!1){return`<details class="lang${i?` up`:``}" id="${e}" data-lang-menu><summary><span class="sr">${D(t)}: </span>${P}<span class="lang-cur" lang="${n.code}">${D(n.name)}</span></summary>
    <ul class="lang-list" role="list">${r.map(e=>`<li><a href="${e.href}" hreflang="${e.hreflang}" lang="${e.code}" data-lang="${e.code}"${e.code===n.code?` aria-current="page"`:``}>${D(e.name)}</a></li>`).join(``)}</ul></details>`}var I=()=>a.map(e=>({code:e.code,name:e.name,href:d[e.code].path,hreflang:d[e.code].hreflang}));function L(e){let{c:t}=e,n=r(e.today);return`<div><dt>${D(t.hero.map)}</dt><dd class="num big">#${n.number}</dd></div>
            <div class="th"><dt>${D(t.hero.theme)}</dt><dd class="big">${D(N(e,n.biome))}</dd></div>
            <div><dt>${D(t.hero.date)}</dt><dd class="num">${n.day}</dd></div>
            <div class="cd"><dt>${D(t.hero.next)}</dt><dd class="num big" id="countdown" aria-live="off">--:--:--</dd></div>`}function R(t){let{c:r,today:i}=t,a=e=>{for(let t=0;t<120;t++)if(n(M(i,t))===e)return t;return-1},o=e.map(e=>({b:e,ahead:a(e)})).filter(e=>e.ahead>=0),s=new Intl.DateTimeFormat(t.info.locale,{day:`numeric`,month:`short`,timeZone:`UTC`});return o.map(({b:e,ahead:n})=>{let a=n===0,o=a?r.worlds.today:s.format(new Date(M(i,n)+`T00:00:00Z`));return`<li class="frame${a?` today`:``}"><img src="/home-img/maps/${e}.webp" width="256" height="256" alt="" loading="lazy" decoding="async"><div class="frame-cap"><span class="fname">${D(N(t,e))}</span><span class="fwhen num">${a?`<b>${D(o)}</b>`:`<span class="sr">${D(r.worlds.next)} </span>${D(o)}`}</span></div></li>`}).join(``)+`<li class="frame more"><div class="more-box"><span>${D(r.worlds.more)}</span></div></li>`}function z(e){let{c:n,info:r}=e,i=p(r.code),a=d[r.code].path,o={code:r.code,name:r.name},s=r.code===`tr`?`tr`:`en`,c=s===r.code?``:` hreflang="en"`,l=S[r.code],f=(e=``)=>`<div class="tread ${e}" aria-hidden="true"><svg viewBox="0 0 1200 24" preserveAspectRatio="none"><path d="M0 7 H1200"/><path d="M0 18 H1200"/></svg></div>`;return`
<a class="skip" href="#main">${D(n.skip)}</a>
<header class="mast">
  <a class="mast-logo" href="${a}" aria-label="SKIDRUN" dir="ltr">${t({idPrefix:`lgm`})}</a>
  <nav aria-label="${D(n.navLabel)}"><ul>
    <li><a href="#runsheet">${D(n.nav.runsheet)}</a></li><li><a href="#gearbox">${D(n.nav.gearbox)}</a></li>
    <li><a href="#worlds">${D(n.nav.worlds)}</a></li><li><a href="#faq">${D(n.nav.faq)}</a></li><li><a href="#partners">${D(n.nav.partners)}</a></li><li><a href="#contact">${D(n.nav.contact)}</a></li><li><a href="${v(r.code)}"${c}>${D(l.guide)}</a></li>
  </ul></nav>
  ${F(`lang-top`,n.langName,o,I())}
  <a class="mast-play" href="/">${D(n.nav.play)}</a>
</header>

<main id="main">
<section class="hero" aria-labelledby="hero-h">
  <img class="hero-img" src="/home-img/hero-1600.webp" srcset="${j(C.hero.base,[960,1600,2400])}" sizes="100vw" width="${C.hero.w}" height="${C.hero.h}" alt="${D(n.hero.alt)}" fetchpriority="high">
  <div class="hero-in">
    <div class="hero-logo" dir="ltr">${t({idPrefix:`lgh`})}</div>
    <p class="kicker kicker-light">${D(n.hero.kicker)}</p>
    <h1 id="hero-h">${n.hero.title.map(e=>`<span>${D(e)}</span>`).join(` `)}</h1>
    <p class="hero-sub">${D(n.hero.sub)}</p>
    <div class="sheet-wrap">
      <div class="sheet" role="group" aria-label="${D(n.hero.sheetCap)}">
        <div class="sheet-cap"><span class="live">${D(n.hero.live)}</span>${D(n.hero.sheetCap)}</div>
        <div class="sheet-row">
          <div class="sheet-thumb" id="today-thumb" aria-hidden="true"></div>
          <dl id="sheet-dl">${L(e)}</dl>
        </div>
      </div>
    </div>
    <div class="hero-act">
      <a class="btn btn-go" href="/"><span>${D(n.hero.play)}</span></a>
      <a class="btn-line" href="#partners">${D(n.hero.partner)}<i aria-hidden="true"></i></a>
    </div>
  </div>
</section>

<section class="runsheet paper" id="runsheet" aria-labelledby="run-h">
  <div class="wrap run-grid">
    <header class="sec-head">
      <p class="kicker"><span class="secno">01</span>${D(n.run.kicker)}</p>
      <h2 id="run-h">${D(n.run.title)}</h2>
      <p class="run-aside">${D(n.run.aside)}</p>
    </header>
    <div class="run-table" role="table" aria-labelledby="run-h">
      <div class="run-row run-hd" role="row">${n.run.cols.map(e=>`<span role="columnheader">${D(e)}</span>`).join(``)}</div>
      ${n.run.rows.map(([e,t],n)=>`<div class="run-row" role="row"><span class="run-no num" role="cell">${k(n+1)}</span><span class="run-item" role="cell">${D(e)}</span><span class="run-text" role="cell">${D(t)}</span></div>`).join(``)}
    </div>
  </div>
</section>

<section class="gearbox ink" id="gearbox" aria-labelledby="gear-h">
  ${f(`tread-top`)}
  <div class="wrap gear-grid">
    <div class="gear-copy">
      <p class="kicker kicker-light"><span class="secno">02</span>${D(n.gear.kicker)}</p>
      <h2 id="gear-h">${O(n.gear.title)}</h2>
      <p class="lede">${D(n.gear.body)}</p>
      <dl class="specs">${n.gear.specs.map(([e,t,n])=>`<div><dt>${D(e)}</dt><dd>${D(t)}<small>${D(n)}</small></dd></div>`).join(``)}</dl>
    </div>
    <figure class="gate-box">
      <div class="gate-panel" dir="ltr">
        <svg class="gate" id="gate" viewBox="0 0 300 270" role="slider" tabindex="0" aria-label="${D(n.gear.gate)}" aria-valuemin="-1" aria-valuemax="5" aria-valuenow="0" aria-valuetext="N">
          <g class="slots"><path d="M70 45V225M150 45V225M230 45V225M70 135H230"/></g>
          <g class="slots-in"><path d="M70 45V225M150 45V225M230 45V225M70 135H230"/></g>
          <g class="glabels"><text x="70" y="22">1</text><text x="150" y="22">3</text><text x="230" y="22">5</text><text x="70" y="262">2</text><text x="150" y="262">4</text><text x="230" y="262">R</text></g>
          <g id="knob" transform="translate(150 135)"><circle class="k-sh" r="22" cy="4"/><circle class="k" r="22"/><circle class="k-hi" r="9" cx="-6" cy="-7"/></g>
        </svg>
        <div class="gate-read">
          <div class="dial"><span class="dial-l">${D(n.gear.gearNow)}</span><span class="dial-d num" id="gear-digit" aria-hidden="true">N</span></div>
          <div class="lamp" id="clutch-lamp"><i></i>${D(n.gear.clutch)}</div>
        </div>
      </div>
      <figcaption>${D(n.gear.try)} <span class="keys">${D(n.gear.keys)}</span></figcaption>
    </figure>
  </div>
  <div class="wrap">
    <figure class="hud-shot chamfer-frame">
      <img src="/home-img/hud-1600.webp" srcset="${j(C.hud.base,[800,1600])}" sizes="(min-width: 1240px) 1180px, 100vw" width="${C.hud.w}" height="${C.hud.h}" alt="" loading="lazy" decoding="async">
      <figcaption>${D(n.gear.hudCap)}</figcaption>
    </figure>
  </div>
</section>

<section class="worlds paper2" id="worlds" aria-labelledby="worlds-h">
  <div class="wrap">
    <header class="sec-head split">
      <div><p class="kicker"><span class="secno">03</span>${D(n.worlds.kicker)}</p><h2 id="worlds-h">${D(n.worlds.title)}</h2></div>
      <p class="lede">${D(n.worlds.body)}</p>
    </header>
    <ol class="sheet-grid" id="worlds-grid">${R(e)}</ol>
    <div class="plates">
      ${C.plates.map((t,r)=>`<figure class="plate plate-${r}"><img src="/home-img/${t.base}-1600.webp" srcset="${j(t.base,[800,1600])}" sizes="${r===0?`(min-width: 900px) 66vw, 100vw`:`(min-width: 900px) 33vw, 100vw`}" width="1600" height="900" alt="${D(N(e,t.biome))}" loading="lazy" decoding="async"><figcaption><span class="num">${D(n.worlds.plate)} ${r+1}</span>${D(N(e,t.biome))}</figcaption></figure>`).join(``)}
    </div>
  </div>
</section>

<section class="faq paper" id="faq" aria-labelledby="faq-h">
  <div class="wrap faq-grid">
    <header class="sec-head">
      <p class="kicker"><span class="secno">04</span>${D(n.faq.kicker)}</p>
      <h2 id="faq-h">${D(n.faq.title)}</h2>
    </header>
    <dl class="faq-list">${n.faq.items.map(([e,t])=>`<div class="faq-item"><dt>${D(e)}</dt><dd>${D(t)}</dd></div>`).join(``)}</dl>
    <p class="faq-more">${D(l.more)} <a class="faq-more-go" href="${v(r.code)}"${c}>${D(l.moreCta)}<i aria-hidden="true"></i></a></p>
  </div>
</section>

<section class="partners paper2" id="partners" aria-labelledby="partners-h">
  <div class="wrap">
    <header class="sec-head split">
      <div><p class="kicker"><span class="secno">05</span>${D(n.partner.kicker)}</p><h2 id="partners-h">${D(n.partner.title)}</h2></div>
      <p class="lede">${D(n.partner.lead)}</p>
    </header>
    <div class="card-wrap">
      <div class="ratecard">
        <div class="rc-bar"><span class="rc-title">${D(n.partner.cardTitle)}</span><span class="rc-ed">${D(n.partner.cardEdition)}</span><span class="rc-site">skid.run</span></div>
        <table>
          <thead><tr>${n.partner.cols.map(e=>`<th scope="col">${D(e)}</th>`).join(``)}</tr></thead>
          <tbody>${n.partner.offers.map((e,t)=>`<tr>
            <td class="lot num" data-h="${D(n.partner.cols[0])}">${k(t+1)}</td>
            <th scope="row" class="pl">${D(e.name)}</th>
            <td class="wh" data-h="${D(n.partner.cols[2])}">${D(e.where)}</td>
            <td class="st" data-h="${D(n.partner.cols[3])}"><span class="stamp ${w[t]}">${D(n.partner.tags[w[t]])}</span><small>${D(e.status)}</small></td>
            <td class="tm" data-h="${D(n.partner.cols[4])}">${D(e.terms)}</td></tr>`).join(``)}
          </tbody>
        </table>
      </div>
    </div>
    <div class="partner-low">
      <figure class="fig">
        <div class="fig-img" dir="ltr">
          <img src="/home-img/fig-1600.webp" srcset="${j(C.fig.base,[800,1600])}" sizes="(min-width: 1000px) 60vw, 100vw" width="${C.fig.w}" height="${C.fig.h}" alt="" loading="lazy" decoding="async">
          ${[`arch`,`fence`,`car`].map((e,t)=>`<span class="call${E[e][2]?` flip`:``}" style="left:${E[e][0]}%;top:${E[e][1]}%"><b class="num">${t+1}</b><span>${D(e===`arch`?n.partner.callArch:e===`fence`?n.partner.callFence:n.partner.callCar)}</span></span>`).join(``)}
        </div>
        <figcaption><ol class="legend">${[n.partner.callArch,n.partner.callFence,n.partner.callCar].map((e,t)=>`<li><b class="num">${t+1}</b>${D(e)}</li>`).join(``)}</ol>${D(n.partner.figCap.replace(`{theme}`,N(e,C.fig.biome)))}</figcaption>
      </figure>
      <div class="rules">
        <h3>${D(n.partner.rulesTitle)}</h3>
        <ol>${n.partner.rules.map((e,t)=>`<li><span class="num">§${t+1}</span>${D(e)}</li>`).join(``)}</ol>
        <a class="btn btn-ink" href="${A(n.contact.routes[0][2])}"><span>${D(n.partner.cta)}</span></a>
      </div>
    </div>
  </div>
</section>

<section class="contact ink" id="contact" aria-labelledby="contact-h">
  ${f(`tread-top`)}
  <div class="wrap contact-grid">
    <header>
      <p class="kicker kicker-light"><span class="secno">06</span>${D(n.contact.kicker)}</p>
      <h2 id="contact-h">${D(n.contact.title)}</h2>
      <p class="lede">${D(n.contact.body)}</p>
      <p class="addr"><a href="mailto:${u}" id="addr">${u}</a></p>
      <button type="button" class="copy" id="copy" data-copied="${D(n.contact.copied)}" data-label="${D(n.contact.copy)}">${D(n.contact.copy)}</button>
      <span class="sr" id="copy-status" aria-live="polite"></span>
    </header>
    <ul class="routes">
      ${n.contact.routes.map(([e,t,r],i)=>`<li><a href="${A(r)}" data-route="${T[i]}"><span class="r-no num">${k(i+1)}</span><span class="r-l">${D(e)}</span><span class="r-n">${D(t)}</span><span class="r-go">${D(n.contact.write)}<i aria-hidden="true"></i></span></a></li>`).join(``)}
    </ul>
  </div>
</section>
</main>

<footer class="foot">
  <div class="wrap foot-grid">
    <a class="foot-logo" dir="ltr" href="/" aria-label="${D(n.foot.play)}">${t({idPrefix:`lgf`})}</a>
    <p class="made">${D(n.foot.made)}<br><span>${D(n.foot.langs)}</span><br><a class="foot-legal" href="${i.privacy}">${D(n.foot.privacy)}</a> · <a class="foot-legal" href="${i.terms}">${D(n.foot.terms)}</a> · <a class="foot-legal" href="${v(r.code)}"${c}>${D(l.guide)}</a> · <a class="foot-legal" href="${_(s,`about`)}"${c}>${D(l.about)}</a> · <a class="foot-legal" href="${_(s,`contact`)}"${c}>${D(l.contact)}</a></p>
    <div class="foot-act"><a class="btn-line light" href="/">${D(n.foot.play)}<i aria-hidden="true"></i></a>${F(`lang-foot`,n.langName,o,I(),!0)}</div>
    <p class="copy-y num">© ${e.today.slice(0,4)} SKIDRUN · skid.run</p>
  </div>
</footer>`}export{l as _,L as a,s as b,m as c,g as d,_ as f,c as g,f as h,k as i,b as l,d as m,z as n,R as o,u as p,F as r,x as s,D as t,h as u,a as v,o as y};