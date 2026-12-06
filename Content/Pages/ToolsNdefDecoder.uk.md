---
title: "Декодер NDEF: розбір байтів NFC-мітки онлайн"
slug: "tools/ndef-decoder"
description: "Безкоштовний онлайн-декодер і парсер NDEF. Встав hex з NFC-мітки, дамп пам'яті або блок TLV і побач кожен запис: посилання, текст, vCard, Wi-Fi, Smart Poster, прапорці й префікси."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Декодер NDEF

Встав сирі байти з NFC-мітки, і я розберу повідомлення NDEF по кісточках: кожен запис, його тип, прапорці й те, що в ньому написано. Підходить окреме повідомлення, блок TLV, дамп пам'яті NTAG зі сторінки 0, дамп ICODE або файл NDEF Type 4.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">Байти з мітки в hex</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">Спробувати на прикладі</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## Що розуміє декодер

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>Усі типи записів</h3>
<p>Посилання з розгорнутим префіксом URI, текст із його мовою, контакти vCard, дані Wi-Fi, Smart Poster із вкладеними записами, записи застосунків Android, типи MIME і зовнішні типи.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Хоч що б ти скопіював</h3>
<p>Пробіли, двокрапки, коми, переноси рядків і префікси <code>0x</code> не заважають. Повідомлення я знаходжу сам: на початку, всередині TLV, після контейнера можливостей NTAG на байті 12 або за довжиною файлу Type 4.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Біти в заголовку</h3>
<p>Кожен запис показує свій байт прапорців із розписаними MB, ME, CF, SR і IL, формат імені типу, довжину навантаження й сирі байти, тож енкодер можна перевірити байт за байтом.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Яка мітка потрібна</h3>
<p>Після розбору я підкажу найменший поширений чип, на який поміститься повідомлення. <a href="/uk/tools/nfc-tag-size-calculator/">Калькулятор пам'яті мітки</a> працює у зворотний бік: він сам складає байти.</p>
</article>

</div>

</section>

<section class="page-section">

## Як прочитати запис NDEF вручну

Візьмімо приклад NXP з її власного даташиту, `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`:

<div class="table-scroll">

| Байти | Поле | Значення |
| --- | --- | --- |
| D1 | прапорці | 1101 0001: початок повідомлення, кінець повідомлення, короткий запис, формат імені типу 1 (well-known) |
| 01 | довжина типу | тип займає 1 байт |
| 0C | довжина навантаження | за типом іде 12 байтів навантаження |
| 55 | тип | «U», запис URI |
| 01 | префікс URI | код 01 означає http://www. |
| 6E 78 70 ... 66 63 | решта URI | nxp.com/nfc |

</div>

Разом мітка відкриває `http://www.nxp.com/nfc`. Повний список кодів префіксів та інших типів записів є в моєму [великому посібнику з NFC-міток](/uk/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-hero nfc-reader-cta">

## Як дістати байти з мітки

Безкоштовний <a href="/uk/features/nfc-reader-writer/">застосунок NFC.cool</a> зчитує будь-яку мітку й показує її записи, а на iPhone та Android ще й робить дамп сирої пам'яті чипа, який можна вставити сюди. На Android мій <a href="/uk/online-nfc-reader/">NFC-зчитувач онлайн</a> показує записи мітки просто в браузері.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-uk&mt=8" class="landing-store-button is-apple" aria-label="Завантажити в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Завантажити NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-uk" class="landing-store-button is-google" aria-label="Завантажити в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Завантажити NFC.cool у Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Часті питання про декодер NDEF</h2>

<details class="faq-item">
<summary>Що таке NDEF?</summary>
<p>NDEF, NFC Data Exchange Format, задає конверт, у якому телефони зберігають дані на <a href="/uk/blog/nfc-tags-beginners-guide/">NFC-мітках</a>. Повідомлення містить один чи кілька записів, і кожен запис має тип (посилання, текст, контакт) і навантаження.</p>
</details>

<details class="faq-item">
<summary>Чи можна вставити повний дамп пам'яті?</summary>
<p>Так. Для міток NTAG і Ultralight встав дамп зі сторінки 0: я знайду контейнер можливостей на байті 12 і прочитаю TLV після нього. Дампи ICODE, що починаються з контейнера можливостей, теж підходять.</p>
</details>

<details class="faq-item">
<summary>Чому декодер пише, що повідомлення NDEF не знайдено?</summary>
<p>Можливо, байти взято з мітки, яку ніколи не форматували під NDEF, із сектора MIFARE Classic разом із ключами або із середини повідомлення. Спробуй вставити байти з першого байта пам'яті користувача або зі сторінки 0 дампа.</p>
</details>

<details class="faq-item">
<summary>Мої байти кудись вивантажуються?</summary>
<p>Ні. Декодер працює в браузері. Те, що ти вставляєш, ніколи не залишає твій пристрій.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bytes": "Б",
"common": "поширена",
"decode.source.message": "Прочитано як окреме повідомлення NDEF.",
"decode.source.tlv": "Повідомлення NDEF знайдено всередині блоку TLV (03 ...).",
"decode.source.type2Dump": "Прочитано як дамп пам'яті Type 2 (NTAG, Ultralight) зі сторінки 0.",
"decode.source.type5Dump": "Прочитано як дамп пам'яті Type 5 (ICODE, ST25DV) від контейнера можливостей.",
"decode.source.type4File": "Прочитано як файл NDEF Type 4 із двобайтовою довжиною.",
"decode.err.empty": "Встав байти з мітки в hex.",
"decode.err.notHex": "Це не hex. Використовуй лише 0-9 і A-F; пробіли, двокрапки й 0x можна.",
"decode.err.odd": "Бракує однієї цифри: hex записують парами.",
"decode.err.noNdef": "Я не знайшов повідомлення NDEF у цих байтах.",
"decode.err.truncated": "Повідомлення обривається завчасно: його заголовок обіцяє більше байтів, ніж вставлено.",
"decode.err.invalid": "Ці байти не утворюють коректного повідомлення NDEF.",
"decode.empty": "Мітку відформатовано під NDEF, але записів на ній немає.",
"decode.records": "Записів: {n}, разом байтів: {b}.",
"decode.record1": "1 запис, разом байтів: {b}.",
"decode.fit": "Це повідомлення поміститься на {chip}, найменшу з поширених міток, яка його вмістить.",
"decode.fitRare": "Це повідомлення завелике для поширених міток; найменший чип, який його вмістить: {chip}.",
"decode.record": "Запис {n}",
"kind.uri": "Посилання",
"kind.phone": "Телефон",
"kind.email": "Пошта",
"kind.sms": "SMS",
"kind.location": "Координати",
"kind.text": "Текст",
"kind.vcard": "Контактна картка",
"kind.wifi": "Мережа Wi-Fi",
"kind.smartPoster": "Smart Poster",
"kind.androidApp": "Застосунок Android",
"kind.mime": "Дані MIME",
"kind.external": "Зовнішній тип",
"kind.empty": "Порожній запис",
"kind.chunk": "Фрагментований запис",
"kind.unknown": "Невідомий запис",
"field.tnf": "Формат імені типу",
"field.type": "Тип",
"field.id": "ID запису",
"field.payload": "Навантаження",
"field.flags": "Прапорці",
"field.lang": "Мова",
"field.encoding": "Кодування",
"field.prefix": "Префікс URI",
"field.ssid": "Мережа",
"field.auth": "Захист",
"field.key": "Пароль",
"field.name": "Ім'я",
"field.raw": "Сирі байти",
"field.offset": "Зсув",
"value.binary": "(двійкові дані, дивись сирі байти)",
"value.none": "(немає)"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
