---
title: "مولّد مجاني لرمز QR لشبكة Wi-Fi: شارك شبكتك دون كلمة المرور"
slug: "tools/wifi-qr-code-generator"
description: "أنشئ رمز QR مجانيًا يتيح الانضمام إلى شبكة Wi-Fi لديك بمسحة واحدة، على iPhone وAndroid. دون كتابة كلمة المرور. نزّله بصيغة SVG أو PNG واطبعه لبيتك أو مقهاك أو مكتبك."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# مولّد رمز QR لشبكة Wi-Fi

اكتب اسم شبكتك وكلمة مرورها، واحصل على رمز QR يمسحه ضيوفك بالكاميرا للانضمام، دون كتابة ودون تهجئة كلمة المرور. الأداة مجانية، ولا تغادر كلمة المرور متصفّحك أبدًا.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">اسم الشبكة (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">كلمة المرور</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="كلمة المرور" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">الحماية</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA أو WPA2 أو WPA3 (معظم الشبكات)</option>
<option value="wep">WEP (أجهزة التوجيه القديمة)</option>
<option value="open">دون حماية (شبكة مفتوحة)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> الشبكة مخفيّة</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>اكتب اسم شبكة Wi-Fi لديك.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>تنزيل SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>تنزيل PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## كيف ينضمّ ضيوفك

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>وجّه الكاميرا</h3>
<p>على iPhone وعلى Android، يتعرّف تطبيق الكاميرا المدمج على رمز Wi-Fi. ولا حاجة إلى أي تطبيق إضافي.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>المس «انضمام»</h3>
<p>يعرض الهاتف اسم الشبكة وزر «انضمام». وبلمسة واحدة يصبحون متصلين بالإنترنت، دون أن يروا كلمة المرور أو يكتبوها.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>اطبعه حيث يسأل الناس</h3>
<p>بجانب جهاز التوجيه، أو على الثلاجة، أو على طاولة في مقهى، أو في قاعة اجتماعات. استخدم ملف SVG للطباعة: فهو يبقى حادًّا بأي حجم.</p>
</article>

</div>

</section>

<section class="page-section">

## أسرع من ذلك: وسم NFC لشبكة Wi-Fi

رمز QR يحتاج إلى الكاميرا، أما وسم NFC فلا يحتاج إلا إلى لمسة: تعرض هواتف Android الانضمام إلى الشبكة بمجرد أن تلامسه. ضع ملصقًا بجانب رمز QR، فيختار كل ضيف الطريقة التي تعمل على هاتفه. تشغل الشبكة المنزلية المعتادة نحو ١٠٠ بايت، لذا يكفي وسم NTAG213 الصغير، و[حاسبة سعة الوسوم](/ar/tools/nfc-tag-size-calculator/) تخبرك بذلك لشبكتك.

يكتب تطبيق NFC.cool المجاني [شبكات Wi-Fi على وسوم NFC](/ar/features/nfc-reader-writer/) على iPhone وAndroid، ويحوّل [استوديو رموز QR](/ar/features/qr-scanner/) فيه هذا الرمز إلى رمز بألوانك وشعارك في وسطه. وعلى Android يمكنك أيضًا كتابة وسم Wi-Fi مباشرةً في Chrome باستخدام [قارئ NFC عبر الإنترنت](/ar/online-nfc-reader/) الذي صنعته.

</section>

<section class="page-hero nfc-reader-cta">

## Wi-Fi بلمسة أو بمسحة

اكتب شبكة Wi-Fi على وسم NFC، أو صمّم رمز QR بشعارك وألوانك، في تطبيق NFC.cool المجاني.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-ar&mt=8" class="landing-store-button is-apple" aria-label="التنزيل من App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="نزّل NFC.cool من App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-ar" class="landing-store-button is-google" aria-label="احصل عليه من Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="احصل على NFC.cool من Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">الأسئلة الشائعة حول رمز QR لشبكة Wi-Fi</h2>

<details class="faq-item">
<summary>هل تعمل رموز QR لشبكات Wi-Fi على iPhone؟</summary>
<p>نعم. تقرأ كاميرا iPhone رموز QR لشبكات Wi-Fi منذ iOS 11، وتقرؤها هواتف Android في الكاميرا أو باستخدام Google Lens. يوجّه الضيوف الكاميرا ويلمسون «انضمام».</p>
</details>

<details class="faq-item">
<summary>هل من الآمن وضع كلمة مرور Wi-Fi في رمز QR؟</summary>
<p>يحمل الرمز كلمة المرور نصًا عاديًا، لذا يستطيع كل من يمسحه الانضمام، تمامًا كما يستطيع ذلك كل من يقرأ كلمة مرور مكتوبة على ورقة. ضعه حيث كنت ستضع الورقة، واستخدم شبكة للضيوف للزوّار إن كان جهاز التوجيه لديك يوفّرها.</p>
</details>

<details class="faq-item">
<summary>ماذا يحدث إذا غيّرت كلمة مرور Wi-Fi؟</summary>
<p>يتوقّف الرمز القديم عن العمل، لأن كلمة المرور بداخله. أنشئ رمزًا جديدًا هنا واطبعه من جديد. أما <a href="/ar/blog/nfc-tags-beginners-guide/">وسم NFC</a> فيمكن إعادة الكتابة عليه بدلًا من إعادة طباعته.</p>
</details>

<details class="faq-item">
<summary>هل تُرسل كلمة المرور إلى أي مكان؟</summary>
<p>لا. يُنشأ الرمز في متصفّحك، ولا يُرفع أو يُخزَّن أيّ شيء تكتبه.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"wifi.empty": "اكتب اسم شبكة Wi-Fi لديك.", "wifi.label": "رمز QR للانضمام إلى شبكة Wi-Fi {ssid}", "qr.size": "{b} بايت من البيانات، في رمز QR بحجم {m} × {m}.", "qr.dense": "هذا الرمز كثيف. اطبعه بعرض ٣ سم (١٫٢ بوصة) على الأقل.", "qr.tooLong": "هذا أكثر مما يتّسع له رمز QR واحد. اختصره، أو ضعه على صفحة ويب وأنشئ رمزًا لرابطها."}</script>
<script type="module" src="/tools/tools.mjs"></script>
