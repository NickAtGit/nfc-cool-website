---
title: "Ücretsiz kartvizit QR kod oluşturucu (vCard QR)"
slug: "tools/business-card-qr-code-generator"
description: "Kartvizitin için ücretsiz vCard QR kod oluştur. Tarayan herkes adını, telefonunu, e-postanı ve şirketini tek dokunuşla rehberine kaydeder. SVG ya da PNG olarak indir, kayıt yok."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Kartvizit QR kod oluşturucu

Bilgilerini yaz, seni kişi olarak kaydeden bir QR kod al: tarayan kişi bir kez dokunur ve adın, numaran, e-postan telefonuna girer. Ücretsiz, kayıt istemez ve bilgilerin tarayıcından hiç çıkmaz.

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="Ad" aria-label="Ad" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="Soyad" aria-label="Soyad" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="Unvan" aria-label="Unvan" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Şirket" aria-label="Şirket" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="Cep telefonu" aria-label="Cep telefonu" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="İş telefonu" aria-label="İş telefonu"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="E-posta" aria-label="E-posta" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="Web sitesi" aria-label="Web sitesi" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">Adres (isteğe bağlı)</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="Sokak ve numara" aria-label="Sokak ve numara" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="Posta kodu" aria-label="Posta kodu" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="Şehir" aria-label="Şehir" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="Ülke" aria-label="Ülke" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>En azından ad ya da soyad ekle.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVG indir</button>
<button type="button" class="landing-cta-button" data-qr-png>PNG indir</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Kartvizitine basarken

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>Baskı için SVG kullan</h3>
<p>SVG vektördür, bu yüzden her boyutta keskin kalır. Matbaana gönder ya da Canva, Illustrator veya InDesign'a sürükle. 1200 piksel genişliğindeki PNG ise sunumlar, e-posta ve web için.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>Yeterince büyük bas</h3>
<p>En az 2 cm (0,8 inç) genişlikte tut, çok alan dolduruyorsan 3 cm, çünkü her ek alan kodu sıklaştırır. Çevresindeki beyaz kenarı bırak: tarayıcıların o boş alana ihtiyacı var.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Basmadan önce tara</h3>
<p>Telefonunun kamerasını ekrana tut ve doğru bilgilerle kişi eklemeyi önerdiğini kontrol et. Test bir saniye sürer; yeniden basılan bir kutu kart çok daha pahalıya gelir.</p>
</article>

</div>

</section>

<section class="page-section">

## vCard QR kodun sorunu

vCard QR kod bilgilerinin kendisini taşır, bu yüzden hiç değişemez. Yeni telefon numarası, yeni iş, yeni e-posta: basılı her kart eskir ve tek çare yeniden basmaktır. <a href="/tr/tools/business-card-cost-calculator/">Kartvizit maliyet hesaplayıcı</a>, bu yeniden baskıların bir ekip için neye mal olduğunu gösterir.

Bu yüzden farklı türde bir kart yaptım. **NFC.cool Business Card** uygulamamla QR kodun ve NFC kartın, dijital kartının bir kopyasını taşımak yerine ona yönlendirir. Bir şey değiştiğinde kartı bir kez düzenlersin, şimdiye kadar dağıttığın her QR kod ve tag yeni bilgileri gösterir. İnsanlar seni yine tek dokunuşla rehberlerine kaydeder ve ücretsiz plan da buna dahil.

<div class="tap-cta-buttons">
<a href="/tr/business-card/" class="landing-cta-button">Business Card uygulamasını gör</a>
<a href="/tr/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">NFC mi, QR kod mu?</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## Hiç eskimeyen QR kod

Ücretsiz dijital kartvizitini iPhone'da ya da Android'de oluştur. QR kodla, NFC okutarak ya da bağlantıyla paylaş, istediğin zaman değiştir.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-tr&mt=8" class="landing-store-button is-apple" aria-label="App Store'dan indir" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool Business Card'ı App Store'dan indir" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-tr" class="landing-store-button is-google" aria-label="Google Play'den edin" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool Business Card'ı Google Play'den edin" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Kartvizit QR kodu hakkında sık sorulanlar</h2>

<details class="faq-item">
<summary>Biri QR kodu taradığında ne olur?</summary>
<p>iPhone ve Android'deki kamera uygulaması kişi kartını tanır ve eklemeyi önerir. Tek dokunuşla adın, telefon numaraların, e-postan, şirketin ve web siten karşındakinin rehberine kaydedilir. Ne uygulama ne de internet bağlantısı gerekir.</p>
</details>

<details class="faq-item">
<summary>QR kodun süresi doluyor mu?</summary>
<p>Hayır. Bilgilerin kodun kendi içinde; bu yüzden ne hesap ne de arkasında bir sunucu olmadan sonsuza kadar çalışır. Madalyonun öbür yüzü, güncellenememesi: bilgilerin değişirse yenisini oluşturursun.</p>
</details>

<details class="faq-item">
<summary>Hangi biçimi indirmeliyim?</summary>
<p>Basılacak her şey için SVG, çünkü vektördür ve her boyutta keskin kalır. Sunumlar, e-posta ve web siteleri için PNG.</p>
</details>

<details class="faq-item">
<summary>QR koda logomu koyabilir miyim?</summary>
<p>Bu araçta hayır: küçük bir karttan da taransın diye kodu sade tutuyor. <a href="/tr/business-card/">Dijital kartvizit</a> biri açtığında logonu ve renklerini gösterir; QR kodu da yalnızca bir bağlantı tuttuğu için küçük kalır.</p>
</details>

<details class="faq-item">
<summary>Gerçekten ücretsiz mi?</summary>
<p>Evet; kayıt yok, filigran yok, sınır yok. Kod tarayıcında oluşturulur ve bilgilerin hiçbir yere yüklenmez.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"qr.empty": "En azından ad ya da soyad ekle.",
"qr.size": "{b} bayt veri, {m} x {m} QR kod.",
"qr.dense": "Bu kod sık. En az 3 cm (1,2 inç) genişlikte bas ya da adresi ve notu çıkar.",
"qr.label": "{name} adlı kişiyi rehbere kaydeden QR kod",
"qr.tooLong": "Bu, tek QR kod için fazla. Kısalt ya da bir web sayfasına koyup o sayfanın bağlantısı için kod oluştur."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
