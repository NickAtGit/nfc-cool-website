---
title: "Декодер NDEF: расшифровка байтов NFC-метки онлайн"
slug: "tools/ndef-decoder"
description: "Бесплатный онлайн-декодер и парсер NDEF. Вставь hex с NFC-метки, дамп памяти или блок TLV и посмотри каждую запись: ссылки, текст, vCard, Wi-Fi, Smart Poster, флаги и префиксы."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Декодер NDEF

Вставь сырые байты с NFC-метки, и я разберу сообщение NDEF по косточкам: каждую запись, её тип, флаги и содержимое. Подойдёт сообщение без конверта, блок TLV, дамп памяти NTAG со страницы 0, дамп ICODE или файл NDEF Type 4.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">Байты с метки в формате hex</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">Попробовать на примере</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## Что понимает декодер

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>Все типы записей</h3>
<p>Ссылки с раскрытым префиксом URI, текст вместе с языком, контакты vCard, данные для входа в Wi-Fi, Smart Poster с вложенными записями, записи приложений Android, типы MIME и внешние типы.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Что бы ты ни скопировал</h3>
<p>Пробелы, двоеточия, запятые, переносы строк и префиксы <code>0x</code> не мешают. Сообщение я нахожу сам: в начале, внутри TLV, после контейнера возможностей (capability container) метки NTAG на байте 12 или за длиной файла Type 4.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Биты заголовка</h3>
<p>У каждой записи видно байт флагов с расшифровкой MB, ME, CF, SR и IL, формат имени типа, длину полезной нагрузки и сырые байты, так что кодировщик можно проверить байт за байтом.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Какая метка нужна</h3>
<p>После расшифровки я подсказываю самый маленький из популярных чипов, на который поместится сообщение. <a href="/ru/tools/nfc-tag-size-calculator/">Калькулятор памяти метки</a> работает в обратную сторону: он сам собирает байты.</p>
</article>

</div>

</section>

<section class="page-section">

## Как прочитать запись NDEF вручную

Возьмём пример NXP из её собственного даташита, `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`:

<div class="table-scroll">

| Байты | Поле | Значение |
| --- | --- | --- |
| D1 | флаги | 1101 0001: начало сообщения, конец сообщения, короткая запись, формат имени типа 1 (well-known) |
| 01 | длина типа | тип занимает 1 байт |
| 0C | длина полезной нагрузки | за типом идут 12 байт полезной нагрузки |
| 55 | тип | «U», запись URI |
| 01 | префикс URI | код 01 означает http://www. |
| 6E 78 70 ... 66 63 | остаток URI | nxp.com/nfc |

</div>

В сумме метка открывает `http://www.nxp.com/nfc`. Полный список кодов префиксов и остальные типы записей ты найдёшь в моём [большом руководстве по NFC-меткам](/ru/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-hero nfc-reader-cta">

## Как достать байты с метки

Бесплатное <a href="/ru/features/nfc-reader-writer/">приложение NFC.cool</a> читает любую метку и показывает её записи, а на iPhone и Android умеет выгрузить сырую память чипа, чтобы ты вставил её сюда. На Android записи метки покажет прямо в браузере мой <a href="/ru/online-nfc-reader/">NFC-считыватель онлайн</a>.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-ru&mt=8" class="landing-store-button is-apple" aria-label="Скачать в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Скачать NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-ru" class="landing-store-button is-google" aria-label="Скачать в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Скачать NFC.cool в Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Частые вопросы о декодере NDEF</h2>

<details class="faq-item">
<summary>Что такое NDEF?</summary>
<p>NDEF (NFC Data Exchange Format) задаёт конверт, в котором телефоны хранят данные на <a href="/ru/blog/nfc-tags-beginners-guide/">NFC-метках</a>. Сообщение содержит одну или несколько записей, и у каждой записи есть тип (ссылка, текст, контакт) и полезная нагрузка.</p>
</details>

<details class="faq-item">
<summary>Можно вставить полный дамп памяти?</summary>
<p>Да. Для меток NTAG и Ultralight вставь дамп со страницы 0: я найду контейнер возможностей на байте 12 и прочитаю TLV после него. Дампы ICODE, которые начинаются с контейнера возможностей, тоже подойдут.</p>
</details>

<details class="faq-item">
<summary>Почему декодер пишет, что сообщение NDEF не найдено?</summary>
<p>Возможно, байты взяты с метки, которую никогда не форматировали под NDEF, из сектора MIFARE Classic вместе с ключами или из середины сообщения. Попробуй вставить их начиная с первого байта пользовательской памяти или со страницы 0 дампа.</p>
</details>

<details class="faq-item">
<summary>Байты куда-то загружаются?</summary>
<p>Нет. Декодер работает в браузере, и всё, что ты вставляешь, остаётся на устройстве.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bytes": "байт",
"common": "популярная",
"decode.source.message": "Прочитано как сообщение NDEF без конверта.",
"decode.source.tlv": "Сообщение NDEF найдено внутри блока TLV (03 ...).",
"decode.source.type2Dump": "Прочитано как дамп памяти Type 2 (NTAG, Ultralight) со страницы 0.",
"decode.source.type5Dump": "Прочитано как дамп памяти Type 5 (ICODE, ST25DV) начиная с контейнера возможностей.",
"decode.source.type4File": "Прочитано как файл NDEF Type 4 с двухбайтовой длиной.",
"decode.err.empty": "Вставь байты с метки в формате hex.",
"decode.err.notHex": "Это не hex. Используй только 0-9 и A-F, а пробелы, двоеточия и 0x не мешают.",
"decode.err.odd": "Не хватает одной цифры: в hex цифры идут парами.",
"decode.err.noNdef": "Я не нашёл в этих байтах сообщение NDEF.",
"decode.err.truncated": "Сообщение обрывается раньше времени: заголовок обещает больше байт, чем ты вставил.",
"decode.err.invalid": "Эти байты не складываются в правильное сообщение NDEF.",
"decode.empty": "Метка отформатирована под NDEF, но записей на ней нет.",
"decode.records": "Записей: {n}, всего байт: {b}.",
"decode.record1": "1 запись, всего байт: {b}.",
"decode.fit": "Этому сообщению хватит {chip}: из популярных меток меньше ничего не подойдёт.",
"decode.fitRare": "Для популярных меток это сообщение слишком большое. Самый маленький чип, на который оно поместится: {chip}.",
"decode.record": "Запись {n}",
"kind.uri": "Ссылка",
"kind.phone": "Телефон",
"kind.email": "Почта",
"kind.sms": "SMS",
"kind.location": "Координаты",
"kind.text": "Текст",
"kind.vcard": "Карточка контакта",
"kind.wifi": "Сеть Wi-Fi",
"kind.smartPoster": "Smart Poster",
"kind.androidApp": "Приложение Android",
"kind.mime": "Данные MIME",
"kind.external": "Внешний тип",
"kind.empty": "Пустая запись",
"kind.chunk": "Запись по частям",
"kind.unknown": "Неизвестная запись",
"field.tnf": "Формат имени типа",
"field.type": "Тип",
"field.id": "ID записи",
"field.payload": "Полезная нагрузка",
"field.flags": "Флаги",
"field.lang": "Язык",
"field.encoding": "Кодировка",
"field.prefix": "Префикс URI",
"field.ssid": "Сеть",
"field.auth": "Защита",
"field.key": "Пароль",
"field.name": "Имя",
"field.raw": "Сырые байты",
"field.offset": "Смещение",
"value.binary": "(двоичные данные, смотри сырые байты)",
"value.none": "(нет)"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
