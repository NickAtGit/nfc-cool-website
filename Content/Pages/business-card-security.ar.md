---
title: "الأمان في NFC.cool Business Card: كيف نحمي بياناتك"
slug: "business-card/security"
description: "كيف يحمي NFC.cool Business Card بطاقاتك وجهات اتصالك والعملاء المحتملين لفريقك: التشفير، والوصول، وما نحتفظ به ولأي مدة، وكيف تبلّغ عن مشكلة."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# الأمان في NFC.cool Business Card

بطاقتك وجهات الاتصال التي تجمعها والعملاء المحتملون لفريقك ملكٌ لك. نحميها أثناء انتقالها وحيث تُخزَّن وداخل فريقك، ولا نحتفظ إلا بما نحتاج إليه وللمدة التي نحتاج إليها، ولا نبيع أي شيء منها أبدًا. توضّح هذه الصفحة كيف نفعل ذلك، وتربط كل نقطة بالموضع الذي نلتزم فيه بها.

<p class="landing-hero-trust">آخر مراجعة في ٨ ديسمبر ٢٠٢٦</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="شاشة إعدادات الملف الشخصي على هاتف بجانب قفل يُفتح ثم يُغلق من جديد" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## أثناء الانتقال

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>HTTPS في كل اتصال</h3><p>لا تتواصل التطبيقات وصفحات البطاقات ولوحة الإدارة على الويب مع خوادمنا إلا عبر HTTPS، ويُطلب من المتصفحات ألا تستخدم غيره. <a href="/privacy/business-card/#security">سياسة الخصوصية</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>اتصال مشفّر بقاعدة البيانات</h3><p>ولا يصل خادمنا إلى قاعدة بياناته إلا عبر اتصال مشفّر كذلك.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>webhooks موقَّعة</h3><p>يحمل كل webhook نرسله إلى فريق توقيعًا وطابعًا زمنيًا، ليتمكّن النظام المستقبِل من التحقق من أنه صادر منا وأنه لم يُعَد إرساله. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">اتفاقية معالجة البيانات، الملحق ٢</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>شهادات لنطاقك الخاص</h3><p>عندما يشغّل فريق بطاقاته على نطاقه الخاص، نحصل على الشهادة الخاصة به ونجدّدها، فتكون تلك الروابط مشفّرة هي أيضًا.</p></article>
</div>

</section>

<section class="page-section">

## أين تُخزَّن

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>مشفّرة أثناء التخزين</h3><p>تعمل قاعدة بياناتنا على خدمة قواعد البيانات المُدارة من DigitalOcean، التي تشفّر البيانات المخزّنة فيها.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>كلمات المرور ورموز PIN</h3><p>تُخزَّن كلمات المرور على هيئة تجزئات مملّحة، ولا تُخزَّن نصًا أبدًا. ويُخزَّن رمز PIN للبطاقة الخاصة مشفّرًا. <a href="/privacy/business-card/#security">سياسة الخصوصية</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>الرموز المميّزة</h3><p>لا نحتفظ إلا بتجزئة لكل رمز وصول مميّز إلى واجهة API الخاصة بالفريق ولمساعدي الذكاء الاصطناعي. وتُخزَّن الرموز المميّزة القادمة من HubSpot وSalesforce مشفّرة.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>الملفات الخاصة تبقى خاصة</h3><p>تُخزَّن صورة السيلفي المرفقة بجهة اتصال وملفات تصدير بياناتك بشكل خاص. ولا تُفتح إلا عبر رابط موقَّع تنتهي صلاحيته بعد ساعة للسيلفي وبعد ٦٠ ثانية لملف التصدير.</p></article>
</div>

</section>

<section class="page-section">

## من يمكنه الوصول

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>الأدوار في الفريق</h3><p>مالك أو مشرف أو مدير أو مسؤول فوترة أو عضو. لا يرى الأعضاء إلا بطاقاتهم وجهات اتصالهم. ولا يرى مسؤول الفوترة أي جهات اتصال على الإطلاق. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">اتفاقية معالجة البيانات، الملحق ٢</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>تسجيل الخروج من كل مكان</h3><p>تسجّل التطبيقات الدخول برموز وصول مميّزة صالحة لمدة ١٥ دقيقة. ويؤدي «تسجيل الخروج من كل مكان» أو تغيير كلمة المرور أو إعادة تعيينها إلى إنهاء كل الجلسات الأخرى فورًا.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>رموز مميّزة لمساعدي الذكاء الاصطناعي</h3><p>يصل الرمز المميّز إلى فريق واحد، ولا يملك سوى صلاحية القراءة ما لم تسمح بالتغييرات، وتنتهي صلاحيته بعد ٩٠ يومًا ما لم تختر غير ذلك، ويتوقف عندما يغادر صاحبه الفريق. ويرى المشرفون كل طلب يجريه.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>حدود ضد التخمين</h3><p>لتسجيل الدخول وإدخال رمز PIN ونماذج التواصل حدٌّ لعدد المحاولات. ولا نحتفظ بالعدّادات أكثر من يوم واحد.</p></article>
</div>

</section>

<section class="page-section">

## كيف نعمل

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>مراجعات أمنية داخلية منتظمة</h3><p>نراجع الخدمة بانتظام بحثًا عن مشكلات أمنية ونصلح ما نجده. وتُشغَّل مجموعة الاختبارات كاملة قبل كل إصدار، ولا يُطرح شيء إذا فشلت.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>أقل الصلاحيات على الخادم</h3><p>تعمل الخدمة دون صلاحيات المسؤول، ويتطلب وصولنا الإداري نحن المصادقة الثنائية. وعندما تقرأ الخدمة موقعًا إلكترونيًا نيابةً عنك، مثلًا لإنشاء بطاقة من موقعك، فإنها لا تصل إلا إلى العناوين العامة، ولا تصل أبدًا إلى شبكتنا الداخلية.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>سجلات بمحتوى أقل</h3><p>نحذف رموز PIN ورموز تسجيل الدخول من سجلات الطلبات لدينا، وتبقى هذه السجلات على خادمنا وتُحذف بعد ١٤ يومًا. وتصل تقارير الأخطاء إلى Sentry دون عناوين IP أو بيانات اتصال أو عناوين بريد إلكتروني أو رموز PIN أو رموز مميّزة. <a href="/privacy/business-card/#technical-data-errors-and-security">سياسة الخصوصية</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>نسخ احتياطية تنتهي صلاحيتها</h3><p>تبقى البيانات المحذوفة في النسخ الاحتياطية لقاعدة بياناتنا لمدة تصل إلى ٧ أيام، إلى أن يُكتب فوق هذه النسخ. <a href="/privacy/business-card/#how-long-we-keep-data">مدة احتفاظنا بالبيانات</a></p></article>
</div>

</section>

<section class="page-section">

## بياناتك وقرارك

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>صدّر كل شيء</h3><p>نزّل كل بياناتك في ملف ZIP في أي وقت من لوحة الإدارة على الويب أو من التطبيق. <a href="/privacy/business-card/#download-your-data">نزّل بياناتك</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>احذف حسابك</h3><p>من التطبيق أو من لوحة الإدارة على الويب أو عبر البريد الإلكتروني. ويُحذف حسابك وبطاقاتك وجهات الاتصال التي عليها. <a href="/privacy/business-card/#delete-your-account">احذف حسابك</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>لا نبيعها أبدًا</h3><p>لا نبيع بياناتك ولا جهات الاتصال التي تجمعها، ولا نستخدم عملاءك المحتملين لأي غرض خاص بنا. <a href="/privacy/business-card/">سياسة الخصوصية</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>حقوقك بموجب GDPR</h3><p>الوصول والتصحيح والحذف وتقييد المعالجة وقابلية النقل والاعتراض. ونردّ خلال شهر واحد. <a href="/privacy/business-card/#your-rights">حقوقك</a></p></article>
</div>

</section>

<section class="page-section">

## للفرق

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>اتفاقية معالجة بيانات لكل فريق</h3><p>اتفاقيتنا بموجب المادة ٢٨ من GDPR جزء من شروطنا وتسري على كل فريق، دون أن تحتاج إلى توقيع أي شيء. <a href="/terms/business-card/dpa/">اتفاقية معالجة البيانات</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>كل معالج فرعي مذكور بالاسم</h3><p>نذكر الخدمات التي تعالج بيانات فريقك، مع مكان كل منها والضمانة المعتمدة لها. ونُبلغ المالكين قبل ٣٠ يومًا من إضافة أي منها أو استبداله. <a href="/terms/business-card/dpa/#annex-3-subprocessors">المعالجون الفرعيون</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>نُبلغك خلال ٤٨ ساعة</h3><p>إذا طال خرقٌ بيانات فريقك، نراسل مالكي الفريق عبر البريد الإلكتروني دون تأخير غير مبرَّر، وخلال ٤٨ ساعة حيثما أمكننا ذلك. <a href="/terms/business-card/dpa/#11-personal-data-breaches">خروقات البيانات الشخصية</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>العملاء المحتملون يبقون لدى الفريق</h3><p>عندما يغادر أحدهم، تبقى البطاقات وجهات الاتصال لدى فريقك. وعندما تحذف الفريق، تختار أنت ما يحدث لها. <a href="/terms/business-card/dpa/#13-return-and-deletion">الإرجاع والحذف</a></p></article>
</div>

تستضيف DigitalOcean خادمنا وقاعدة بياناتنا وملفاتنا في مراكز بياناتها في منطقة نيويورك بالولايات المتحدة. وتوضّح [سياسة الخصوصية](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu) كيف نحمي كل نقل للبيانات إلى خارج الاتحاد الأوروبي. ويسعدنا أن نجيب عن استبيانات الأمان: [أرسل إلينا استبيانك](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## هل وجدت مشكلة أمنية؟

من فضلك [راسلنا](mailto:info@nfc.cool?subject=Security) أولًا، واذكر ما وجدته وكيف يمكن تكراره. سنردّ بسرعة ونصلح المشكلة ونخبرك عندما تُصلَح. ونرجو ألا تطّلع على بيانات الآخرين أو تعطّل الخدمة أثناء بحثك.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">هل أنت مستعد لإعداد فريقك؟</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
