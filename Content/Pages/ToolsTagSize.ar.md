---
title: "حاسبة سعة وسوم NFC: أي وسم NFC أحتاج؟"
slug: "tools/nfc-tag-size-calculator"
description: "حاسبة مجانية لذاكرة وسوم NFC. اكتب رابطًا أو نصًا أو جهة اتصال أو شبكة Wi-Fi لترى حجم NDEF الدقيق بالبايت، وما إذا كان يتّسع على NTAG213 أو NTAG215 أو NTAG216 أو على شريحة أخرى."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# حاسبة سعة وسوم NFC

هل يتّسع رابطك على NTAG213، أم تحتاج إلى NTAG215؟ اكتب ما تريد وضعه على الوسم، وسأحسب البايتات الدقيقة التي يكتبها الهاتف، بما فيها الغلاف، ثم أعرض لك كل وسم يتّسع له.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">ما الذي سيُكتب على الوسم</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">رابط</option>
<option value="text">نص</option>
<option value="contact">بطاقة جهة اتصال (vCard)</option>
<option value="wifi">شبكة Wi-Fi</option>
<option value="phone">رقم الهاتف</option>
<option value="email">بريد إلكتروني</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="الرابط"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="اكتب نصك هنا" aria-label="النص"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="الاسم الكامل" aria-label="اسم جهة الاتصال"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="الهاتف (اختياري)" aria-label="الهاتف، اختياري"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="البريد الإلكتروني (اختياري)" aria-label="البريد الإلكتروني، اختياري"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="الشركة (اختياري)" aria-label="الشركة، اختياري"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="الموقع الإلكتروني (اختياري)" aria-label="الموقع الإلكتروني، اختياري"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="اسم الشبكة (SSID)" aria-label="اسم شبكة Wi-Fi"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="كلمة المرور" aria-label="كلمة مرور Wi-Fi"/>
<select class="nfc-reader-select" data-k="security" aria-label="حماية Wi-Fi">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">مفتوحة (دون كلمة مرور)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="رقم الهاتف" aria-label="رقم الهاتف"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="عنوان البريد الإلكتروني" aria-label="عنوان البريد الإلكتروني"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="الموضوع (اختياري)" aria-label="موضوع البريد الإلكتروني، اختياري"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>٢٠</span><small>بايت</small></p>
<p class="tool-result-note" data-ts-summary>يبلغ حجم رسالة NDEF لهذا الرابط ٢٠ بايت، وهي تتّسع على كل وسم في الجدول أدناه.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>البايتات المراد كتابتها (Type 2 TLV، بالنظام الست عشري)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/ar/tools/ndef-decoder/" hidden>افتح هذه البايتات في أداة فكّ ترميز NDEF</a></details>
</div>
</div>

</section>

<section class="page-section">

## كم يتّسع على كل وسم NFC

هذه هي الأرقام التي تستخدمها الحاسبة، لرابط واحد يبدأ بـ`https://`. منطقة NDEF هي ما تعرضه حاوية الإمكانات في الشريحة، ويُقتطع منها الغلاف المحيط برسالتك (ترويسة TLV وعلامة نهايتها، أو طول من بايتين على شرائح Type 4).

<div class="table-scroll">

| الوسم | منطقة NDEF | أحرف الرابط بعد https:// | يعمل على iPhone |
| --- | --- | --- | --- |
| NTAG210، Ultralight EV1 48 B | ٤٨ بايت | ٤٠ | نعم |
| NTAG212 | ١٢٨ بايت | ١١٥ | نعم |
| Ultralight EV1 128 B | ١٢٨ بايت | ١٢٠ | نعم |
| ICODE SLIX | ١٠٨ بايت | ١٠٠ | نعم |
| NTAG213 | ١٤٤ بايت | ١٣١ | نعم |
| NTAG 424 DNA | ملف NDEF بسعة ٢٥٦ بايت | ٢٤٩ | نعم |
| ICODE SLIX2 | ٣١٢ بايت | ٢٩٩ | نعم |
| NTAG215 | ٤٩٦ بايت | ٤٨٣ | نعم |
| NTAG216 | ٨٧٢ بايت | ٨٥٩ | نعم |
| DESFire EV3 2K | حتى ٢٠٤٨ بايت | حتى ٢٠٣٨ | نعم |

</div>

الثلاثة التي ستجدها في كل متجر تقريبًا هي NTAG213 وNTAG215 وNTAG216. وخلاصتي باختصار: NTAG213 للرابط، وNTAG215 لبطاقة جهة اتصال، وNTAG216 فقط عندما يجب أن تُخزَّن بطاقة vCard كبيرة أو نص طويل على الوسم نفسه. الوسوم التي أشتريها بنفسي موجودة في صفحة [وسوم NFC التي أوصي بها](/ar/affiliate-links/)، وإن أردت التعمّق أكثر، فكل شريحة مشروحة في [الدليل الشامل لوسوم NFC](/ar/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-section">

## كيف أحسب البايتات

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>السجلّ</h3>
<p>يتحوّل محتواك إلى سجلّ NDEF: بايت للأعلام، وطول النوع، وطول الحمولة، والنوع، ثم الحمولة. ويُختصر الرابط في الطريق: تصبح <code>https://</code> بايت بادئة واحدًا.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>الغلاف</h3>
<p>على وسوم NTAG وUltralight وICODE تقبع الرسالة داخل TLV: بايت واحد للنوع، وبايت واحد للطول (ثلاثة بايتات بدءًا من ٢٥٥ بايت)، وعلامة نهاية. كما تحتفظ NTAG213 أو NTAG212 بحالة المصنع بـLock Control TLV حجمه ٥ بايتات.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>الحكم</h3>
<p>إذا اتّسعت الرسالة مع غلافها في منطقة NDEF على الشريحة، فهي تتّسع. وهذه هي القواعد نفسها التي يستخدمها تطبيقي NFC.cool عندما يكتب على وسم، لذا تطابق الأرقام ما يحدث على وسم حقيقي.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## اكتبه على وسم

هل وجدت الوسم المناسب؟ تطبيق NFC.cool المجاني <a href="/ar/features/nfc-reader-writer/">يكتب أكثر من ٢٥ نوعًا من البيانات</a>، من الروابط وجهات الاتصال إلى شبكات Wi-Fi، على iPhone وAndroid، ويخبرك بالشريحة الدقيقة والذاكرة الفارغة في أي وسم تقرّبه من هاتفك.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-ar&mt=8" class="landing-store-button is-apple" aria-label="التنزيل من App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="نزّل NFC.cool من App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-ar" class="landing-store-button is-google" aria-label="احصل عليه من Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="احصل على NFC.cool من Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">الأسئلة الشائعة حول سعة وسوم NFC</h2>

<details class="faq-item">
<summary>كم حرفًا يتّسع على NTAG213؟</summary>
<p>١٣١ حرفًا من الرابط بعد https:// على NTAG213 بحالة المصنع. تملك الشريحة ١٤٤ بايت من ذاكرة المستخدم، ويأخذ منها Lock Control TLV الذي يأتي من المصنع وغلاف NDEF وترويسة السجلّ وبايت البادئة ١٣ بايت. أما النص العادي فيتّسع منه أقل بقليل، لأن سجلّ النص يخزّن أيضًا رمز لغته.</p>
</details>

<details class="faq-item">
<summary>هل تتّسع بطاقة vCard على NTAG213؟</summary>
<p>غالبًا لا. جهة اتصال فيها اسم وهاتف وبريد إلكتروني وموقع إلكتروني تشغل نحو ١٣٠ بايت من بيانات vCard، ومع ترويسة السجلّ والغلاف تزيد على سعة NTAG213 بنحو ٩ بايتات، لذا ستحتاج إلى NTAG215 أو NTAG216. وبطاقة vCard الخام محدودة جدًا حتى عندما تتّسع: فجهاز iPhone لا يفتح بيانات vCard من وسم من تلقاء نفسه، بل فقط مع تطبيق جاهز لقراءتها (<a href="/ar/blog/vcard-nfc-iphone-not-working/">أشرح السبب هنا</a>)، ولا مكان فيها لصورة أو شعار، وكل مسمى وظيفي أو رقم جديد يعني إعادة الكتابة على الوسم. لهذا بنيتُ <a href="/ar/business-card/">NFC.cool Business Card</a>: فهو يضع رابطًا قصيرًا إلى بطاقتك على أي وسم، بما في ذلك NTAG213. تُفتح البطاقة على iPhone وAndroid دون تطبيق، وتغيّر بياناتك في أي وقت دون أن تلمس الوسم، ويستطيع من تقابلهم أن يرسلوا إليك بياناتهم.</p>
</details>

<details class="faq-item">
<summary>لماذا يعرض تطبيقي ذاكرة أقل مما في ورقة بيانات الشريحة؟</summary>
<p>تذكر أوراق البيانات الذاكرة الإجمالية، وهي تشمل الرقم التسلسلي وبتات القفل وصفحات الإعدادات. أما ما يمكنك استخدامه فهو منطقة NDEF، وعلى NTAG215 وNTAG216 تعلن حاوية الإمكانات التي تضعها NXP نفسها ٤٩٦ و٨٧٢ بايت، أي أقل بقليل من ذاكرة المستخدم فيهما. والتطبيقات التي تعرض الرقم الأصغر محقّة.</p>
</details>

<details class="faq-item">
<summary>هل الرابط الأقصر أفضل؟</summary>
<p>نعم. الرابط القصير يتّسع على أصغر الوسوم وأرخصها، ويُقرأ أسرع. وإذا كان رابطك طويلًا، فإن خدمة لاختصار الروابط أو صفحة على نطاقك الخاص تُبقيه ضمن سعة NTAG213.</p>
</details>

<details class="faq-item">
<summary>هل هذه الحاسبة مجانية؟</summary>
<p>مجانية تمامًا، ودون تسجيل. تعمل في متصفّحك، لذا لا يغادر جهازك أيّ شيء تكتبه.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "بايت", "fits": "يتّسع، ويتبقّى {n} بايت", "fitsExact": "يتّسع تمامًا", "tooBig": "أكبر بمقدار {n} بايت", "smallest": "اختر {chip}: أصغر الوسوم الشائعة التي تتّسع له.", "smallestRare": "أكبر من وسوم NTAG213 و215 و216 الشائعة. أصغر شريحة تتّسع له هي {chip}.", "noneFits": "هذا أكبر من كل الوسوم هنا. ضع المحتوى على صفحة ويب واكتب رابطها على الوسم بدلًا منه.", "empty": "اكتب شيئًا لترى حجمه.", "common": "شائع"}</script>
<script type="module" src="/tools/tools.mjs"></script>
