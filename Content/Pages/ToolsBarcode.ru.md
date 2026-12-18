---
title: "Бесплатный генератор штрихкодов: 90 типов, от EAN-13 до Data Matrix"
slug: "tools/barcode-generator"
description: "Сделай бесплатный штрихкод любого из 90 типов: EAN-13, UPC-A, Code 128, Code 39, ITF-14, GS1-128, ISBN, Data Matrix, PDF417, Aztec, почтовые коды и другие. Скачай его в SVG или PNG. Без регистрации, ничего не загружается на сервер."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Генератор штрихкодов

Выбери один из 90 типов штрихкода, введи номер или текст и скачай штрихкод, который сканируется: для товаров, транспортных и складских этикеток, а ещё 2D-коды и почтовые коды. К номерам товаров контрольная цифра добавляется сама. Бесплатно, без аккаунта, и ничего из введённого не покидает браузер.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">Тип штрихкода</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="Розничные товары">
<option value="ean13" data-kind="linear" data-example="400638133393" selected>EAN-13</option>
<option value="upca" data-kind="linear" data-example="03600029145">UPC-A</option>
<option value="ean8" data-kind="linear" data-example="9638507">EAN-8</option>
<option value="upce" data-kind="linear" data-example="0123456">UPC-E</option>
<option value="isbn" data-kind="linear" data-example="978-1-56581-231-4">ISBN</option>
<option value="issn" data-kind="linear" data-example="0311-175X 00">ISSN</option>
<option value="ismn" data-kind="linear" data-example="979-0-2605-3211-3">ISMN</option>
<option value="ean5" data-kind="linear" data-example="90200">EAN-5 (add-on)</option>
<option value="ean2" data-kind="linear" data-example="05">EAN-2 (add-on)</option>
<option value="databaromni" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Omnidirectional</option>
<option value="databarstacked" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked</option>
<option value="databarstackedomni" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked Omnidirectional</option>
<option value="databartruncated" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Truncated</option>
<option value="databarlimited" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Limited</option>
<option value="databarexpanded" data-kind="linear" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded</option>
<option value="databarexpandedstacked" data-kind="postal" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded Stacked</option>
</optgroup>
<optgroup label="Доставка и логистика">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="Этикетки, склад и производство">
<option value="code128" data-kind="linear" data-example="SHELF-A12-0042">Code 128</option>
<option value="code39" data-kind="linear" data-example="ASSET-0042">Code 39</option>
<option value="code39ext" data-kind="linear" data-example="Asset-42">Code 39 Extended</option>
<option value="code93" data-kind="linear" data-example="TEST93" data-options="includecheck=true">Code 93</option>
<option value="code93ext" data-kind="linear" data-example="Test-93" data-options="includecheck=true">Code 93 Extended</option>
<option value="rationalizedCodabar" data-kind="linear" data-example="A0123456789B">Codabar</option>
<option value="code11" data-kind="linear" data-example="0123456789" data-options="includecheck=true">Code 11</option>
<option value="msi" data-kind="linear" data-example="0123456709" data-options="includecheck=true">MSI Plessey</option>
<option value="plessey" data-kind="linear" data-example="01234ABCD">Plessey</option>
<option value="telepen" data-kind="linear" data-example="Telepen">Telepen</option>
<option value="telepennumeric" data-kind="linear" data-example="01234567">Telepen Numeric</option>
<option value="code2of5" data-kind="linear" data-example="0123456789">Standard 2 of 5</option>
<option value="industrial2of5" data-kind="linear" data-example="0123456789">Industrial 2 of 5</option>
<option value="iata2of5" data-kind="linear" data-example="0123456789">IATA 2 of 5</option>
<option value="matrix2of5" data-kind="linear" data-example="0123456789">Matrix 2 of 5</option>
<option value="coop2of5" data-kind="linear" data-example="0123456789">COOP 2 of 5</option>
<option value="datalogic2of5" data-kind="linear" data-example="0123456789">Datalogic 2 of 5</option>
<option value="bc412" data-kind="linear" data-example="BC412SEMI">BC412</option>
<option value="channelcode" data-kind="linear" data-example="3493">Channel Code</option>
<option value="posicode" data-kind="linear" data-example="ABC123">PosiCode</option>
</optgroup>
<optgroup label="Медицина">
<option value="pharmacode" data-kind="postal" data-example="117480">Pharmacode</option>
<option value="pharmacode2" data-kind="postal" data-example="117480">Two-track Pharmacode</option>
<option value="code32" data-kind="linear" data-example="01234567">Italian Pharmacode (Code 32)</option>
<option value="pzn" data-kind="linear" data-example="123456">PZN (Pharmazentralnummer)</option>
<option value="hibccode128" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 128</option>
<option value="hibccode39" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 39</option>
<option value="hibcdatamatrix" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix</option>
<option value="hibcdatamatrixrectangular" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix Rectangular</option>
<option value="hibcqrcode" data-kind="2d" data-example="A123BJC5D6E71">HIBC QR Code</option>
<option value="hibcpdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC PDF417</option>
<option value="hibcmicropdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC MicroPDF417</option>
<option value="hibcazteccode" data-kind="2d" data-example="A123BJC5D6E71">HIBC Aztec Code</option>
<option value="hibccodablockf" data-kind="2d" data-example="A123BJC5D6E71">HIBC Codablock F</option>
</optgroup>
<optgroup label="2D-коды">
<option value="qrcode" data-kind="2d" data-example="https://nfc.cool">QR Code</option>
<option value="microqrcode" data-kind="2d" data-example="1234">Micro QR Code</option>
<option value="rectangularmicroqrcode" data-kind="2d" data-example="1234" data-options="version=R13x77">rMQR (Rectangular Micro QR)</option>
<option value="datamatrix" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix</option>
<option value="datamatrixrectangular" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular</option>
<option value="datamatrixrectangularextension" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular Extension (DMRE)</option>
<option value="pdf417" data-kind="2d" data-example="Hello from NFC.cool">PDF417</option>
<option value="pdf417compact" data-kind="2d" data-example="Hello from NFC.cool">Compact PDF417</option>
<option value="micropdf417" data-kind="2d" data-example="Hello from NFC.cool">MicroPDF417</option>
<option value="azteccode" data-kind="2d" data-example="Hello from NFC.cool">Aztec Code</option>
<option value="azteccodecompact" data-kind="2d" data-example="1234">Compact Aztec Code</option>
<option value="aztecrune" data-kind="2d" data-example="25">Aztec Rune</option>
<option value="maxicode" data-kind="2d" data-example="Hello from NFC.cool">MaxiCode</option>
<option value="dotcode" data-kind="2d" data-example="Hello from NFC.cool">DotCode</option>
<option value="hanxin" data-kind="2d" data-example="Hello from NFC.cool">Han Xin</option>
<option value="codeone" data-kind="2d" data-example="Hello from NFC.cool">Code One</option>
<option value="ultracode" data-kind="2d" data-example="Hello from NFC.cool">Ultracode</option>
<option value="code16k" data-kind="2d" data-example="Hello from NFC.cool">Code 16K</option>
<option value="code49" data-kind="2d" data-example="HELLO 49">Code 49</option>
<option value="codablockf" data-kind="2d" data-example="Hello from NFC.cool">Codablock F</option>
<option value="gs1datamatrix" data-kind="2d" data-example="(01)09521234543213(17)280101(10)ABC123">GS1 DataMatrix</option>
<option value="gs1datamatrixrectangular" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DataMatrix Rectangular</option>
<option value="gs1qrcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 QR Code</option>
<option value="gs1dotcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DotCode</option>
<option value="gs1dldatamatrix" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link Data Matrix</option>
<option value="gs1dlqrcode" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link QR Code</option>
</optgroup>
<optgroup label="Почта">
<option value="onecode" data-kind="postal" data-example="0123456709498765432101234567891">USPS Intelligent Mail</option>
<option value="postnet" data-kind="postal" data-example="01234">USPS POSTNET</option>
<option value="planet" data-kind="postal" data-example="01234567890">USPS PLANET</option>
<option value="royalmail" data-kind="postal" data-example="LE28HS9Z">Royal Mail 4-State (RM4SCC)</option>
<option value="kix" data-kind="postal" data-example="1231FZ13XHS">PostNL KIX</option>
<option value="japanpost" data-kind="postal" data-example="6540123789-A-K-Z">Japan Post</option>
<option value="auspost" data-kind="postal" data-example="5956439111ABA 9">Australia Post</option>
<option value="daft" data-kind="postal" data-example="FADT">DAFT</option>
</optgroup>
</select>
<label class="tool-label tool-label-spaced" for="bg-value">Номер или текст</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> Показывать текст под штрихами</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>Введи номер или текст для штрихкода, например 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>Скачать SVG</button>
<button type="button" class="landing-cta-button" data-bc-png>Скачать PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Какой штрихкод мне нужен?

<div class="table-scroll">

| Тип | Что хранит | Для чего |
| --- | --- | --- |
| EAN-13 | 12 цифр и контрольная цифра | Товары в магазинах по всему миру |
| UPC-A | 11 цифр и контрольная цифра | Товары в магазинах США и Канады |
| EAN-8, UPC-E | 7 или 6 цифр и контрольная цифра | Маленькие упаковки, на которые не помещается полноразмерный код |
| ISBN, ISSN, ISMN | Номер книги, журнала или нотного издания | Книги, журналы и ноты |
| GS1-128, ITF-14, SSCC-18 | Номера товаров, партии, даты, номера отправлений | Коробки, паллеты и транспортные этикетки |
| Code 128 | Буквы, цифры и символы | Складские и полочные этикетки, серийные номера, всё для внутреннего учёта |
| Code 39 | Заглавные буквы, цифры и несколько символов | Старые системы, бейджи, инвентарные бирки |
| QR Code, Data Matrix | До нескольких тысяч символов | Ссылки, билеты и крошечные коды на деталях и упаковке |
| PDF417, Aztec | Примерно до тысячи символов | Посадочные талоны, удостоверения, билеты на поезд |

</div>

Ещё в меню есть GS1 DataBar для свежих продуктов, Codabar для библиотек и банков крови, аптечные коды (Pharmacode, PZN, Code 32), коды HIBC для медицинских изделий и коды, которые почтовые службы печатают на письмах, например USPS Intelligent Mail, Royal Mail и Japan Post. Когда выбираешь тип, он сразу показывает пример того, что в него вводить.

Чтобы продавать товар в магазинах, номер EAN или UPC нужно получить в GS1, организации, которая выдаёт номера товаров, через зарегистрированный на тебя префикс компании. Придуманный номер может принадлежать чужому товару, а торговые сети это проверяют. Для своего склада, полок, имущества и мероприятий подойдёт любой номер или текст в Code 128: он должен что-то значить только для твоей собственной системы.

</section>

<section class="page-section">

## Как напечатать штрихкод, чтобы он сканировался

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>Оставь белые поля</h3>
<p>Пустое место вокруг кода тоже входит в него. По нему сканер находит, где код начинается, поэтому никогда не обрезай поля и не печатай текст вплотную к штрихам.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Масштабируй, но не растягивай</h3>
<p>Меняй размер штрихкода пропорционально. Если растянуть только ширину, изменится соотношение тонких и толстых штрихов, и сканер перестанет его читать. Стандартная ширина EAN-13 составляет 37 мм.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Проверь перед тиражом</h3>
<p>Распечатай один экземпляр и отсканируй его телефоном, прежде чем заказывать тысячу. Надёжнее всего чёрный на белом, а красные штрихи многие лазерные сканеры просто не видят.</p>
</article>

</div>

</section>

<section class="page-section">

## Сканируй штрихкоды телефоном

В бесплатном приложении NFC.cool есть [сканер штрихкодов](/ru/features/barcode-scanner/): он читает EAN, UPC, Code 128, Code 39, ITF, Codabar, PDF417, Aztec, Data Matrix и другие, сканирует коды один за другим в пакетном режиме для инвентаризации и умеет искать товар по номеру. Нужен код со ссылкой? Возьми [генератор QR-кодов](/ru/tools/qr-code-generator/): он сделан именно для этого и позволяет выбрать цвета.

</section>

<section class="page-hero nfc-reader-cta">

## Сканируй любые штрихкоды

Сканируй штрихкоды и QR-коды по одному или целую полку подряд в бесплатном приложении NFC.cool.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-ru&mt=8" class="landing-store-button is-apple" aria-label="Скачать в App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Скачать NFC.cool в App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-ru" class="landing-store-button is-google" aria-label="Скачать в Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Скачать NFC.cool в Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Частые вопросы о генераторе штрихкодов</h2>

<details class="faq-item">
<summary>Какие типы штрихкодов можно сделать?</summary>
<p>90 типов: розничные (EAN, UPC, ISBN, GS1 DataBar), логистические (GS1-128, ITF-14, SSCC-18), универсальные (Code 128, Code 39, Code 93, Codabar, 2 of 5 и другие), медицинские, 2D-коды (QR Code, Data Matrix, PDF417, Aztec, MaxiCode, DotCode, Han Xin) и почтовые коды США, Великобритании, Нидерландов, Японии и Австралии.</p>
</details>

<details class="faq-item">
<summary>Что такое контрольная цифра?</summary>
<p>Так называют последнюю цифру номера EAN, UPC или ITF-14. Она вычисляется из остальных цифр, и по ней сканер замечает, если неправильно прочитал одну из них. Введи номер без неё, и инструмент её добавит; введи вместе с ней, и инструмент её проверит.</p>
</details>

<details class="faq-item">
<summary>Можно ставить эти штрихкоды на товары, которые я продаю?</summary>
<p>Картинку штрихкода можно использовать где угодно. А вот номер важен: магазины и маркетплейсы ждут EAN или UPC, зарегистрированный на твою компанию в GS1. Когда такой номер у тебя есть, этот инструмент нарисует для него штрихкод.</p>
</details>

<details class="faq-item">
<summary>Как записывать данные GS1?</summary>
<p>Пиши каждый идентификатор применения в скобках, а сразу за ним его значение: (01) для номера товара, (10) для партии, (17) для срока годности, например (01)09521234543213(10)ABC123. Типы GS1 показывают такой формат в своём примере.</p>
</details>

<details class="faq-item">
<summary>Что выбрать: Code 128 или Code 39?</summary>
<p>Code 128 для всего нового: он хранит строчные буквы и символы и получается компактнее. Code 39 бери, только если его требует старая система или сканер.</p>
</details>

<details class="faq-item">
<summary>Это бесплатно? Мои данные куда-нибудь отправляются?</summary>
<p>Бесплатно, без аккаунта и без ограничений. Штрихкод рисуется в браузере, и ничего из введённого не загружается и не сохраняется.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bc.empty": "Введи номер или текст для штрихкода, например {example}",
"bc.ok": "Перед печатью тиража отсканируй его разок телефоном.",
"bc.err.check": "Контрольная цифра не совпадает. Не вводи последнюю цифру, и правильная добавится сама.",
"bc.err.tooLong": "{format} столько не вмещает. Сократи текст или выбери тип, который вмещает больше.",
"bc.err.gs1": "{format} принимает данные GS1, где каждый идентификатор применения стоит в скобках, например {example}",
"bc.err.format": "{format} такое не принимает. Вот пример того, что подходит: {example}",
"bc.label": "{format}: {value}"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
