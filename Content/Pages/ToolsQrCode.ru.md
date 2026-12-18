---
title: "Бесплатный генератор QR-кодов: без регистрации и без срока действия"
slug: "tools/qr-code-generator"
description: "Сделай бесплатный QR-код для любой ссылки или текста в своих цветах и скачай его в SVG или PNG. Без регистрации и без слежки, а код не перестанет работать, потому что ведёт прямо на твою ссылку."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Генератор QR-кодов

Вставь ссылку или напиши текст и получи QR-код, который можно сразу распечатать или отправить. Бесплатно, без аккаунта, и код будет работать всегда: внутри него хранится сама ссылка, а не переадресация через чужой сервер.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">Ссылка или текст</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">Уровень коррекции ошибок</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">Низкий: самый маленький код, для экранов</option>
<option value="M" selected>Средний: подходит почти для любой печати</option>
<option value="Q">Высокий: для неровных поверхностей и улицы</option>
<option value="H">Максимальный: выдержит царапины и грязь</option>
</select>
<p class="tool-fieldset-title">Цвет кода</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="Цвет кода"/></div>
<p class="tool-fieldset-title">Цвет фона</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="Цвет фона"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Введи ссылку или текст.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Скачать SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Скачать PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Код, который сканируется с первого раза

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>Короткая ссылка</h3>
<p>Каждый символ добавляет в код точек. С короткой ссылкой модули получаются крупными, и телефон распознаёт код издалека и при плохом освещении.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>Тёмное на светлом</h3>
<p>Подойдёт любой цвет, если код заметно темнее фона. Светлый код на тёмном фоне сбивает с толку многие сканеры, поэтому инструмент об этом предупредит.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Печатай достаточно крупно</h3>
<p>Если код сканируют с расстояния вытянутой руки, делай его не меньше 2 см, а на каждые 10 см расстояния добавляй ещё 1 см. SVG остаётся чётким при любом размере.</p>
</article>

</div>

</section>

<section class="page-section">

## Почему этот код не перестанет работать

Многие сайты с QR-кодами делают «динамический» код: внутри него их короткая ссылка, которая перенаправляет на твою. Так они считают сканирования, но так же могут и отключить код, когда закончится пробный период или истечёт подписка. Именно так перестали работать уже напечатанные меню, листовки и упаковки.

Код, созданный здесь, статический. В нём хранится сама ссылка или текст, поэтому он работает без этого сайта, без аккаунта и без меня. Обратная сторона: чтобы поменять адрес, придётся сделать новый код. Если хочешь потом менять, куда ведёт уже напечатанный код, сделай его для страницы, которой управляешь сам, и меняй эту страницу.

Хочешь код в фирменных цветах и с логотипом в центре? С этим справится [студия QR-кодов](/ru/features/qr-scanner/) в бесплатном приложении NFC.cool, а ещё приложение сканирует любые QR-коды и [штрихкоды](/ru/tools/barcode-generator/). Для Wi-Fi и контактов есть отдельные инструменты: [генератор QR-кода для Wi-Fi](/ru/tools/wifi-qr-code-generator/) и [генератор QR-кода для визитки](/ru/tools/business-card-qr-code-generator/). А можно обойтись совсем без камеры: [NFC-метка](/ru/blog/nfc-tags-beginners-guide/) открывает ту же ссылку одним касанием.

</section>

<section class="page-hero nfc-reader-cta">

## Сканируй и создавай QR-коды

Сканируй любые QR-коды и штрихкоды и создавай коды со своим логотипом и цветами в бесплатном приложении NFC.cool.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-ru&mt=8" class="landing-store-button is-apple" aria-label="Скачать в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Скачать NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-ru" class="landing-store-button is-google" aria-label="Скачать в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Скачать NFC.cool в Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Частые вопросы о генераторе QR-кодов</h2>

<details class="faq-item">
<summary>Этот генератор QR-кодов правда бесплатный?</summary>
<p>Да. Без аккаунта, без водяного знака, без ограничения на количество кодов и без платного тарифа. Коды принадлежат тебе, используй их где угодно, в том числе на товарах, которые продаёшь.</p>
</details>

<details class="faq-item">
<summary>У QR-кодов есть срок действия?</summary>
<p>Нет. Код хранит ссылку или текст напрямую, без переадресации, поэтому работает, пока работает ссылка внутри него.</p>
</details>

<details class="faq-item">
<summary>Можно поменять ссылку, когда код уже напечатан?</summary>
<p>В самом коде нет: статический код хранит ту ссылку, с которой его сделали. Если адрес может измениться, сделай код для страницы на своём сайте и обновляй эту страницу, когда понадобится.</p>
</details>

<details class="faq-item">
<summary>Какой уровень коррекции ошибок выбрать?</summary>
<p>Для большинства печатных материалов подходит средний. Высокий или максимальный выбирай для кодов на неровных поверхностях, на улице или с логотипом поверх центра, но код при этом станет плотнее. Низкий даёт самый маленький код и годится для экрана.</p>
</details>

<details class="faq-item">
<summary>SVG или PNG?</summary>
<p>SVG для печати и графических редакторов, потому что он остаётся чётким при любом размере. PNG для документов, презентаций, сообщений и везде, где нужна картинка; его ширина 1200 пикселей.</p>
</details>

<details class="faq-item">
<summary>Ты видишь, что я ввожу в код?</summary>
<p>Нет. Код создаётся в браузере, и ничего из введённого не загружается, не сохраняется и не подсчитывается.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"qrgen.empty": "Введи ссылку или текст.",
"qrgen.link": "При сканировании откроется {url}.",
"qrgen.text": "При сканировании появится этот текст.",
"qrgen.dense": "Код получился плотным. Печатай его шириной не меньше 3 см или возьми ссылку покороче.",
"qrgen.low": "Эти два цвета слишком похожи, и некоторые камеры не прочитают код. Сделай код темнее или фон светлее.",
"qrgen.inverted": "Светлый код на тёмном фоне многие телефоны не сканируют. Поменяй цвета местами.",
"qrgen.label": "QR-код: {text}",
"qr.size": "Объём данных в байтах: {b}, QR-код {m} × {m}.",
"qr.tooLong": "Столько не поместится в один QR-код. Сократи текст или выложи его на веб-страницу и сделай код со ссылкой на неё."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
