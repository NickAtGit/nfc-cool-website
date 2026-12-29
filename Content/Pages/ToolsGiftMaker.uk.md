---
title: "Подарунок на NFC-мітці: створи 3D-подарунок зі своїм посланням"
slug: "tools/nfc-gift-maker"
description: "Напиши повідомлення, вибери одну з 18 упаковок і отримай безкоштовне посилання, яке відкривається як 3D-подарунок. Запиши його на NFC-мітку, і той, хто піднесе до неї телефон, розпакує твій подарунок. Без реєстрації."
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# Створи NFC-подарунок

Напиши повідомлення, вибери упаковку й отримай посилання, яке відкривається як 3D-подарунок. Запиши його на NFC-мітку: той, хто піднесе телефон, потягне за бант і розпакує подарунок. Це безкоштовно й приватно.

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">Упаковка</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Будь-яка нагода</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>День народження</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Весілля</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Народження дитини</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Випускний</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Дякую</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Різдво</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ханука</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Місячний Новий рік</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>День святого Валентина</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Рамадан</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ід аль-Фітр</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Великдень</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>День матері</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ід аль-Адха</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>День батька</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Мавлід</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Дівалі</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">Кому (необов'язково)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">Від кого (необов'язково)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">Твоє повідомлення</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="З днем народження! Вечеря за мій рахунок."></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">Посилання (необов'язково)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">Сертифікат, пісня, відео або фотоальбом. Відкривається кнопкою під повідомленням.</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">Напиши повідомлення, щоб отримати посилання.</p>
<div data-gift-ready hidden>
<div class="tool-label">Посилання на твій подарунок</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="Скопіювати посилання на подарунок">Копіювати</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>Попередній перегляд</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## А тепер запиши його на мітку

Завантаж безкоштовний застосунок NFC.cool, встав посилання й запиши його на NFC-мітку. Це займе менше хвилини.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-uk&mt=8" class="landing-store-button is-apple" aria-label="Завантажити в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Завантажити NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-uk" class="landing-store-button is-google" aria-label="Завантажити в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Завантажити NFC.cool у Google Play" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>Працюєш за комп'ютером? Відскануй код телефоном і продовж там із тим самим подарунком.</p>
</div>
-->

</section>

<section class="page-section">

## Як записати подарунок на NFC-мітку

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>Завантаж застосунок NFC.cool</h3>
<p>Встанови його на телефон, яким записуватимеш мітку. Він безкоштовний на iPhone та Android.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>Встав посилання як веб-посилання</h3>
<p>У застосунку натисни <strong>Написати NFC</strong>, вибери <strong>Веб-посилання</strong> і встав посилання на подарунок.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>Піднеси телефон до мітки</h3>
<p>Почни запис і торкнися мітки телефоном: верхнім краєм на iPhone, серединою задньої панелі на більшості Android. Потім піднеси телефон ще раз і розпакуй подарунок особисто.</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Часті питання про NFC-подарунки</h2>

<details class="faq-item">
<summary>Чи потрібен отримувачу застосунок?</summary>
<p>Ні. Досить піднести телефон до мітки, і подарунок відкриється в браузері. iPhone починаючи з XS та XR читають мітки самі, як і телефони Android з увімкненим NFC.</p>
</details>

<details class="faq-item">
<summary>Яку NFC-мітку купити?</summary>
<p>Будь-яку порожню наліпку або картку NTAG213, NTAG215 чи NTAG216. Коротке повідомлення вміститься на маленьку NTAG213. Для довгого повідомлення або посилання візьми NTAG215 чи NTAG216. Інструмент покаже, на які мітки вміститься подарунок.</p>
</details>

<details class="faq-item">
<summary>Хто зможе прочитати мій подарунок?</summary>
<p>Кожен, хто піднесе телефон до мітки або матиме посилання. Увесь подарунок міститься в самому посиланні, а не на сервері, і нічого з введеного тут мені не надсилається. Не пиши в ньому паролів та інших секретів.</p>
</details>

<details class="faq-item">
<summary>Чи має подарунок термін дії?</summary>
<p>Ні. Подарунок зберігається на мітці й відкривається скільки завгодно разів. Щоб змінити його, створи нове посилання й запиши на ту саму мітку, якщо вона не заблокована.</p>
</details>

<details class="faq-item">
<summary>Чи можна надіслати подарунок без мітки?</summary>
<p>Так. Надішли посилання в повідомленні, і воно відкриє той самий 3D-подарунок.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "Напиши повідомлення, щоб отримати посилання.", "gift.fits": "Вміститься на {tags}.", "gift.tooLong": "Задовго для мітки. Скороти повідомлення або посилання.", "gift.insecure": "Подарунки відкривають лише захищені посилання. Вкажи адресу, що починається з https.", "gift.invalid": "Схоже, посилання неправильне. Перевір адресу.", "gift.copyFailed": "Браузер заборонив копіювання. Виділи посилання та скопіюй вручну.", "gift.qr": "QR-код, який відкриває цей подарунок на телефоні"}</script>
<script type="module" src="/tools/tools.mjs"></script>
