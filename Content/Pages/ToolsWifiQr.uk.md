---
title: "Безкоштовний генератор QR-коду для Wi-Fi: поділись мережею без пароля"
slug: "tools/wifi-qr-code-generator"
description: "Зроби безкоштовний QR-код, який підключає до твоєї мережі Wi-Fi одним скануванням, на iPhone та Android. Пароль вводити не треба. Завантаж код у форматі SVG або PNG і надрукуй для дому, кав'ярні чи офісу."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Генератор QR-коду для Wi-Fi

Введи назву мережі й пароль і отримай QR-код, який гості сканують камерою, щоб підключитися: нічого не треба вводити й не треба диктувати пароль по літерах. Це безкоштовно, і пароль ніколи не залишає твій браузер.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">Назва мережі (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">Пароль</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="Пароль" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">Захист</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA, WPA2 або WPA3 (більшість мереж)</option>
<option value="wep">WEP (старі роутери)</option>
<option value="open">Без захисту (відкрита мережа)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> Мережа прихована</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Введи назву своєї мережі Wi-Fi.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Завантажити SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Завантажити PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Як гості підключаються

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>Навести камеру</h3>
<p>І на iPhone, і на Android вбудована камера розпізнає код Wi-Fi. Додатковий застосунок не потрібен.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>Натиснути «Підключитися»</h3>
<p>Телефон показує назву мережі й кнопку підключення. Одне натискання, і гість у мережі, навіть не побачивши й не ввівши пароль.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>Надрукувати там, де питають</h3>
<p>Біля роутера, на холодильнику, на столику в кав'ярні чи в переговорній. Для друку бери SVG: він лишається чітким за будь-якого розміру.</p>
</article>

</div>

</section>

<section class="page-section">

## Ще швидше: NFC-мітка з Wi-Fi

QR-коду потрібна камера, а NFC-мітці лише дотик: телефони на Android пропонують підключитися до мережі, щойно торкнуться мітки. Приклей наліпку поруч із QR-кодом, і кожен гість вибере спосіб, який підходить його телефону. Типова домашня мережа займає близько 100 байтів, тож вистачить маленької NTAG213; [калькулятор пам'яті мітки](/uk/tools/nfc-tag-size-calculator/) порахує для твоєї.

Безкоштовний застосунок NFC.cool [записує мережі Wi-Fi на NFC-мітки](/uk/features/nfc-reader-writer/) на iPhone та Android, а його [QR-студія](/uk/features/qr-scanner/) перетворить цей код на твій власний, у твоїх кольорах і з логотипом посередині. На Android записати мітку з Wi-Fi можна й просто в Chrome за допомогою мого [NFC-зчитувача онлайн](/uk/online-nfc-reader/).

</section>

<section class="page-hero nfc-reader-cta">

## Wi-Fi дотиком або скануванням

Запиши Wi-Fi на NFC-мітку або створи QR-код зі своїм логотипом і кольорами в безкоштовному застосунку NFC.cool.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-uk&mt=8" class="landing-store-button is-apple" aria-label="Завантажити в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Завантажити NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-uk" class="landing-store-button is-google" aria-label="Завантажити в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Завантажити NFC.cool у Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Часті питання про QR-код для Wi-Fi</h2>

<details class="faq-item">
<summary>Чи працюють QR-коди Wi-Fi на iPhone?</summary>
<p>Так. Камера iPhone читає QR-коди Wi-Fi ще з iOS 11, а телефони на Android читають їх камерою або через Google Lens. Гостям досить навести камеру й натиснути «Підключитися».</p>
</details>

<details class="faq-item">
<summary>Чи безпечно класти пароль від Wi-Fi у QR-код?</summary>
<p>Код зберігає пароль відкритим текстом, тож підключитися може кожен, хто його відсканує, так само як кожен, хто прочитає пароль на папірці. Вішай код там, де повісив би папірець, а для відвідувачів увімкни гостьову мережу, якщо роутер це вміє.</p>
</details>

<details class="faq-item">
<summary>Що буде, якщо змінити пароль від Wi-Fi?</summary>
<p>Старий код перестане працювати, бо пароль зашитий у нього. Зроби тут новий код і надрукуй його знову. <a href="/uk/blog/nfc-tags-beginners-guide/">NFC-мітку</a> натомість можна перезаписати, а не передруковувати.</p>
</details>

<details class="faq-item">
<summary>Мій пароль кудись надсилається?</summary>
<p>Ні. Код створюється в браузері, і нічого з того, що ти вводиш, не вивантажується й не зберігається.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"wifi.empty": "Введи назву своєї мережі Wi-Fi.",
"wifi.label": "QR-код для підключення до мережі Wi-Fi {ssid}",
"qr.size": "Байтів даних: {b}, QR-код {m} x {m}.",
"qr.dense": "Код вийшов щільним. Друкуй його щонайменше 3 см завширшки.",
"qr.tooLong": "Стільки не поміститься в один QR-код. Скороти текст або виклади його на вебсторінку й зроби код із посиланням на неї."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
