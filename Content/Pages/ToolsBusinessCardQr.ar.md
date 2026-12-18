---
title: "مولّد مجاني لرمز QR لبطاقة العمل (vCard QR)"
slug: "tools/business-card-qr-code-generator"
description: "أنشئ رمز vCard QR مجانيًا لبطاقة عملك. كل من يمسحه يحفظ اسمك وهاتفك وبريدك الإلكتروني وشركتك في جهات اتصاله بلمسة واحدة. نزّله بصيغة SVG أو PNG، دون تسجيل."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# مولّد رمز QR لبطاقة العمل

اكتب بياناتك واحصل على رمز QR يحفظك كجهة اتصال: يلمس من يمسحه الشاشة مرة واحدة، فيصبح اسمك ورقمك وبريدك الإلكتروني في هاتفه. الأداة مجانية، ودون تسجيل، ولا تغادر بياناتك متصفّحك أبدًا.

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="الاسم الأول" aria-label="الاسم الأول" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="اسم العائلة" aria-label="اسم العائلة" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="المسمى الوظيفي" aria-label="المسمى الوظيفي" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="الشركة" aria-label="الشركة" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="الهاتف المحمول" aria-label="الهاتف المحمول" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="هاتف العمل" aria-label="هاتف العمل"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="البريد الإلكتروني" aria-label="البريد الإلكتروني" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="الموقع الإلكتروني" aria-label="الموقع الإلكتروني" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">العنوان (اختياري)</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="الشارع" aria-label="الشارع" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="الرمز البريدي" aria-label="الرمز البريدي" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="المدينة" aria-label="المدينة" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="البلد" aria-label="البلد" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>أضف على الأقل الاسم الأول أو اسم العائلة.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>تنزيل SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>تنزيل PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## طباعته على بطاقة عملك

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>استخدم SVG للطباعة</h3>
<p>ملف SVG رسم متّجهي، لذا يبقى حادًّا بأي حجم. أرسله إلى المطبعة أو ضعه في Canva أو Illustrator أو InDesign. أما ملف PNG، بعرض ١٢٠٠ بكسل، فهو للعروض التقديمية والبريد الإلكتروني والويب.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>اطبعه بحجم كافٍ</h3>
<p>اجعل عرضه ٢ سم (٠٫٨ بوصة) على الأقل، و٣ سم عندما تملأ حقولًا كثيرة، لأن كل حقل إضافي يجعل الرمز أكثف. واترك الحاشية البيضاء حوله: فالماسحات تحتاج إلى هذه المنطقة الهادئة.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>امسحه قبل أن تطبعه</h3>
<p>وجّه كاميرا هاتفك نحو الشاشة وتأكّد من أنها تعرض إضافة جهة اتصال بالبيانات الصحيحة. الاختبار يكلّفك ثانية واحدة، أما علبة من البطاقات المعاد طبعها فتكلّف أكثر بكثير.</p>
</article>

</div>

</section>

<section class="page-section">

## المشكلة في رمز vCard QR

يحمل رمز vCard QR بياناتك نفسها، لذا لا يمكن أن يتغيّر أبدًا. رقم هاتف جديد، أو وظيفة جديدة، أو بريد إلكتروني جديد: تصبح كل بطاقة مطبوعة قديمة، والحل الوحيد هو إعادة الطباعة. وتعرض <a href="/ar/tools/business-card-cost-calculator/">حاسبة تكلفة بطاقات العمل</a> كم تبلغ تكلفة إعادة الطباعة هذه على الفريق.

لهذا بنيتُ نوعًا مختلفًا من البطاقات. مع تطبيقي **NFC.cool Business Card**، يشير رمز QR وبطاقة NFC الخاصّان بك إلى بطاقتك الرقمية بدلًا من أن يحملا نسخة منها. وعندما يتغيّر شيء، تعدّل البطاقة مرة واحدة، فتعرض كل رموز QR والوسوم التي وزّعتها يومًا البيانات الجديدة. ويظل الآخرون يحفظونك في جهات اتصالهم بلمسة واحدة، والخطة المجانية تشمل ذلك.

<div class="tap-cta-buttons">
<a href="/ar/business-card/" class="landing-cta-button">تعرّف على تطبيق Business Card</a>
<a href="/ar/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">NFC أم رمز QR؟</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## رمز QR لا يصبح قديمًا أبدًا

أنشئ بطاقة عملك الرقمية المجانية على iPhone أو Android. شاركها برمز QR أو بلمسة NFC أو برابط، وغيّرها متى شئت.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-ar&mt=8" class="landing-store-button is-apple" aria-label="التنزيل من App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="نزّل NFC.cool Business Card من App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-ar" class="landing-store-button is-google" aria-label="احصل عليه من Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="احصل على NFC.cool Business Card من Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">الأسئلة الشائعة حول رمز QR لبطاقة العمل</h2>

<details class="faq-item">
<summary>ماذا يحدث عندما يمسح أحدهم رمز QR؟</summary>
<p>يتعرّف تطبيق الكاميرا على iPhone وAndroid على بطاقة جهة الاتصال ويعرض إضافتها. وبلمسة واحدة، يُحفظ اسمك وأرقام هاتفك وبريدك الإلكتروني وشركتك وموقعك الإلكتروني في جهات اتصاله. ولا حاجة إلى أي تطبيق ولا إلى اتصال بالإنترنت.</p>
</details>

<details class="faq-item">
<summary>هل تنتهي صلاحية رمز QR؟</summary>
<p>لا. بياناتك موجودة داخل الرمز نفسه، لذا يعمل إلى الأبد، دون حساب ودون خادم وراءه. والوجه الآخر لذلك أنه لا يمكن تحديثه: فإذا تغيّرت بياناتك، تنشئ رمزًا جديدًا.</p>
</details>

<details class="faq-item">
<summary>أيّ صيغة ينبغي أن أنزّل؟</summary>
<p>SVG لكل ما يُطبع، لأنه رسم متّجهي ويبقى حادًّا بأي حجم. وPNG للعروض التقديمية والبريد الإلكتروني والمواقع الإلكترونية.</p>
</details>

<details class="faq-item">
<summary>هل يمكنني وضع شعاري في رمز QR؟</summary>
<p>ليس في هذا الرمز: فهو يبقيه بسيطًا كي يُمسح من بطاقة صغيرة. أما <a href="/ar/business-card/">بطاقة العمل الرقمية</a> فتعرض شعارك وألوانك عندما يفتحها أحدهم، ويبقى رمز QR الخاص بها صغيرًا لأنه لا يحمل سوى رابط.</p>
</details>

<details class="faq-item">
<summary>هل هو مجاني حقًا؟</summary>
<p>نعم، دون تسجيل، ودون علامة مائية، ودون حدّ. يُنشأ الرمز في متصفّحك، ولا تُرفع بياناتك أبدًا.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qr.empty": "أضف على الأقل الاسم الأول أو اسم العائلة.", "qr.size": "{b} بايت من البيانات، في رمز QR بحجم {m} × {m}.", "qr.dense": "هذا الرمز كثيف. اطبعه بعرض ٣ سم (١٫٢ بوصة) على الأقل، أو احذف العنوان والملاحظة.", "qr.label": "رمز QR يحفظ {name} كجهة اتصال", "qr.tooLong": "هذا أكثر مما يتّسع له رمز QR واحد. اختصره، أو ضعه على صفحة ويب وأنشئ رمزًا لرابطها."}</script>
<script type="module" src="/tools/tools.mjs"></script>
