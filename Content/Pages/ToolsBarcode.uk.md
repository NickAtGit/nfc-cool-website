---
title: "Безкоштовний генератор штрихкодів: 90 типів, від EAN-13 до Data Matrix"
slug: "tools/barcode-generator"
description: "Зроби безкоштовний штрихкод будь-якого з 90 типів: EAN-13, UPC-A, Code 128, Code 39, ITF-14, GS1-128, ISBN, Data Matrix, PDF417, Aztec, поштові коди та інші. Завантаж його у форматі SVG або PNG. Без реєстрації, нічого не вивантажується."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Генератор штрихкодів

Вибери один із 90 типів штрихкоду, введи номер чи текст і завантаж штрихкод, який сканується: для товарів, транспортних і складських етикеток, а ще 2D-коди й поштові коди. До номерів товарів контрольна цифра додається сама. Безкоштовно, без облікового запису, і ніщо з того, що ти вводиш, не залишає браузер.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">Тип штрихкоду</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="Роздрібні товари">
<option value="ean13" data-kind="linear" data-example="400638133393" selected>EAN-13</option>
<option value="upca" data-kind="linear" data-example="03600029145">UPC-A</option>
<option value="ean8" data-kind="linear" data-example="9638507">EAN-8</option>
<option value="upce" data-kind="linear" data-example="0123456">UPC-E</option>
<option value="isbn" data-kind="linear" data-example="978-1-56581-231-4">ISBN</option>
<option value="issn" data-kind="linear" data-example="0311-175X 00">ISSN</option>
<option value="ismn" data-kind="linear" data-example="979-0-2605-3211-3">ISMN</option>
<option value="ean5" data-kind="linear" data-example="90200">EAN-5 (add-on)</option>
<option value="ean2" data-kind="linear" data-example="05">EAN-2 (add-on)</option>
<option value="databaromni" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Omnidirectional</option>
<option value="databarstacked" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked</option>
<option value="databarstackedomni" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked Omnidirectional</option>
<option value="databartruncated" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Truncated</option>
<option value="databarlimited" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Limited</option>
<option value="databarexpanded" data-kind="linear" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded</option>
<option value="databarexpandedstacked" data-kind="postal" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded Stacked</option>
</optgroup>
<optgroup label="Доставка й логістика">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="Етикетки, склад і виробництво">
<option value="code128" data-kind="linear" data-example="SHELF-A12-0042">Code 128</option>
<option value="code39" data-kind="linear" data-example="ASSET-0042">Code 39</option>
<option value="code39ext" data-kind="linear" data-example="Asset-42">Code 39 Extended</option>
<option value="code93" data-kind="linear" data-example="TEST93" data-options="includecheck=true">Code 93</option>
<option value="code93ext" data-kind="linear" data-example="Test-93" data-options="includecheck=true">Code 93 Extended</option>
<option value="rationalizedCodabar" data-kind="linear" data-example="A0123456789B">Codabar</option>
<option value="code11" data-kind="linear" data-example="0123456789" data-options="includecheck=true">Code 11</option>
<option value="msi" data-kind="linear" data-example="0123456709" data-options="includecheck=true">MSI Plessey</option>
<option value="plessey" data-kind="linear" data-example="01234ABCD">Plessey</option>
<option value="telepen" data-kind="linear" data-example="Telepen">Telepen</option>
<option value="telepennumeric" data-kind="linear" data-example="01234567">Telepen Numeric</option>
<option value="code2of5" data-kind="linear" data-example="0123456789">Standard 2 of 5</option>
<option value="industrial2of5" data-kind="linear" data-example="0123456789">Industrial 2 of 5</option>
<option value="iata2of5" data-kind="linear" data-example="0123456789">IATA 2 of 5</option>
<option value="matrix2of5" data-kind="linear" data-example="0123456789">Matrix 2 of 5</option>
<option value="coop2of5" data-kind="linear" data-example="0123456789">COOP 2 of 5</option>
<option value="datalogic2of5" data-kind="linear" data-example="0123456789">Datalogic 2 of 5</option>
<option value="bc412" data-kind="linear" data-example="BC412SEMI">BC412</option>
<option value="channelcode" data-kind="linear" data-example="3493">Channel Code</option>
<option value="posicode" data-kind="linear" data-example="ABC123">PosiCode</option>
</optgroup>
<optgroup label="Медицина">
<option value="pharmacode" data-kind="postal" data-example="117480">Pharmacode</option>
<option value="pharmacode2" data-kind="postal" data-example="117480">Two-track Pharmacode</option>
<option value="code32" data-kind="linear" data-example="01234567">Italian Pharmacode (Code 32)</option>
<option value="pzn" data-kind="linear" data-example="123456">PZN (Pharmazentralnummer)</option>
<option value="hibccode128" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 128</option>
<option value="hibccode39" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 39</option>
<option value="hibcdatamatrix" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix</option>
<option value="hibcdatamatrixrectangular" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix Rectangular</option>
<option value="hibcqrcode" data-kind="2d" data-example="A123BJC5D6E71">HIBC QR Code</option>
<option value="hibcpdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC PDF417</option>
<option value="hibcmicropdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC MicroPDF417</option>
<option value="hibcazteccode" data-kind="2d" data-example="A123BJC5D6E71">HIBC Aztec Code</option>
<option value="hibccodablockf" data-kind="2d" data-example="A123BJC5D6E71">HIBC Codablock F</option>
</optgroup>
<optgroup label="2D-коди">
<option value="qrcode" data-kind="2d" data-example="https://nfc.cool">QR Code</option>
<option value="microqrcode" data-kind="2d" data-example="1234">Micro QR Code</option>
<option value="rectangularmicroqrcode" data-kind="2d" data-example="1234" data-options="version=R13x77">rMQR (Rectangular Micro QR)</option>
<option value="datamatrix" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix</option>
<option value="datamatrixrectangular" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular</option>
<option value="datamatrixrectangularextension" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular Extension (DMRE)</option>
<option value="pdf417" data-kind="2d" data-example="Hello from NFC.cool">PDF417</option>
<option value="pdf417compact" data-kind="2d" data-example="Hello from NFC.cool">Compact PDF417</option>
<option value="micropdf417" data-kind="2d" data-example="Hello from NFC.cool">MicroPDF417</option>
<option value="azteccode" data-kind="2d" data-example="Hello from NFC.cool">Aztec Code</option>
<option value="azteccodecompact" data-kind="2d" data-example="1234">Compact Aztec Code</option>
<option value="aztecrune" data-kind="2d" data-example="25">Aztec Rune</option>
<option value="maxicode" data-kind="2d" data-example="Hello from NFC.cool">MaxiCode</option>
<option value="dotcode" data-kind="2d" data-example="Hello from NFC.cool">DotCode</option>
<option value="hanxin" data-kind="2d" data-example="Hello from NFC.cool">Han Xin</option>
<option value="codeone" data-kind="2d" data-example="Hello from NFC.cool">Code One</option>
<option value="ultracode" data-kind="2d" data-example="Hello from NFC.cool">Ultracode</option>
<option value="code16k" data-kind="2d" data-example="Hello from NFC.cool">Code 16K</option>
<option value="code49" data-kind="2d" data-example="HELLO 49">Code 49</option>
<option value="codablockf" data-kind="2d" data-example="Hello from NFC.cool">Codablock F</option>
<option value="gs1datamatrix" data-kind="2d" data-example="(01)09521234543213(17)280101(10)ABC123">GS1 DataMatrix</option>
<option value="gs1datamatrixrectangular" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DataMatrix Rectangular</option>
<option value="gs1qrcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 QR Code</option>
<option value="gs1dotcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DotCode</option>
<option value="gs1dldatamatrix" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link Data Matrix</option>
<option value="gs1dlqrcode" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link QR Code</option>
</optgroup>
<optgroup label="Пошта">
<option value="onecode" data-kind="postal" data-example="0123456709498765432101234567891">USPS Intelligent Mail</option>
<option value="postnet" data-kind="postal" data-example="01234">USPS POSTNET</option>
<option value="planet" data-kind="postal" data-example="01234567890">USPS PLANET</option>
<option value="royalmail" data-kind="postal" data-example="LE28HS9Z">Royal Mail 4-State (RM4SCC)</option>
<option value="kix" data-kind="postal" data-example="1231FZ13XHS">PostNL KIX</option>
<option value="japanpost" data-kind="postal" data-example="6540123789-A-K-Z">Japan Post</option>
<option value="auspost" data-kind="postal" data-example="5956439111ABA 9">Australia Post</option>
<option value="daft" data-kind="postal" data-example="FADT">DAFT</option>
</optgroup>
</select>
<label class="tool-label tool-label-spaced" for="bg-value">Номер або текст</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> Показувати текст під штрихами</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>Введи номер або текст для штрихкоду, наприклад 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>Завантажити SVG</button>
<button type="button" class="landing-cta-button" data-bc-png>Завантажити PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Який штрихкод мені потрібен?

<div class="table-scroll">

| Тип | Що містить | Для чого |
| --- | --- | --- |
| EAN-13 | 12 цифр і контрольна цифра | Товари в магазинах по всьому світу |
| UPC-A | 11 цифр і контрольна цифра | Товари в магазинах США та Канади |
| EAN-8, UPC-E | 7 або 6 цифр і контрольна цифра | Маленькі упаковки, на які не вміщається повнорозмірний код |
| ISBN, ISSN, ISMN | Номер книжки, журналу чи нотного видання | Книжки, журнали й ноти |
| GS1-128, ITF-14, SSCC-18 | Номери товарів, партії, дати, номери відправлень | Коробки, палети й транспортні етикетки |
| Code 128 | Літери, цифри й символи | Складські й полицеві етикетки, серійні номери, усе для внутрішнього обліку |
| Code 39 | Великі літери, цифри й кілька символів | Старі системи, бейджі, інвентарні бирки |
| QR Code, Data Matrix | До кількох тисяч символів | Посилання, квитки й крихітні коди на деталях та упаковці |
| PDF417, Aztec | Приблизно до тисячі символів | Посадкові талони, посвідчення, квитки на потяг |

</div>

Ще в меню є GS1 DataBar для свіжих продуктів, Codabar для бібліотек і банків крові, аптечні коди (Pharmacode, PZN, Code 32), коди HIBC для медичних виробів і коди, які поштові служби друкують на листах, як-от USPS Intelligent Mail, Royal Mail і Japan Post. Коли вибираєш тип, він одразу показує приклад того, що в нього вводити.

Щоб продавати товар у магазинах, номер EAN чи UPC треба отримати в GS1, організації, яка видає номери товарів, через зареєстрований на тебе префікс компанії. Вигаданий номер може належати чужому товару, а торговельні мережі це перевіряють. Для власного складу, полиць, майна й заходів підійде будь-який номер чи текст у Code 128: він має щось означати лише для твоєї власної системи.

</section>

<section class="page-section">

## Як надрукувати штрихкод, щоб він сканувався

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>Залиш білі поля</h3>
<p>Порожнє місце навколо коду теж належить до нього. За ним сканер знаходить, де код починається, тому ніколи не обрізай поля й не друкуй текст впритул до штрихів.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Масштабуй, а не розтягуй</h3>
<p>Змінюй розмір штрихкоду пропорційно. Якщо розтягнути лише ширину, зміниться співвідношення тонких і товстих штрихів, і сканер перестане його читати. Стандартна ширина EAN-13 становить 37 мм.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Перевір перед тиражем</h3>
<p>Надрукуй один примірник і відскануй його телефоном, перш ніж замовляти тисячу. Найнадійніше чорне на білому, а червоних штрихів багато лазерних сканерів просто не бачать.</p>
</article>

</div>

</section>

<section class="page-section">

## Скануй штрихкоди телефоном

У безкоштовному застосунку NFC.cool є [сканер штрихкодів](/uk/features/barcode-scanner/): він читає EAN, UPC, Code 128, Code 39, ITF, Codabar, PDF417, Aztec, Data Matrix та інші, сканує коди один за одним у пакетному режимі для інвентаризації й уміє шукати товар за номером. Потрібен код із посиланням? Скористайся [генератором QR-кодів](/uk/tools/qr-code-generator/): він створений саме для цього й дає вибрати кольори.

</section>

<section class="page-hero nfc-reader-cta">

## Скануй будь-які штрихкоди

Скануй штрихкоди й QR-коди по одному або цілу полицю поспіль у безкоштовному застосунку NFC.cool.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-uk&mt=8" class="landing-store-button is-apple" aria-label="Завантажити в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Завантажити NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-uk" class="landing-store-button is-google" aria-label="Завантажити в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Завантажити NFC.cool у Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Часті питання про генератор штрихкодів</h2>

<details class="faq-item">
<summary>Які типи штрихкодів можна зробити?</summary>
<p>90 типів: роздрібні (EAN, UPC, ISBN, GS1 DataBar), логістичні (GS1-128, ITF-14, SSCC-18), універсальні (Code 128, Code 39, Code 93, Codabar, 2 of 5 та інші), медичні, 2D-коди (QR Code, Data Matrix, PDF417, Aztec, MaxiCode, DotCode, Han Xin) і поштові коди США, Великої Британії, Нідерландів, Японії та Австралії.</p>
</details>

<details class="faq-item">
<summary>Що таке контрольна цифра?</summary>
<p>Так називають останню цифру номера EAN, UPC або ITF-14. Її обчислюють з інших цифр, і за нею сканер помічає, якщо неправильно прочитав одну з них. Якщо ввести номер без неї, інструмент її додасть; якщо разом із нею, інструмент її перевірить.</p>
</details>

<details class="faq-item">
<summary>Чи можна ставити ці штрихкоди на товари, які я продаю?</summary>
<p>Зображення штрихкоду можна використовувати будь-де. А от номер важливий: магазини й маркетплейси чекають EAN або UPC, зареєстрований на твою компанію в GS1. Коли такий номер у тебе є, цей інструмент намалює для нього штрихкод.</p>
</details>

<details class="faq-item">
<summary>Як записувати дані GS1?</summary>
<p>Пиши кожен ідентифікатор застосування в дужках, а одразу за ним його значення: (01) для номера товару, (10) для партії, (17) для терміну придатності, наприклад (01)09521234543213(10)ABC123. Типи GS1 показують такий формат у своєму прикладі.</p>
</details>

<details class="faq-item">
<summary>Що вибрати: Code 128 чи Code 39?</summary>
<p>Code 128 для всього нового: він вміщає малі літери й символи та виходить компактнішим. Code 39 вибирай, лише якщо його вимагає стара система чи сканер.</p>
</details>

<details class="faq-item">
<summary>Це безкоштовно? Мої дані кудись надсилаються?</summary>
<p>Безкоштовно, без облікового запису й без обмежень. Штрихкод малюється в браузері, і нічого з того, що ти вводиш, не вивантажується й не зберігається.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bc.empty": "Введи номер або текст для штрихкоду, наприклад {example}",
"bc.ok": "Перш ніж друкувати партію, один раз відскануй його телефоном.",
"bc.err.check": "Контрольна цифра не збігається. Не вводь останню цифру, і правильна додасться сама.",
"bc.err.tooLong": "Стільки не вміщається в {format}. Скороти текст або вибери тип, який вміщає більше.",
"bc.err.gs1": "{format} приймає дані GS1, де кожен ідентифікатор застосування стоїть у дужках, наприклад {example}",
"bc.err.format": "{format} такого не приймає. Ось приклад того, що підходить: {example}",
"bc.label": "{format}: {value}"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
