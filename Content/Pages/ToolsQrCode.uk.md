---
title: "Безкоштовний генератор QR-кодів: без реєстрації й без терміну дії"
slug: "tools/qr-code-generator"
description: "Зроби безкоштовний QR-код для будь-якого посилання чи тексту у своїх кольорах і завантаж його у форматі SVG або PNG. Без реєстрації й без стеження, а код не перестане працювати, бо веде просто на твоє посилання."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Генератор QR-кодів

Встав посилання або введи текст і отримай QR-код, який можна одразу надрукувати чи надіслати. Безкоштовно, без облікового запису, і код працюватиме завжди: у ньому зберігається саме посилання, а не переадресація через чужий сервер.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">Посилання або текст</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">Рівень корекції помилок</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">Низький: найменший код, для екранів</option>
<option value="M" selected>Середній: підійде майже для будь-якого друку</option>
<option value="Q">Високий: для нерівних поверхонь і вулиці</option>
<option value="H">Найвищий: витримає подряпини й бруд</option>
</select>
<p class="tool-fieldset-title">Колір коду</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="Колір коду"/></div>
<p class="tool-fieldset-title">Колір фону</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="Колір фону"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Введи посилання або текст.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Завантажити SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Завантажити PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Код, який сканується з першого разу

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>Коротке посилання</h3>
<p>Кожен символ додає в код крапок. З коротким посиланням модулі виходять великими, і телефон розпізнає код здалеку й за поганого освітлення.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>Темне на світлому</h3>
<p>Підійде будь-який колір, якщо код помітно темніший за фон. Світлий код на темному фоні збиває з пантелику багато сканерів, тому інструмент про це попередить.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Друкуй досить великим</h3>
<p>Якщо код сканують з відстані витягнутої руки, роби його щонайменше 2 см, а на кожні 10 см відстані додавай ще 1 см. SVG лишається чітким за будь-якого розміру.</p>
</article>

</div>

</section>

<section class="page-section">

## Чому цей код не перестане працювати

Багато сайтів із QR-кодами роблять «динамічний» код: у ньому їхнє коротке посилання, яке переадресовує на твоє. Так вони рахують сканування, але так само можуть і вимкнути код, коли скінчиться пробний період або підписка. Саме так уже перестали працювати надруковані меню, листівки й упаковки.

Код, який ти робиш тут, статичний. Він зберігає саме посилання чи текст, тому працює без цього сайту, без облікового запису й без мене. Зворотний бік: щоб змінити адресу, доведеться зробити новий код. Якщо згодом захочеш змінювати, куди веде вже надрукований код, зроби його для сторінки, якою керуєш сам, і змінюй ту сторінку.

Хочеш код у фірмових кольорах і з логотипом посередині? З цим упорається [QR-студія](/uk/features/qr-scanner/) в безкоштовному застосунку NFC.cool, а ще застосунок сканує будь-які QR-коди й [штрихкоди](/uk/tools/barcode-generator/). Для Wi-Fi і контактів є окремі інструменти: [генератор QR-коду для Wi-Fi](/uk/tools/wifi-qr-code-generator/) і [генератор QR-коду для візитівки](/uk/tools/business-card-qr-code-generator/). А можна обійтися взагалі без камери: [NFC-мітка](/uk/blog/nfc-tags-beginners-guide/) відкриває те саме посилання одним дотиком.

</section>

<section class="page-hero nfc-reader-cta">

## Скануй і створюй QR-коди

Скануй будь-які QR-коди й штрихкоди та створюй коди зі своїм логотипом і кольорами в безкоштовному застосунку NFC.cool.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-uk&mt=8" class="landing-store-button is-apple" aria-label="Завантажити в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Завантажити NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-uk" class="landing-store-button is-google" aria-label="Завантажити в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Завантажити NFC.cool у Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Часті питання про генератор QR-кодів</h2>

<details class="faq-item">
<summary>Цей генератор QR-кодів справді безкоштовний?</summary>
<p>Так. Без облікового запису, без водяного знака, без обмеження на кількість кодів і без платного тарифу. Коди належать тобі, тож використовуй їх будь-де, зокрема на товарах, які продаєш.</p>
</details>

<details class="faq-item">
<summary>Чи мають QR-коди термін дії?</summary>
<p>Ні. Код зберігає посилання чи текст напряму, без переадресації, тому працює, доки працює посилання в ньому.</p>
</details>

<details class="faq-item">
<summary>Чи можна змінити посилання, коли код уже надруковано?</summary>
<p>У самому коді ні: статичний код зберігає посилання, з яким його створили. Якщо адреса може змінитися, зроби код для сторінки на своєму сайті й оновлюй цю сторінку, коли потрібно.</p>
</details>

<details class="faq-item">
<summary>Який рівень корекції помилок вибрати?</summary>
<p>Для більшості друку підходить середній. Високий або найвищий вибирай для кодів на нерівних поверхнях, на вулиці чи з логотипом поверх центру, але код тоді стане щільнішим. Низький дає найменший код і годиться для екрана.</p>
</details>

<details class="faq-item">
<summary>SVG чи PNG?</summary>
<p>SVG для друку й графічних редакторів, бо він лишається чітким за будь-якого розміру. PNG для документів, презентацій, повідомлень і всюди, де потрібна картинка; його ширина 1200 пікселів.</p>
</details>

<details class="faq-item">
<summary>Ти бачиш, що я вводжу в код?</summary>
<p>Ні. Код створюється в браузері, і нічого з того, що ти вводиш, не вивантажується, не зберігається й не рахується.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"qrgen.empty": "Введи посилання або текст.",
"qrgen.link": "Під час сканування відкриє {url}.",
"qrgen.text": "Під час сканування покаже цей текст.",
"qrgen.dense": "Код вийшов щільним. Друкуй його щонайменше 3 см завширшки або візьми коротше посилання.",
"qrgen.low": "Ці два кольори надто схожі, і деякі камери не прочитають код. Зроби код темнішим або фон світлішим.",
"qrgen.inverted": "Світлий код на темному фоні багато телефонів не сканують. Поміняй кольори місцями.",
"qrgen.label": "QR-код: {text}",
"qr.size": "Байтів даних: {b}, QR-код {m} x {m}.",
"qr.tooLong": "Стільки не поміститься в один QR-код. Скороти текст або виклади його на вебсторінку й зроби код із посиланням на неї."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
