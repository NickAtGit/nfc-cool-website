---
title: "Бесплатный генератор QR-кода для визитки (vCard QR)"
slug: "tools/business-card-qr-code-generator"
description: "Сделай бесплатный QR-код vCard для визитки. Любой, кто его отсканирует, одним нажатием сохранит в контакты твоё имя, телефон, почту и компанию. Скачай в SVG или PNG, без регистрации."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Генератор QR-кода для визитки

Введи свои данные и получи QR-код, который сохраняет тебя как контакт: человек сканирует его, нажимает один раз, и имя, номер и почта уже в его телефоне. Бесплатно, без регистрации, и данные не покидают браузер.

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="Имя" aria-label="Имя" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="Фамилия" aria-label="Фамилия" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="Должность" aria-label="Должность" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Компания" aria-label="Компания" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="Мобильный телефон" aria-label="Мобильный телефон" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="Рабочий телефон" aria-label="Рабочий телефон"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="Почта" aria-label="Почта" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="Сайт" aria-label="Сайт" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">Адрес (необязательно)</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="Улица" aria-label="Улица" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="Индекс" aria-label="Индекс" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="Город" aria-label="Город" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="Страна" aria-label="Страна" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Добавь хотя бы имя или фамилию.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Скачать SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Скачать PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Как напечатать код на визитке

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>Для печати бери SVG</h3>
<p>SVG хранит векторную графику, поэтому остаётся чётким при любом размере. Отправь его в типографию или перетащи в Canva, Illustrator или InDesign. PNG шириной 1200 пикселей подойдёт для слайдов, писем и сайтов.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>Не печатай слишком мелко</h3>
<p>Ширина кода должна быть не меньше 2 см, а если полей заполнено много, то 3 см: каждое лишнее поле делает код плотнее. Оставь вокруг него белую рамку: сканерам нужна эта свободная зона.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Отсканируй перед печатью</h3>
<p>Наведи камеру телефона на экран и проверь, что она предлагает добавить контакт с правильными данными. Проверка займёт секунду, а коробка перепечатанных визиток обойдётся куда дороже.</p>
</article>

</div>

</section>

<section class="page-section">

## В чём подвох QR-кода vCard

В QR-коде vCard хранятся сами данные, поэтому изменить его нельзя. Новый номер, новая работа, новая почта, и каждая напечатанная визитка устарела, а исправить это можно только перепечаткой. <a href="/ru/tools/business-card-cost-calculator/">Калькулятор стоимости визиток</a> покажет, во что такие перепечатки обходятся команде.

Поэтому я сделал визитку другого рода. В моём приложении **NFC.cool Business Card** QR-код и NFC-карта ведут на цифровую визитку, а не хранят её копию. Если что-то поменялось, исправляешь визитку один раз, и каждый QR-код и каждая метка, которые ты когда-либо раздал, показывают новые данные. Сохранить тебя в контакты по-прежнему можно одним нажатием, и это входит в бесплатный тариф.

<div class="tap-cta-buttons">
<a href="/ru/business-card/" class="landing-cta-button">Посмотреть приложение Business Card</a>
<a href="/ru/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">NFC или QR-код?</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## QR-код, который не устаревает

Создай бесплатную цифровую визитку на iPhone или Android. Делись ею через QR-код, касанием NFC или ссылкой и меняй её когда захочешь.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-ru&mt=8" class="landing-store-button is-apple" aria-label="Скачать в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Скачать NFC.cool Business Card в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-ru" class="landing-store-button is-google" aria-label="Скачать в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Скачать NFC.cool Business Card в Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Частые вопросы о QR-коде для визитки</h2>

<details class="faq-item">
<summary>Что происходит, когда кто-то сканирует QR-код?</summary>
<p>Камера на iPhone и Android распознаёт карточку контакта и предлагает её добавить. Одно нажатие, и имя, номера телефонов, почта, компания и сайт сохранены в контактах. Ни приложение, ни интернет для этого не нужны.</p>
</details>

<details class="faq-item">
<summary>У QR-кода есть срок действия?</summary>
<p>Нет. Данные хранятся в самом коде, поэтому он работает всегда, без аккаунта и без сервера. Обратная сторона в том, что обновить его нельзя: если данные поменялись, придётся сделать новый.</p>
</details>

<details class="faq-item">
<summary>Какой формат скачать?</summary>
<p>SVG для всего, что печатается: это вектор, и он остаётся чётким при любом размере. PNG для презентаций, писем и сайтов.</p>
</details>

<details class="faq-item">
<summary>Можно добавить в QR-код логотип?</summary>
<p>В этот нет: код остаётся простым, чтобы его можно было отсканировать с маленькой визитки. <a href="/ru/business-card/">Цифровая визитка</a> показывает логотип и цвета, когда её открывают, а её QR-код остаётся компактным, потому что в нём хранится только ссылка.</p>
</details>

<details class="faq-item">
<summary>Это правда бесплатно?</summary>
<p>Да, без регистрации, без водяного знака и без ограничений. Код создаётся в браузере, и данные никуда не загружаются.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"qr.empty": "Добавь хотя бы имя или фамилию.",
"qr.size": "Объём данных в байтах: {b}, QR-код {m} × {m}.",
"qr.dense": "Код получился плотным. Печатай его шириной не меньше 3 см или убери адрес и заметку.",
"qr.label": "QR-код с контактом: {name}",
"qr.tooLong": "Столько не поместится в один QR-код. Сократи текст или выложи его на веб-страницу и сделай код со ссылкой на неё."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
