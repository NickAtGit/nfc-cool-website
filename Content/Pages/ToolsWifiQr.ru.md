---
title: "Бесплатный генератор QR-кода для Wi-Fi: делись сетью без пароля"
slug: "tools/wifi-qr-code-generator"
description: "Сделай бесплатный QR-код, который подключает к твоей сети Wi-Fi одним сканированием на iPhone и Android. Пароль вводить не нужно. Скачай его в SVG или PNG и распечатай для дома, кафе или офиса."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Генератор QR-кода для Wi-Fi

Введи имя сети и пароль и получи QR-код: гости сканируют его камерой и подключаются, ничего не вводя и не диктуя пароль по буквам. Бесплатно, и пароль не покидает браузер.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">Имя сети (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">Пароль</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="Пароль" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">Защита</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA, WPA2 или WPA3 (большинство сетей)</option>
<option value="wep">WEP (старые роутеры)</option>
<option value="open">Нет (открытая сеть)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> Скрытая сеть</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Введи имя своей сети Wi-Fi.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Скачать SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Скачать PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Как подключаются гости

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>Навести камеру</h3>
<p>И на iPhone, и на Android встроенная камера распознаёт код Wi-Fi. Дополнительное приложение не нужно.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>Нажать «Подключиться»</h3>
<p>Телефон показывает имя сети и кнопку «Подключиться». Одно нажатие, и гость в сети, ни разу не увидев и не набрав пароль.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>Повесить там, где спрашивают</h3>
<p>Рядом с роутером, на холодильнике, на столике в кафе или в переговорке. Для печати бери SVG: он остаётся чётким при любом размере.</p>
</article>

</div>

</section>

<section class="page-section">

## Ещё быстрее: NFC-метка с Wi-Fi

Для QR-кода нужна камера, а для NFC-метки хватит касания: телефоны на Android предлагают подключиться к сети, как только их поднесут к метке. Наклей стикер рядом с QR-кодом, и каждый гость выберет способ, который работает на его телефоне. Обычная домашняя сеть занимает около 100 байт, так что хватит маленького NTAG213, а для твоей сети это покажет [калькулятор памяти метки](/ru/tools/nfc-tag-size-calculator/).

Бесплатное приложение NFC.cool [записывает сети Wi-Fi на NFC-метки](/ru/features/nfc-reader-writer/) на iPhone и Android, а его [студия QR-кодов](/ru/features/qr-scanner/) перекрасит этот код в твои цвета и поставит в центр логотип. На Android метку с Wi-Fi можно записать и прямо в Chrome моим [NFC-считывателем онлайн](/ru/online-nfc-reader/).

</section>

<section class="page-hero nfc-reader-cta">

## Wi-Fi касанием или сканированием

Запиши Wi-Fi на NFC-метку или собери QR-код со своим логотипом и цветами в бесплатном приложении NFC.cool.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-ru&mt=8" class="landing-store-button is-apple" aria-label="Скачать в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Скачать NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-ru" class="landing-store-button is-google" aria-label="Скачать в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Скачать NFC.cool в Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Частые вопросы о QR-коде для Wi-Fi</h2>

<details class="faq-item">
<summary>Работают ли QR-коды Wi-Fi на iPhone?</summary>
<p>Да. Камера iPhone читает QR-коды Wi-Fi начиная с iOS 11, а телефоны на Android читают их камерой или через Google Lens. Гости наводят камеру и нажимают «Подключиться».</p>
</details>

<details class="faq-item">
<summary>Безопасно ли хранить пароль от Wi-Fi в QR-коде?</summary>
<p>Код хранит пароль открытым текстом, поэтому подключиться может любой, кто его отсканирует, точно так же, как любой, кто прочитает пароль на записке. Вешай код туда, куда повесил бы записку, а для гостей используй гостевую сеть, если роутер её поддерживает.</p>
</details>

<details class="faq-item">
<summary>Что будет, если я сменю пароль от Wi-Fi?</summary>
<p>Старый код перестанет работать, потому что пароль хранится внутри него. Сделай здесь новый код и распечатай его заново. А <a href="/ru/blog/nfc-tags-beginners-guide/">NFC-метку</a> не нужно перепечатывать, её можно просто перезаписать.</p>
</details>

<details class="faq-item">
<summary>Пароль куда-то отправляется?</summary>
<p>Нет. Код создаётся в браузере, и ничего из введённого не загружается и не сохраняется.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"wifi.empty": "Введи имя своей сети Wi-Fi.",
"wifi.label": "QR-код для подключения к сети Wi-Fi {ssid}",
"qr.size": "Объём данных в байтах: {b}, QR-код {m} × {m}.",
"qr.dense": "Код получился плотным. Печатай его шириной не меньше 3 см.",
"qr.tooLong": "Столько не поместится в один QR-код. Сократи текст или выложи его на веб-страницу и сделай код со ссылкой на неё."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
