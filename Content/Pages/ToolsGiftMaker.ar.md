---
title: "صانع هدايا NFC: هدية ثلاثية الأبعاد على وسم NFC"
slug: "tools/nfc-gift-maker"
description: "اكتب رسالة، واختر من بين 18 تغليفًا، واحصل مجانًا على رابط يُفتح كهدية ثلاثية الأبعاد. اكتبه على وسم NFC، ومن يلمس الوسم بهاتفه يفتح هديتك. دون تسجيل."
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# صانع هدايا NFC

اكتب رسالة، واختر تغليفًا، واحصل على رابط يُفتح كهدية ثلاثية الأبعاد. اكتبه على وسم NFC، ومن يلمس الوسم بهاتفه يسحب الشريط ويفتح هديتك. الأداة مجانية وتحافظ على خصوصيتك.

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">التغليف</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>كل المناسبات</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>عيد ميلاد</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>زفاف</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>مولود جديد</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>تخرّج</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>شكرًا</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>عيد الميلاد المجيد</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>حانوكا</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>رأس السنة القمرية</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>عيد الحب</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>رمضان</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>عيد الفطر</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>عيد الفصح</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>عيد الأم</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>عيد الأضحى</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>عيد الأب</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>المولد النبوي</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>ديوالي</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">إلى (اختياري)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">من (اختياري)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">رسالتك</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="عيد ميلاد سعيد! العشاء على حسابي."></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">رابط (اختياري)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">قسيمة أو أغنية أو فيديو أو ألبوم صور. يُفتح بزر أسفل رسالتك.</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">اكتب رسالة لتحصل على الرابط.</p>
<div data-gift-ready hidden>
<div class="tool-label">رابط هديتك</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="انسخ رابط الهدية">نسخ</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>معاينة</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## والآن اكتبها على وسم

نزّل تطبيق NFC.cool المجاني، والصق الرابط، واكتبه على وسم NFC. لا يستغرق ذلك دقيقة واحدة.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-ar&mt=8" class="landing-store-button is-apple" aria-label="التنزيل من App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="نزّل NFC.cool من App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-ar" class="landing-store-button is-google" aria-label="احصل عليه من Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="احصل على NFC.cool من Google Play" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>هل تستخدم حاسوبًا؟ امسح هذا الرمز بهاتفك لتتابع عليه بالهدية نفسها.</p>
</div>
-->

</section>

<section class="page-section">

## كيف تكتب هديتك على وسم NFC

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>احصل على تطبيق NFC.cool</h3>
<p>نزّله على الهاتف الذي ستكتب به الوسم. التطبيق مجاني على iPhone وAndroid.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>الصق الرابط كرابط ويب</h3>
<p>في التطبيق، انقر على <strong>اكتب NFC</strong>، واختر <strong>رابط الويب</strong>، ثم الصق رابط هديتك.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>قرّب هاتفك من الوسم</h3>
<p>ابدأ الكتابة ثم المس الوسم بهاتفك: بالحافة العلوية في iPhone، وبمنتصف الظهر في معظم هواتف Android. بعدها المسه مرة واحدة لتفتح الهدية بنفسك.</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">الأسئلة الشائعة حول هدايا NFC</h2>

<details class="faq-item">
<summary>هل يحتاج الشخص الآخر إلى التطبيق؟</summary>
<p>لا. يقرّب هاتفه من الوسم فتُفتح الهدية في متصفّحه. أجهزة iPhone بدءًا من XS وXR تقرأ الوسوم تلقائيًا، وكذلك هواتف Android عند تشغيل NFC.</p>
</details>

<details class="faq-item">
<summary>أيّ وسم NFC أشتري؟</summary>
<p>أيّ ملصق أو بطاقة فارغة من نوع NTAG213 أو NTAG215 أو NTAG216. الرسالة القصيرة يتسع لها NTAG213 الصغير. للرسائل أو الروابط الطويلة اختر NTAG215 أو NTAG216. تعرض لك الأداة الوسوم التي تتسع لهديتك.</p>
</details>

<details class="faq-item">
<summary>من يستطيع قراءة هديتي؟</summary>
<p>أيّ شخص يلمس الوسم بهاتفه أو لديه الرابط. الهدية كلها داخل الرابط وليست على خادم، ولا يُرسل إليّ أيّ شيء تكتبه هنا. لا تضع فيها كلمات مرور أو أسرارًا أخرى.</p>
</details>

<details class="faq-item">
<summary>هل تنتهي صلاحية الهدية؟</summary>
<p>لا. الهدية محفوظة على الوسم وتُفتح بقدر ما تشاء. لتغييرها، أنشئ رابطًا جديدًا واكتبه على الوسم نفسه ما دام غير مقفل.</p>
</details>

<details class="faq-item">
<summary>هل يمكنني إرسال هدية دون وسم؟</summary>
<p>نعم. أرسل الرابط في رسالة، وسيفتح الهدية ثلاثية الأبعاد نفسها.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "اكتب رسالة لتحصل على الرابط.", "gift.fits": "تتسع لها {tags}.", "gift.tooLong": "أطول من سعة الوسم. اختصر الرسالة أو الرابط.", "gift.insecure": "تفتح الهدايا الروابط الآمنة فقط. استخدم عنوانًا يبدأ بـ https.", "gift.invalid": "يبدو أن هذا الرابط غير صحيح. تحقّق من العنوان.", "gift.copyFailed": "منع متصفّحك النسخ. حدّد الرابط وانسخه يدويًا.", "gift.qr": "رمز QR يفتح هذه الهدية على هاتفك"}</script>
<script type="module" src="/tools/tools.mjs"></script>
