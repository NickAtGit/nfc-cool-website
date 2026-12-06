---
title: "أداة فكّ ترميز NDEF: فكّ ترميز بايتات وسوم NFC عبر الإنترنت"
slug: "tools/ndef-decoder"
description: "أداة مجانية عبر الإنترنت لفكّ ترميز NDEF وتحليله. الصق البايتات بالنظام الست عشري من وسم NFC أو من تفريغ للذاكرة أو من كتلة TLV، لترى كل سجلّ: الروابط والنصوص وبطاقات vCard وWi-Fi والملصقات الذكية والأعلام والبادئات."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# أداة فكّ ترميز NDEF

الصق البايتات الخام من وسم NFC وسأفكّك لك رسالة NDEF: كل سجلّ، ونوعه، وأعلامه، وما يقوله. وتقبل الأداة رسالة مجرّدة، أو كتلة TLV، أو تفريغًا لذاكرة NTAG بدءًا من الصفحة ٠، أو تفريغًا لـICODE، أو ملف NDEF من Type 4.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">البايتات من وسمك، بالنظام الست عشري</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">جرّب مثالًا</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## ما الذي تفهمه أداة فكّ الترميز

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>كل أنواع السجلّات</h3>
<p>الروابط مع توسيع بادئة URI الخاصة بها، والنصوص مع لغتها، وجهات اتصال vCard، وبيانات اعتماد Wi-Fi، والملصقات الذكية مع سجلّاتها الداخلية، وسجلّات تطبيقات Android، وأنواع MIME والأنواع الخارجية.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>أيًّا كان ما نسخته</h3>
<p>لا بأس بالمسافات والنقطتين والفواصل وفواصل الأسطر وبادئات <code>0x</code>. أجد الرسالة بنفسي: في البداية، أو داخل TLV، أو بعد حاوية الإمكانات في NTAG عند البايت ١٢، أو بعد طول ملف Type 4.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>البتات في الترويسة</h3>
<p>يعرض كل سجلّ بايت الأعلام مع شرح MB وME وCF وSR وIL، وصيغة اسم النوع، وطول الحمولة، وبايتاته الخام، لتتمكّن من فحص أي أداة ترميز بايتًا بايتًا.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>أيّ وسم تحتاج إليه</h3>
<p>بعد فكّ الترميز أخبرك بأصغر شريحة شائعة تتّسع لها الرسالة. أما <a href="/ar/tools/nfc-tag-size-calculator/">حاسبة سعة الوسوم</a> فتسير في الاتجاه المعاكس: تبني البايتات لك.</p>
</article>

</div>

</section>

<section class="page-section">

## قراءة سجلّ NDEF يدويًا

خذ المثال الذي تضعه NXP في ورقة بياناتها، `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`:

<div class="table-scroll">

| البايتات | الحقل | المعنى |
| --- | --- | --- |
| D1 | الأعلام | 1101 0001: بداية الرسالة، ونهاية الرسالة، وسجلّ قصير، وصيغة اسم النوع 1 (well-known) |
| 01 | طول النوع | طول النوع بايت واحد |
| 0C | طول الحمولة | تلي النوعَ حمولةٌ من ١٢ بايت |
| 55 | النوع | «U»، أي سجلّ URI |
| 01 | بادئة URI | الرمز 01 يعني http://www. |
| 6E 78 70 ... 66 63 | بقية URI | nxp.com/nfc |

</div>

وبجمع ذلك كله، يفتح الوسم `http://www.nxp.com/nfc`. والقائمة الكاملة لرموز البادئات وأنواع السجلّات الأخرى موجودة في [الدليل الشامل لوسوم NFC](/ar/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-hero nfc-reader-cta">

## استخرج البايتات من وسم

يقرأ <a href="/ar/features/nfc-reader-writer/">تطبيق NFC.cool</a> المجاني أي وسم ويعرض سجلّاته، وعلى iPhone وAndroid يستطيع تفريغ الذاكرة الخام للشريحة لتلصقها هنا. وعلى Android، يعرض <a href="/ar/online-nfc-reader/">قارئ NFC عبر الإنترنت</a> الذي صنعته سجلّات الوسم في المتصفّح.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-ar&mt=8" class="landing-store-button is-apple" aria-label="التنزيل من App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="نزّل NFC.cool من App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-ar" class="landing-store-button is-google" aria-label="احصل عليه من Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="احصل على NFC.cool من Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">الأسئلة الشائعة حول أداة فكّ ترميز NDEF</h2>

<details class="faq-item">
<summary>ما هو NDEF؟</summary>
<p>NDEF، أي صيغة تبادل بيانات NFC، هو الظرف الذي تستخدمه الهواتف لتخزين البيانات على <a href="/ar/blog/nfc-tags-beginners-guide/">وسوم NFC</a>. تحمل الرسالة سجلًّا واحدًا أو أكثر، ولكل سجلّ نوع (رابط، أو نص، أو جهة اتصال) وحمولة.</p>
</details>

<details class="faq-item">
<summary>هل يمكنني لصق تفريغ كامل للذاكرة؟</summary>
<p>نعم. لوسوم NTAG وUltralight، الصق التفريغ بدءًا من الصفحة ٠: أجد حاوية الإمكانات عند البايت ١٢ وأقرأ كتل TLV التي تليها. وتعمل أيضًا تفريغات ICODE التي تبدأ بحاوية الإمكانات.</p>
</details>

<details class="faq-item">
<summary>لماذا تقول الأداة إنها لم تجد رسالة NDEF؟</summary>
<p>ربما جاءت البايتات من وسم لم يُهيّأ قطّ لـNDEF، أو من قطاع MIFARE Classic مع مفاتيحه، أو من منتصف رسالة. جرّب اللصق بدءًا من أول بايت في ذاكرة المستخدم، أو من الصفحة ٠ في التفريغ.</p>
</details>

<details class="faq-item">
<summary>هل تُرفع البايتات التي ألصقها؟</summary>
<p>لا. تعمل أداة فكّ الترميز في متصفّحك، ولا يغادر جهازك أيّ شيء تلصقه.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "بايت", "common": "شائع", "decode.source.message": "قُرئت كرسالة NDEF مجرّدة.", "decode.source.tlv": "وجدتُ رسالة NDEF داخل كتلة TLV (03 ...).", "decode.source.type2Dump": "قُرئت كتفريغ لذاكرة Type 2 (NTAG وUltralight) بدءًا من الصفحة ٠.", "decode.source.type5Dump": "قُرئت كتفريغ لذاكرة Type 5 (ICODE وST25DV) بدءًا من حاوية الإمكانات.", "decode.source.type4File": "قُرئت كملف NDEF من Type 4 مع طوله المكوّن من بايتين.", "decode.err.empty": "الصق البايتات من وسمك بالنظام الست عشري.", "decode.err.notHex": "هذا ليس نظامًا ست عشريًا. استخدم فقط 0-9 وA-F، ولا بأس بالمسافات والنقطتين و0x.", "decode.err.odd": "ينقص رقم واحد: الأرقام الست عشرية تأتي أزواجًا.", "decode.err.noNdef": "لم أجد رسالة NDEF في هذه البايتات.", "decode.err.truncated": "تتوقّف الرسالة مبكرًا: ترويستها تعد ببايتات أكثر مما لصقت.", "decode.err.invalid": "هذه البايتات لا تشكّل رسالة NDEF صالحة.", "decode.empty": "الوسم مهيّأ لـNDEF لكنه لا يحمل أي سجلّات.", "decode.records": "عدد السجلّات {n}، بحجم إجمالي {b} بايت.", "decode.record1": "سجلّ واحد، بحجم إجمالي {b} بايت.", "decode.fit": "تتّسع هذه الرسالة على {chip}، أصغر الوسوم الشائعة التي تتّسع لها.", "decode.fitRare": "هذه الرسالة أكبر من الوسوم الشائعة، وأصغر شريحة تتّسع لها هي {chip}.", "decode.record": "السجلّ {n}", "kind.uri": "رابط", "kind.phone": "هاتف", "kind.email": "بريد إلكتروني", "kind.sms": "رسالة SMS", "kind.location": "موقع", "kind.text": "نص", "kind.vcard": "بطاقة جهة اتصال", "kind.wifi": "شبكة Wi-Fi", "kind.smartPoster": "ملصق ذكي (Smart Poster)", "kind.androidApp": "تطبيق Android", "kind.mime": "بيانات MIME", "kind.external": "نوع خارجي", "kind.empty": "سجلّ فارغ", "kind.chunk": "سجلّ مجزّأ", "kind.unknown": "سجلّ غير معروف", "field.tnf": "صيغة اسم النوع", "field.type": "النوع", "field.id": "معرّف السجلّ", "field.payload": "الحمولة", "field.flags": "الأعلام", "field.lang": "اللغة", "field.encoding": "الترميز", "field.prefix": "بادئة URI", "field.ssid": "الشبكة", "field.auth": "الحماية", "field.key": "كلمة المرور", "field.name": "الاسم", "field.raw": "البايتات الخام", "field.offset": "الإزاحة", "value.binary": "(بيانات ثنائية، راجع البايتات الخام)", "value.none": "(لا شيء)"}</script>
<script type="module" src="/tools/tools.mjs"></script>
