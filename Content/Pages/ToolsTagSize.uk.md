---
title: "Калькулятор пам'яті NFC-мітки: яка мітка мені потрібна?"
slug: "tools/nfc-tag-size-calculator"
description: "Безкоштовний калькулятор пам'яті NFC-мітки. Введи посилання, текст, контакт або мережу Wi-Fi і побач точний розмір NDEF у байтах і те, чи поміститься він на NTAG213, NTAG215, NTAG216 або інший чип."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Калькулятор пам'яті NFC-мітки

Чи влізе твоє посилання на NTAG213, чи потрібен NTAG215? Введи те, що хочеш записати на мітку, і я порахую точну кількість байтів, яку запише телефон, разом із конвертом, а потім покажу всі мітки, на які це поміститься.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">Що записати на мітку</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">Посилання</option>
<option value="text">Текст</option>
<option value="contact">Контактна картка (vCard)</option>
<option value="wifi">Мережа Wi-Fi</option>
<option value="phone">Номер телефону</option>
<option value="email">Електронна пошта</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="Посилання"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="Твій текст" aria-label="Текст"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="Ім'я та прізвище" aria-label="Ім'я контакту"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Телефон (необов'язково)" aria-label="Телефон, необов'язково"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Пошта (необов'язково)" aria-label="Пошта, необов'язково"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Компанія (необов'язково)" aria-label="Компанія, необов'язково"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="Сайт (необов'язково)" aria-label="Сайт, необов'язково"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="Назва мережі (SSID)" aria-label="Назва мережі Wi-Fi"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="Пароль" aria-label="Пароль до Wi-Fi"/>
<select class="nfc-reader-select" data-k="security" aria-label="Захист Wi-Fi">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">Відкрита (без пароля)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Номер телефону" aria-label="Номер телефону"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Адреса пошти" aria-label="Адреса пошти"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="Тема (необов'язково)" aria-label="Тема листа, необов'язково"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>Б</small></p>
<p class="tool-result-note" data-ts-summary>Повідомлення NDEF для цього посилання займає 20 байтів. Воно поміщається на кожну мітку з таблиці нижче.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>Байти для запису (TLV для Type 2, hex)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/uk/tools/ndef-decoder/" hidden>Відкрити ці байти в декодері NDEF</a></details>
</div>
</div>

</section>

<section class="page-section">

## Скільки поміщається на кожну NFC-мітку

Ось цифри, якими користується калькулятор, для одного посилання, що починається з `https://`. Область NDEF показує, скільки місця пропонує контейнер можливостей чипа; конверт навколо повідомлення (заголовок TLV і його маркер кінця або двобайтова довжина на чипах Type 4) забирає частину цього місця.

<div class="table-scroll">

| Мітка | Область NDEF | Символів посилання після https:// | Працює на iPhone |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48 байтів | 40 | так |
| NTAG212 | 128 байтів | 115 | так |
| Ultralight EV1 128 B | 128 байтів | 120 | так |
| ICODE SLIX | 108 байтів | 100 | так |
| NTAG213 | 144 байти | 131 | так |
| NTAG 424 DNA | файл NDEF на 256 байтів | 249 | так |
| ICODE SLIX2 | 312 байтів | 299 | так |
| NTAG215 | 496 байтів | 483 | так |
| NTAG216 | 872 байти | 859 | так |
| DESFire EV3 2K | до 2048 байтів | до 2038 | так |

</div>

Майже в кожному магазині є три мітки: NTAG213, NTAG215 і NTAG216. Якщо коротко, я раджу NTAG213 для посилання, NTAG215 для контактної картки, а NTAG216 лише тоді, коли на самій мітці має жити велика vCard або довгий текст. Мітки, які купую я сам, зібрані на сторінці [рекомендованих NFC-міток](/uk/affiliate-links/), а якщо хочеш копнути глибше, кожен чип розібрано в моєму [великому посібнику з NFC-міток](/uk/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-section">

## Як я рахую байти

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>Запис</h3>
<p>Твій вміст стає записом NDEF: байт прапорців, довжина типу, довжина навантаження й сам тип, а за ними навантаження. Посилання дорогою коротшає: <code>https://</code> перетворюється на один байт префікса.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>Конверт</h3>
<p>На мітках NTAG, Ultralight і ICODE повідомлення лежить у TLV: один байт типу, один байт довжини (три, якщо повідомлення має 255 байтів чи більше) і маркер кінця. NTAG213 чи NTAG212 із заводу ще й тримає Lock Control TLV на 5 байтів.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>Вердикт</h3>
<p>Якщо повідомлення разом із конвертом влазить в область NDEF чипа, воно поміститься. За тими самими правилами записує мітки мій застосунок NFC.cool, тож цифри збігаються з тим, що відбувається на справжній мітці.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Запиши це на мітку

Знайшов потрібну мітку? Безкоштовний застосунок NFC.cool <a href="/uk/features/nfc-reader-writer/">записує понад 25 типів даних</a>, від посилань і контактів до мереж Wi-Fi, на iPhone та Android, а ще показує точний чип і вільну пам'ять будь-якої мітки, яку ти піднесеш до телефона.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-uk&mt=8" class="landing-store-button is-apple" aria-label="Завантажити в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Завантажити NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-uk" class="landing-store-button is-google" aria-label="Завантажити в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Завантажити NFC.cool у Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Часті питання про пам'ять NFC-міток</h2>

<details class="faq-item">
<summary>Скільки символів поміщається на NTAG213?</summary>
<p>131 символ посилання після https:// на заводському NTAG213. Чип має 144 байти пам'яті користувача, і 13 із них забирають заводський Lock Control TLV, конверт NDEF, заголовок запису та байт префікса. Звичайного тексту влазить трохи менше, бо текстовий запис зберігає ще й код мови.</p>
</details>

<details class="faq-item">
<summary>Чи поміститься vCard на NTAG213?</summary>
<p>Зазвичай ні. Контакт з ім'ям, телефоном, поштою й сайтом займає близько 130 байтів vCard, а разом із заголовком запису й конвертом не влазить на NTAG213 приблизно на 9 байтів, тож знадобиться NTAG215 або NTAG216. Навіть коли сира vCard поміщається, можливості в неї дуже скромні: iPhone сам не відкриває дані vCard з мітки, лише через застосунок, готовий їх зчитати (<a href="/uk/blog/vcard-nfc-iphone-not-working/">тут я пояснюю чому</a>), місця під фото чи логотип немає, а кожна нова посада чи номер означає перезапис мітки. Саме тому я зробив <a href="/uk/business-card/">NFC.cool Business Card</a>: на мітку, зокрема й на NTAG213, лягає коротке посилання на твою візитівку. Воно відкривається на iPhone та Android без застосунку, дані можна змінити будь-коли, не чіпаючи мітку, а люди, з якими ти знайомишся, можуть надіслати тобі свої контакти у відповідь.</p>
</details>

<details class="faq-item">
<summary>Чому застосунок показує менше пам'яті, ніж даташит чипа?</summary>
<p>Даташити вказують загальну пам'ять, куди входять серійний номер, біти блокування й сторінки конфігурації. Користуватися можна лише областю NDEF, а на NTAG215 і NTAG216 власний контейнер можливостей від NXP заявляє 496 і 872 байти, трохи менше за пам'ять користувача. Застосунки, які показують меншу цифру, мають рацію.</p>
</details>

<details class="faq-item">
<summary>Коротше посилання краще?</summary>
<p>Так. Коротке посилання влазить на найменші й найдешевші мітки й швидше зчитується. Якщо посилання довге, скорочувач посилань або сторінка на власному домені допоможуть залишитися на NTAG213.</p>
</details>

<details class="faq-item">
<summary>Калькулятор безкоштовний?</summary>
<p>Повністю безкоштовний і без реєстрації. Він працює в браузері, тож те, що ти вводиш, ніколи не залишає твій пристрій.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bytes": "Б",
"fits": "Поміщається, вільних байтів: {n}",
"fitsExact": "Поміщається впритул",
"tooBig": "Бракує байтів: {n}",
"smallest": "Бери {chip}: найменшу з поширених міток, яка це вмістить.",
"smallestRare": "Завелике для поширених NTAG213, 215 і 216. Найменший чип, який це вмістить: {chip}.",
"noneFits": "Це завелике для будь-якої мітки тут. Розмісти вміст на вебсторінці й запиши на мітку посилання на неї.",
"empty": "Введи щось, щоб побачити розмір.",
"common": "поширена"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
