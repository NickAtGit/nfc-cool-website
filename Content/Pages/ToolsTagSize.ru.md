---
title: "Калькулятор памяти NFC-метки: какая метка мне нужна?"
slug: "tools/nfc-tag-size-calculator"
description: "Бесплатный калькулятор памяти NFC-метки. Введи ссылку, текст, контакт или сеть Wi-Fi и узнай точный размер NDEF в байтах и то, поместится ли это на NTAG213, NTAG215, NTAG216 или другой чип."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Калькулятор памяти NFC-метки

Поместится ли ссылка на NTAG213 или нужен NTAG215? Введи то, что хочешь записать на метку, и я посчитаю точное число байт, которое запишет телефон, вместе со служебным конвертом, а потом покажу все метки, на которые это поместится.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">Что записать на метку</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">Ссылка</option>
<option value="text">Текст</option>
<option value="contact">Карточка контакта (vCard)</option>
<option value="wifi">Сеть Wi-Fi</option>
<option value="phone">Номер телефона</option>
<option value="email">Почта</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="Ссылка"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="Твой текст" aria-label="Текст"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="Имя и фамилия" aria-label="Имя контакта"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Телефон (необязательно)" aria-label="Телефон, необязательно"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Почта (необязательно)" aria-label="Почта, необязательно"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Компания (необязательно)" aria-label="Компания, необязательно"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="Сайт (необязательно)" aria-label="Сайт, необязательно"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="Имя сети (SSID)" aria-label="Имя сети Wi-Fi"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="Пароль" aria-label="Пароль от Wi-Fi"/>
<select class="nfc-reader-select" data-k="security" aria-label="Защита Wi-Fi">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">Открытая (без пароля)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Номер телефона" aria-label="Номер телефона"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Адрес почты" aria-label="Адрес почты"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="Тема (необязательно)" aria-label="Тема письма, необязательно"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>байт</small></p>
<p class="tool-result-note" data-ts-summary>Сообщение NDEF для этой ссылки занимает 20 байт. Оно поместится на любую метку из таблицы ниже.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>Байты для записи (TLV Type 2, hex)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/ru/tools/ndef-decoder/" hidden>Открыть эти байты в декодере NDEF</a></details>
</div>
</div>

</section>

<section class="page-section">

## Сколько помещается на каждую NFC-метку

Вот цифры, которыми пользуется калькулятор, для одной ссылки, которая начинается с `https://`. Область NDEF показывает, сколько места объявляет контейнер возможностей (capability container) чипа, и из этого места вычитается конверт вокруг сообщения: заголовок TLV и маркер конца, а на чипах Type 4 двухбайтовая длина.

<div class="table-scroll">

| Метка | Область NDEF | Символов ссылки после https:// | Работает с iPhone |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48 байт | 40 | да |
| NTAG212 | 128 байт | 115 | да |
| Ultralight EV1 128 B | 128 байт | 120 | да |
| ICODE SLIX | 108 байт | 100 | да |
| NTAG213 | 144 байта | 131 | да |
| NTAG 424 DNA | файл NDEF на 256 байт | 249 | да |
| ICODE SLIX2 | 312 байт | 299 | да |
| NTAG215 | 496 байт | 483 | да |
| NTAG216 | 872 байта | 859 | да |
| DESFire EV3 2K | до 2048 байт | до 2038 | да |

</div>

Почти в любом магазине продаются три чипа: NTAG213, NTAG215 и NTAG216. Если коротко: NTAG213 для ссылки, NTAG215 для карточки контакта, а NTAG216 только тогда, когда на самой метке должен жить большой vCard или длинный текст. Метки, которые покупаю я сам, собраны на странице [рекомендуемых NFC-меток](/ru/affiliate-links/), а если хочешь копнуть глубже, каждый чип разобран в моём [большом руководстве по NFC-меткам](/ru/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-section">

## Как я считаю байты

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>Запись</h3>
<p>Содержимое превращается в запись NDEF: байт флагов, длина типа, длина полезной нагрузки и сам тип, а за ними полезная нагрузка. Ссылка по пути сокращается: <code>https://</code> превращается в один байт префикса.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>Конверт</h3>
<p>На метках NTAG, Ultralight и ICODE сообщение лежит внутри TLV: один байт типа, один байт длины (начиная с 255 байт их три) и маркер конца. На заводском NTAG213 или NTAG212 вдобавок хранится Lock Control TLV длиной 5 байт.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>Вердикт</h3>
<p>Если сообщение вместе с конвертом умещается в область NDEF чипа, значит, оно поместится. По тем же правилам метки записывает моё приложение NFC.cool, так что цифры совпадают с тем, что происходит на настоящей метке.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Запиши это на метку

Нашёл подходящую метку? Бесплатное приложение NFC.cool <a href="/ru/features/nfc-reader-writer/">записывает больше 25 типов данных</a>, от ссылок и контактов до сетей Wi-Fi, на iPhone и Android, а ещё показывает точный чип и свободную память любой метки, которую ты поднесёшь к телефону.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-ru&mt=8" class="landing-store-button is-apple" aria-label="Скачать в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Скачать NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-ru" class="landing-store-button is-google" aria-label="Скачать в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Скачать NFC.cool в Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Частые вопросы о памяти NFC-меток</h2>

<details class="faq-item">
<summary>Сколько символов помещается на NTAG213?</summary>
<p>На заводском NTAG213 помещается 131 символ ссылки после https://. У чипа 144 байта пользовательской памяти, и 13 из них занимают заводской Lock Control TLV, конверт NDEF, заголовок записи и байт префикса. Обычного текста помещается чуть меньше, потому что текстовая запись хранит ещё и код языка.</p>
</details>

<details class="faq-item">
<summary>Поместится ли vCard на NTAG213?</summary>
<p>Обычно нет. Контакт с именем, телефоном, почтой и сайтом занимает около 130 байт в формате vCard, а вместе с заголовком записи и конвертом не влезает в NTAG213 примерно на 9 байт, так что понадобится NTAG215 или NTAG216. Но даже когда vCard помещается, возможности у него очень скромные: iPhone сам не открывает данные vCard с метки, только через приложение, которое умеет их читать (<a href="/ru/blog/vcard-nfc-iphone-not-working/">здесь я объясняю почему</a>), места для фото или логотипа нет, а каждая новая должность или новый номер означают перезапись метки. Поэтому я и сделал <a href="/ru/business-card/">NFC.cool Business Card</a>: на любую метку, включая NTAG213, записывается короткая ссылка на твою визитку. Она открывается на iPhone и Android без приложения, данные можно поменять когда угодно, не трогая метку, а люди, с которыми ты знакомишься, могут отправить тебе свои контакты в ответ.</p>
</details>

<details class="faq-item">
<summary>Почему приложение показывает меньше памяти, чем в даташите чипа?</summary>
<p>В даташитах указан весь объём памяти, включая серийный номер, биты блокировки и страницы конфигурации. Использовать можно только область NDEF, а на NTAG215 и NTAG216 собственный контейнер возможностей от NXP объявляет 496 и 872 байта, чуть меньше их пользовательской памяти. Приложения, которые показывают меньшее число, правы.</p>
</details>

<details class="faq-item">
<summary>Короткая ссылка лучше?</summary>
<p>Да. Короткая ссылка помещается на самые маленькие и дешёвые метки и считывается быстрее. Если ссылка длинная, сократи её сервисом коротких ссылок или страницей на своём домене, и она уместится на NTAG213.</p>
</details>

<details class="faq-item">
<summary>Калькулятор бесплатный?</summary>
<p>Полностью бесплатный и без регистрации. Он работает в браузере, поэтому всё, что ты вводишь, остаётся на твоём устройстве.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bytes": "байт",
"fits": "Помещается, свободно байт: {n}",
"fitsExact": "Помещается впритык",
"tooBig": "Не помещается, лишних байт: {n}",
"smallest": "Бери {chip}: из популярных меток меньше ничего не подойдёт.",
"smallestRare": "Слишком много для популярных NTAG213, 215 и 216. Самый маленький чип, на который это поместится: {chip}.",
"noneFits": "Это не поместится ни на одну метку из списка. Размести содержимое на веб-странице и запиши на метку ссылку на неё.",
"empty": "Введи что-нибудь, чтобы узнать размер.",
"common": "популярная"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
