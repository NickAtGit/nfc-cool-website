---
title: "Подарок на NFC-метке: создай 3D-подарок со своим посланием"
slug: "tools/nfc-gift-maker"
description: "Напиши сообщение, выбери одну из 18 упаковок и получи бесплатную ссылку, которая открывается как 3D-подарок. Запиши её на NFC-метку, и тот, кто поднесёт к ней телефон, распакует твой подарок. Без регистрации."
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# Создай NFC-подарок

Напиши сообщение, выбери упаковку и получи ссылку, которая открывается как 3D-подарок. Запиши её на NFC-метку: тот, кто поднесёт телефон, потянет за бант и распакует подарок. Это бесплатно и конфиденциально.

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">Упаковка</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Любой повод</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>День рождения</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Свадьба</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Рождение ребёнка</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Выпускной</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Спасибо</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Рождество</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ханука</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Лунный Новый год</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>День святого Валентина</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Рамадан</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ураза-байрам</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Пасха</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>День матери</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Курбан-байрам</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>День отца</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Мавлид</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Дивали</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">Кому (необязательно)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">От кого (необязательно)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">Твоё сообщение</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="С днём рождения! Ужин за мой счёт."></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">Ссылка (необязательно)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">Сертификат, песня, видео или фотоальбом. Открывается кнопкой под сообщением.</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">Напиши сообщение, чтобы получить ссылку.</p>
<div data-gift-ready hidden>
<div class="tool-label">Ссылка на твой подарок</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="Скопировать ссылку на подарок">Копировать</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>Предпросмотр</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## А теперь запиши его на метку

Скачай бесплатное приложение NFC.cool, вставь ссылку и запиши её на NFC-метку. Это займёт меньше минуты.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-ru&mt=8" class="landing-store-button is-apple" aria-label="Скачать в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Скачать NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-ru" class="landing-store-button is-google" aria-label="Скачать в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Скачать NFC.cool в Google Play" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>Сидишь за компьютером? Отсканируй код телефоном и продолжи там с тем же подарком.</p>
</div>
-->

</section>

<section class="page-section">

## Как записать подарок на NFC-метку

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>Скачай приложение NFC.cool</h3>
<p>Установи его на телефон, которым будешь записывать метку. Оно бесплатное на iPhone и Android.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>Вставь ссылку как ссылку на сайт</h3>
<p>В приложении нажми <strong>Запись NFC</strong>, выбери <strong>Ссылка на сайт</strong> и вставь ссылку на подарок.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>Поднеси телефон к метке</h3>
<p>Начни запись и коснись метки телефоном: верхним краем на iPhone, серединой задней стороны на большинстве Android. Потом поднеси телефон ещё раз и распакуй подарок сам.</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Частые вопросы об NFC-подарках</h2>

<details class="faq-item">
<summary>Нужно ли получателю приложение?</summary>
<p>Нет. Достаточно поднести телефон к метке, и подарок откроется в браузере. iPhone начиная с XS и XR читают метки сами, как и телефоны Android с включённым NFC.</p>
</details>

<details class="faq-item">
<summary>Какую NFC-метку купить?</summary>
<p>Любую пустую наклейку или карту NTAG213, NTAG215 или NTAG216. Короткое сообщение поместится на маленькую NTAG213. Для длинного сообщения или ссылки возьми NTAG215 или NTAG216. Инструмент покажет, на какие метки поместится подарок.</p>
</details>

<details class="faq-item">
<summary>Кто сможет прочитать мой подарок?</summary>
<p>Каждый, кто поднесёт телефон к метке или получит ссылку. Весь подарок находится в самой ссылке, а не на сервере, и ничего из введённого здесь мне не отправляется. Не пиши в нём пароли и другие секреты.</p>
</details>

<details class="faq-item">
<summary>Есть ли у подарка срок действия?</summary>
<p>Нет. Подарок хранится на метке и открывается сколько угодно раз. Чтобы изменить его, создай новую ссылку и запиши на ту же метку, если она не заблокирована.</p>
</details>

<details class="faq-item">
<summary>Можно ли отправить подарок без метки?</summary>
<p>Да. Отправь ссылку в сообщении, и она откроет тот же 3D-подарок.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "Напиши сообщение, чтобы получить ссылку.", "gift.fits": "Поместится на {tags}.", "gift.tooLong": "Слишком длинно для метки. Сократи сообщение или ссылку.", "gift.insecure": "Подарки открывают только защищённые ссылки. Укажи адрес, который начинается с https.", "gift.invalid": "Похоже, ссылка неверна. Проверь адрес.", "gift.copyFailed": "Браузер запретил копирование. Выдели ссылку и скопируй вручную.", "gift.qr": "QR-код, который открывает этот подарок на телефоне"}</script>
<script type="module" src="/tools/tools.mjs"></script>
