---
title: "مولّد رمز QR مجاني: دون تسجيل، ولا تنتهي صلاحيته أبدًا"
slug: "tools/qr-code-generator"
description: "أنشئ رمز QR مجانيًا لأي رابط أو نص، بألوانك، ونزّله بصيغة SVG أو PNG. دون تسجيل ودون تتبّع، ولا تنتهي صلاحية الرمز أبدًا لأنه يشير مباشرةً إلى رابطك."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# مولّد رمز QR

الصق رابطًا أو اكتب نصًا، واحصل على رمز QR يمكنك طباعته أو مشاركته فورًا. الأداة مجانية، ولا تحتاج إلى حساب، ويعمل الرمز إلى الأبد: فهو يحمل رابطك نفسه، لا تحويلًا يمرّ عبر خادم شخص آخر.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">رابط أو نص</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">تصحيح الأخطاء</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">منخفض: أصغر رمز، للشاشات</option>
<option value="M" selected>متوسط: مناسب لمعظم المطبوعات</option>
<option value="Q">مرتفع: للأسطح الخشنة والأماكن الخارجية</option>
<option value="H">الأعلى: يصمد أمام الخدوش والأوساخ</option>
</select>
<p class="tool-fieldset-title">لون الرمز</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="لون الرمز"/></div>
<p class="tool-fieldset-title">لون الخلفية</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="لون الخلفية"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>اكتب رابطًا أو نصًا.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>تنزيل SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>تنزيل PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## أنشئ رمزًا يُمسح في كل مرة

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>اجعل الرابط قصيرًا</h3>
<p>كل حرف يضيف نقاطًا. والرابط القصير يعطي رمزًا بوحدات كبيرة يقرؤه الهاتف من مسافة أبعد وفي إضاءة ضعيفة.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>داكن على فاتح</h3>
<p>أي لون يصلح ما دام الرمز أدكن بوضوح من خلفيته. أما الرمز الفاتح على خلفية داكنة فيُربك كثيرًا من الماسحات، لذا تنبّهك الأداة إليه.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>اطبعه بحجم كافٍ</h3>
<p>نحو ٢ سم (٠٫٨ بوصة) هو أصغر حجم لرمز يُمسح بهاتف في اليد؛ وأضف ١ سم لكل ١٠ سم من مسافة المسح. ويبقى ملف SVG حادًّا بأي حجم.</p>
</article>

</div>

</section>

<section class="page-section">

## لماذا لا تنتهي صلاحية هذا الرمز أبدًا

تنشئ مواقع كثيرة لرموز QR رمزًا «ديناميكيًا»: يحمل الرمز رابطها القصير، الذي يحوّل بدوره إلى رابطك. هذا يتيح لها عدّ مرات المسح، ويتيح لها أيضًا إيقاف رمزك عندما تنتهي فترة تجريبية أو ينقضي اشتراك. وقد توقّفت قوائم طعام ونشرات وعبوات مطبوعة عن العمل بهذه الطريقة.

الرمز الذي تنشئه هنا ثابت. فهو يحمل رابطك أو نصك نفسه، لذا يعمل دون هذا الموقع، ودون حساب، ودوني أنا. والوجه الآخر لذلك: لتغيير الوجهة، تنشئ رمزًا جديدًا. وإذا أردت تغيير وجهة رمز مطبوع لاحقًا، فاجعله يشير إلى صفحة تتحكّم فيها، وغيّر تلك الصفحة.

هل تريد الرمز بألوان علامتك التجارية وشعارك في وسطه؟ [استوديو رموز QR](/ar/features/qr-scanner/) في تطبيق NFC.cool المجاني يفعل ذلك، ويمسح التطبيق أيضًا كل أنواع رموز QR و[الباركود](/ar/tools/barcode-generator/). ولشبكات Wi-Fi وبيانات الاتصال أدوات مخصّصة: [مولّد رمز QR لشبكة Wi-Fi](/ar/tools/wifi-qr-code-generator/) و[مولّد رمز QR لبطاقة العمل](/ar/tools/business-card-qr-code-generator/). أو استغنِ عن الكاميرا تمامًا: [وسم NFC](/ar/blog/nfc-tags-beginners-guide/) يفتح الرابط نفسه بلمسة.

</section>

<section class="page-hero nfc-reader-cta">

## امسح رموز QR وصمّمها

امسح أي رمز QR أو باركود، وصمّم رموزًا بشعارك وألوانك، في تطبيق NFC.cool المجاني.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-ar&mt=8" class="landing-store-button is-apple" aria-label="التنزيل من App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="نزّل NFC.cool من App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-ar" class="landing-store-button is-google" aria-label="احصل عليه من Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="احصل على NFC.cool من Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">الأسئلة الشائعة حول مولّد رمز QR</h2>

<details class="faq-item">
<summary>هل مولّد رمز QR هذا مجاني حقًا؟</summary>
<p>نعم. دون حساب، ودون علامة مائية، ودون حدّ لعدد الرموز، ودون باقة مدفوعة. والرموز ملكك تستخدمها في أي مكان، بما في ذلك على المنتجات التي تبيعها.</p>
</details>

<details class="faq-item">
<summary>هل تنتهي صلاحية رموز QR؟</summary>
<p>لا. يحمل الرمز رابطك أو نصك مباشرةً، دون أي تحويل في المنتصف، لذا يظل يعمل ما دام الرابط الذي يشير إليه يعمل.</p>
</details>

<details class="faq-item">
<summary>هل يمكنني تغيير الرابط بعد طباعة الرمز؟</summary>
<p>ليس داخل الرمز نفسه: فالرمز الثابت يحمل الرابط الذي أُنشئ به. وإذا توقّعت أن تتغيّر الوجهة، فأنشئ الرمز لصفحة على موقعك الإلكتروني وحدّث تلك الصفحة متى احتجت.</p>
</details>

<details class="faq-item">
<summary>أيّ مستوى لتصحيح الأخطاء ينبغي أن أختار؟</summary>
<p>المتوسط يناسب معظم المطبوعات. اختر المرتفع أو الأعلى للرموز على الأسطح الخشنة أو في الأماكن الخارجية أو التي يُطبع شعار فوق وسطها؛ ويصبح الرمز أكثف في المقابل. أما المنخفض فيعطي أصغر رمز ويكفي للشاشة.</p>
</details>

<details class="faq-item">
<summary>SVG أم PNG؟</summary>
<p>SVG للطباعة وأدوات التصميم، لأنه يبقى حادًّا بأي حجم. وPNG للمستندات والعروض التقديمية والرسائل وكل مكان يحتاج إلى صورة؛ وعرضه ١٢٠٠ بكسل.</p>
</details>

<details class="faq-item">
<summary>هل ترى ما أضعه في الرمز؟</summary>
<p>لا. يُنشأ الرمز في متصفّحك، ولا يُرفع أو يُخزَّن أو يُحصى أيّ شيء تكتبه.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qrgen.empty": "اكتب رابطًا أو نصًا.", "qrgen.link": "يفتح {url} عند مسحه.", "qrgen.text": "يعرض هذا النص عند مسحه.", "qrgen.dense": "هذا الرمز كثيف. اطبعه بعرض ٣ سم (١٫٢ بوصة) على الأقل، أو استخدم رابطًا أقصر.", "qrgen.low": "هذان اللونان متقاربان جدًا: بعض الكاميرات لن تقرأ الرمز. اجعل الرمز أدكن أو الخلفية أفتح.", "qrgen.inverted": "الرمز الفاتح على خلفية داكنة لا يُمسح على كثير من الهواتف. بدّل بين اللونين.", "qrgen.label": "رمز QR: {text}", "qr.size": "{b} بايت من البيانات، في رمز QR بحجم {m} × {m}.", "qr.tooLong": "هذا أكثر مما يتّسع له رمز QR واحد. اختصره، أو ضعه على صفحة ويب وأنشئ رمزًا لرابطها."}</script>
<script type="module" src="/tools/tools.mjs"></script>
