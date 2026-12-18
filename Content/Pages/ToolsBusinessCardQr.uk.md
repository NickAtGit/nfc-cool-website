---
title: "Безкоштовний генератор QR-коду для візитівки (vCard QR)"
slug: "tools/business-card-qr-code-generator"
description: "Зроби безкоштовний QR-код vCard для своєї візитівки. Кожен, хто його відсканує, одним натисканням збереже в контакти твоє ім'я, телефон, пошту й компанію. Завантаження у форматі SVG або PNG, без реєстрації."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Генератор QR-коду для візитівки

Введи свої дані й отримай QR-код, який зберігає тебе як контакт: людина сканує його, натискає один раз, і ім'я, номер і пошта вже в її телефоні. Це безкоштовно, без реєстрації, і дані ніколи не залишають браузер.

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="Ім'я" aria-label="Ім'я" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="Прізвище" aria-label="Прізвище" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="Посада" aria-label="Посада" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Компанія" aria-label="Компанія" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="Мобільний телефон" aria-label="Мобільний телефон" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="Робочий телефон" aria-label="Робочий телефон"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="Пошта" aria-label="Пошта" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="Сайт" aria-label="Сайт" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">Адреса (необов'язково)</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="Вулиця" aria-label="Вулиця" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="Поштовий індекс" aria-label="Поштовий індекс" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="Місто" aria-label="Місто" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="Країна" aria-label="Країна" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Додай хоча б ім'я або прізвище.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Завантажити SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Завантажити PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Як надрукувати код на візитівці

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>Для друку бери SVG</h3>
<p>SVG векторний, тож лишається чітким за будь-якого розміру. Надішли його в друкарню або встав у Canva, Illustrator чи InDesign. PNG завширшки 1200 пікселів підходить для слайдів, листів і вебу.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>Друкуй достатньо великим</h3>
<p>Роби код щонайменше 2 см завширшки, а якщо заповнюєш багато полів, то 3 см, бо кожне додаткове поле робить код щільнішим. Залиш білу рамку навколо: сканерам потрібна ця тиха зона.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Відскануй перед друком</h3>
<p>Наведи камеру телефона на екран і перевір, що вона пропонує додати контакт із правильними даними. Тест займає секунду, а коробка передрукованих візитівок коштує набагато більше.</p>
</article>

</div>

</section>

<section class="page-section">

## У чому підступ QR-коду vCard

QR-код vCard зберігає самі дані, тож змінити його неможливо. Новий номер, нова робота, нова пошта, і кожна надрукована візитівка застаріла, а виправити це можна лише передруком. <a href="/uk/tools/business-card-cost-calculator/">Калькулятор вартості візитівок</a> покаже, у скільки такі передруки обходяться команді.

Тому я зробив візитівку іншого типу. У моєму застосунку **NFC.cool Business Card** QR-код і NFC-візитівка ведуть на цифрову візитівку, а не несуть її копію. Коли щось змінюється, редагуєш візитівку один раз, і кожен QR-код і кожна мітка, які ти колись роздав, показують нові дані. Люди все так само зберігають тебе в контакти одним натисканням, і це є навіть на безкоштовному тарифі.

<div class="tap-cta-buttons">
<a href="/uk/business-card/" class="landing-cta-button">Більше про застосунок Business Card</a>
<a href="/uk/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">NFC чи QR-код?</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## QR-код, який ніколи не застаріває

Створи безкоштовну цифрову візитівку на iPhone або Android. Ділися нею через QR-код, дотиком NFC чи посиланням і змінюй її, коли захочеш.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-uk&mt=8" class="landing-store-button is-apple" aria-label="Завантажити в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Завантажити NFC.cool Business Card в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-uk" class="landing-store-button is-google" aria-label="Завантажити в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Завантажити NFC.cool Business Card у Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Часті питання про QR-код для візитівки</h2>

<details class="faq-item">
<summary>Що відбувається, коли хтось сканує QR-код?</summary>
<p>Камера на iPhone та Android розпізнає контактну картку й пропонує її додати. Одне натискання, і ім'я, номери телефонів, пошта, компанія й сайт збережені в контактах. Ні застосунок, ні інтернет для цього не потрібні.</p>
</details>

<details class="faq-item">
<summary>Чи має QR-код термін дії?</summary>
<p>Ні. Дані лежать у самому коді, тож він працює вічно, без облікового запису й без сервера за ним. Зворотний бік: оновити його не можна, і якщо дані змінилися, доведеться зробити новий.</p>
</details>

<details class="faq-item">
<summary>Який формат завантажувати?</summary>
<p>SVG для всього, що друкується, бо він векторний і лишається чітким за будь-якого розміру. PNG для презентацій, листів і сайтів.</p>
</details>

<details class="faq-item">
<summary>Чи можна додати в QR-код логотип?</summary>
<p>У цей ні: він лишає код простим, щоб той сканувався з маленької візитівки. <a href="/uk/business-card/">Цифрова візитівка</a> показує логотип і кольори, коли її відкривають, а її QR-код лишається маленьким, бо містить лише посилання.</p>
</details>

<details class="faq-item">
<summary>Це справді безкоштовно?</summary>
<p>Так, без реєстрації, без водяного знака й без обмежень. Код створюється в браузері, і дані нікуди не вивантажуються.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"qr.empty": "Додай хоча б ім'я або прізвище.",
"qr.size": "Байтів даних: {b}, QR-код {m} x {m}.",
"qr.dense": "Код вийшов щільним. Друкуй його щонайменше 3 см завширшки або прибери адресу й нотатку.",
"qr.label": "QR-код для збереження контакту: {name}",
"qr.tooLong": "Стільки не поміститься в один QR-код. Скороти текст або виклади його на вебсторінку й зроби код із посиланням на неї."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
