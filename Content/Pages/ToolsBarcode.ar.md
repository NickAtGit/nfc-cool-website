---
title: "مولّد الباركود المجاني: ٩٠ نوعًا من EAN-13 إلى Data Matrix"
slug: "tools/barcode-generator"
description: "أنشئ باركود مجانيًا بأي نوع من ٩٠ نوعًا: EAN-13 وUPC-A وCode 128 وCode 39 وITF-14 وGS1-128 وISBN وData Matrix وPDF417 وAztec والرموز البريدية وغيرها. نزّله بصيغة SVG أو PNG. دون تسجيل، ولا يُرفع أي شيء."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# مولّد الباركود

اختر نوعًا من ٩٠ نوعًا من الباركود، واكتب الرقم أو النص، ونزّل باركود يُمسح دون مشكلة: رموز المنتجات، وملصقات الشحن، وملصقات المخزون، والرموز ثنائية الأبعاد، والرموز البريدية. وفي أرقام المنتجات، تُضاف خانة التحقق تلقائيًا. الأداة مجانية، ودون حساب، ولا يغادر أي شيء تكتبه متصفّحك.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">نوع الباركود</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="منتجات التجزئة">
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
<optgroup label="الشحن والخدمات اللوجستية">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="الملصقات والمخزون والصناعة">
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
<optgroup label="الرعاية الصحية">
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
<optgroup label="رموز ثنائية الأبعاد">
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
<optgroup label="البريد">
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
<label class="tool-label tool-label-spaced" for="bg-value">الرقم أو النص</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> إظهار النص تحت الأشرطة</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>اكتب رقم الباركود أو نصه، مثلًا 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>تنزيل SVG</button>
<button type="button" class="landing-cta-button" data-bc-png>تنزيل PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## أيّ باركود أحتاج؟

<div class="table-scroll">

| النوع | ما يحمله | الاستخدام |
| --- | --- | --- |
| EAN-13 | ١٢ رقمًا وخانة تحقق | المنتجات المبيعة في المتاجر في كل أنحاء العالم |
| UPC-A | ١١ رقمًا وخانة تحقق | المنتجات المبيعة في المتاجر في الولايات المتحدة وكندا |
| EAN-8، UPC-E | ٧ أو ٦ أرقام وخانة تحقق | العبوات الصغيرة التي لا تتّسع لرمز بالحجم الكامل |
| ISBN، ISSN، ISMN | رقم كتاب أو مجلة أو نوتة موسيقية | الكتب والمجلات والموسيقى المطبوعة |
| GS1-128، ITF-14، SSCC-18 | أرقام المنتجات والدفعات والتواريخ وأرقام الشحنات | الكراتين والمنصّات النقّالة وملصقات الشحن |
| Code 128 | حروف وأرقام ورموز | ملصقات المخزون والرفوف، والأرقام التسلسلية، وكل ما هو للاستخدام الداخلي |
| Code 39 | حروف كبيرة وأرقام وبعض الرموز | الأنظمة القديمة، وبطاقات الموظفين، وملصقات الأصول |
| QR Code، Data Matrix | حتى بضعة آلاف من الأحرف | الروابط، والتذاكر، والرموز الصغيرة جدًا على القطع والعبوات |
| PDF417، Aztec | حتى نحو ألف حرف | بطاقات صعود الطائرة، وبطاقات الهوية، وتذاكر القطار |

</div>

وتضمّ القائمة أيضًا GS1 DataBar للأغذية الطازجة، وCodabar للمكتبات وبنوك الدم، ورموز الصيدليات (Pharmacode وPZN وCode 32)، ورموز HIBC للأجهزة الطبية، والرموز التي تطبعها الخدمات البريدية على الرسائل، مثل USPS Intelligent Mail وRoyal Mail وJapan Post. ويعرض كل نوع مثالًا على ما يقبله عندما تختاره.

لكي تبيع منتجًا في المتاجر، يجب أن يأتي رقم EAN أو UPC الخاص به من GS1، المنظمة التي تمنح أرقام المنتجات، عبر بادئة شركة مسجّلة باسمك. فالرقم الذي تخترعه قد يكون لمنتج شخص آخر، وتجار التجزئة يتحقّقون من ذلك. أما لمخزونك ورفوفك وأصولك وفعالياتك الخاصة، فأي رقم أو نص بصيغة Code 128 يفي بالغرض: يكفي أن يعني شيئًا لنظامك أنت.

</section>

<section class="page-section">

## اطبعه بحيث يُمسح

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>اترك الهامش الأبيض</h3>
<p>المساحة الفارغة حول الرمز جزء منه. تحتاج إليها الماسحات لتعرف أين يبدأ الرمز، فلا تقصّها أبدًا ولا تطبع نصًا ملاصقًا للأشرطة.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>غيّر الحجم ولا تمطّه</h3>
<p>غيّر حجم الباركود بالتساوي في الاتجاهين. فمطّ عرضه وحده يغيّر النسبة بين الأشرطة الرفيعة والعريضة، فلا يعود الرمز يُقرأ. ويبلغ عرض EAN-13 بحجمه القياسي ٣٧ مم.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>اختبره قبل الطباعة بالجملة</h3>
<p>اطبع نسخة واحدة وامسحها بهاتفك قبل أن تطلب ألف نسخة. الأسود على الأبيض هو الأضمن؛ أما الأشرطة الحمراء فلا تراها كثير من الماسحات الليزرية.</p>
</article>

</div>

</section>

<section class="page-section">

## امسح الباركود بهاتفك

في تطبيق NFC.cool المجاني [ماسح باركود](/ar/features/barcode-scanner/) يقرأ EAN وUPC وCode 128 وCode 39 وITF وCodabar وPDF417 وAztec وData Matrix وغيرها، واحدًا تلو الآخر في الوضع المجمّع لجرد المخزون، ويمكنه البحث عن رقم المنتج نيابةً عنك. هل تحتاج إلى رمز يحمل رابطًا؟ استخدم [مولّد رمز QR](/ar/tools/qr-code-generator/): فهو مصمّم لذلك، ويتيح لك اختيار الألوان.

</section>

<section class="page-hero nfc-reader-cta">

## امسح كل باركود

امسح الباركود ورموز QR، واحدًا تلو الآخر أو رفًّا كاملًا على التوالي، في تطبيق NFC.cool المجاني.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-ar&mt=8" class="landing-store-button is-apple" aria-label="التنزيل من App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="نزّل NFC.cool من App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-ar" class="landing-store-button is-google" aria-label="احصل عليه من Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="احصل على NFC.cool من Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">الأسئلة الشائعة حول مولّد الباركود</h2>

<details class="faq-item">
<summary>ما أنواع الباركود التي يمكنني إنشاؤها؟</summary>
<p>٩٠ نوعًا: رموز التجزئة (EAN وUPC وISBN وGS1 DataBar)، ورموز الشحن (GS1-128 وITF-14 وSSCC-18)، والرموز العامة (Code 128 وCode 39 وCode 93 وCodabar و2 of 5 وغيرها)، ورموز الرعاية الصحية، والرموز ثنائية الأبعاد (QR Code وData Matrix وPDF417 وAztec وMaxiCode وDotCode وHan Xin)، والرموز البريدية في الولايات المتحدة والمملكة المتحدة وهولندا واليابان وأستراليا.</p>
</details>

<details class="faq-item">
<summary>ما خانة التحقق؟</summary>
<p>الرقم الأخير في رقم EAN أو UPC أو ITF-14. يُحسب من الأرقام الأخرى، فيعرف الماسح متى أخطأ في قراءة أحدها. اكتب الرقم من دونها وستضيفها الأداة، أو اكتبه معها وستتحقّق الأداة منها.</p>
</details>

<details class="faq-item">
<summary>هل يمكنني استخدام هذا الباركود على منتجات أبيعها؟</summary>
<p>صورة الباركود لك تستخدمها في أي مكان. أما ما يهمّ فهو الرقم: تتوقّع المتاجر والأسواق الإلكترونية رقم EAN أو UPC مسجّلًا باسم شركتك لدى GS1. وما إن يصبح لديك هذا الرقم، ترسم هذه الأداة الباركود الخاص به.</p>
</details>

<details class="faq-item">
<summary>كيف أكتب بيانات GS1؟</summary>
<p>ضع كل معرّف تطبيق بين قوسين، متبوعًا بقيمته: (01) لرقم المنتج، و(10) للدفعة، و(17) لتاريخ انتهاء الصلاحية، مثل (01)09521234543213(10)ABC123. وتعرض أنواع GS1 هذه الصيغة مثالًا لها.</p>
</details>

<details class="faq-item">
<summary>هل أستخدم Code 128 أم Code 39؟</summary>
<p>Code 128 لكل جديد: فهو يحمل الحروف الصغيرة والرموز، وأكثر إحكامًا. ولا تختر Code 39 إلا عندما يطلبه نظام أو ماسح قديم.</p>
</details>

<details class="faq-item">
<summary>هل هو مجاني، وهل تُرسل بياناتي إلى أي مكان؟</summary>
<p>مجاني، دون حساب ودون حدّ. يُرسم الباركود في متصفّحك، ولا يُرفع أو يُخزَّن أيّ شيء تكتبه.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bc.empty": "اكتب رقم الباركود أو نصه، مثلًا {example}", "bc.ok": "امسحه مرة واحدة بهاتفك قبل أن تطبع دفعة كاملة.", "bc.err.check": "خانة التحقق غير مطابقة. احذف الرقم الأخير وستُضاف الخانة الصحيحة تلقائيًا.", "bc.err.tooLong": "هذا أطول مما يتّسع له {format}. اختصره، أو اختر نوعًا يحمل أكثر.", "bc.err.gs1": "يقبل {format} بيانات GS1 مع وضع كل معرّف تطبيق بين قوسين، مثل {example}", "bc.err.format": "لا يقبل {format} هذا. شكله المتوقّع: {example}", "bc.label": "{format}: {value}"}</script>
<script type="module" src="/tools/tools.mjs"></script>
