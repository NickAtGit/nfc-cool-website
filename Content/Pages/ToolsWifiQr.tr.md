---
title: "Ücretsiz Wi-Fi QR kod oluşturucu: Wi-Fi'ni parolayı söylemeden paylaş"
slug: "tools/wifi-qr-code-generator"
description: "iPhone ve Android'de tek taramayla Wi-Fi ağına bağlayan ücretsiz bir QR kod oluştur. Parola yazmak yok. Evin, kafen ya da ofisin için SVG veya PNG olarak indir ve bas."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Wi-Fi QR kod oluşturucu

Ağ adını ve parolanı yaz; misafirlerinin kamerayla tarayıp bağlanacağı bir QR kod al. Ne bir şey yazmak gerekir ne de parolayı harf harf söylemek. Ücretsiz ve parola tarayıcından hiç çıkmaz.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">Ağ adı (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">Parola</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="Parola" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">Güvenlik</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA, WPA2 ya da WPA3 (çoğu ağ)</option>
<option value="wep">WEP (eski modemler)</option>
<option value="open">Yok (açık ağ)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> Ağ gizli</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Wi-Fi ağının adını yaz.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVG indir</button>
<button type="button" class="landing-cta-button" data-qr-png>PNG indir</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Misafirlerin nasıl bağlanır

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>Kamerayı tut</h3>
<p>iPhone'da da Android'de de yerleşik kamera uygulaması Wi-Fi kodunu tanır. Ek uygulama gerekmez.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>Katıl'a dokun</h3>
<p>Telefon ağ adını ve Katıl düğmesini gösterir. Tek dokunuşla çevrimiçi olurlar; parolayı ne görürler ne de yazarlar.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>Wi-Fi'yi sordukları yere as</h3>
<p>Modemin yanına, buzdolabına, kafe masasına ya da toplantı odasına. Baskı için SVG kullan: her boyutta keskin kalır.</p>
</article>

</div>

</section>

<section class="page-section">

## Daha da hızlısı: Wi-Fi NFC tag

QR kod için kamera gerekir. NFC tag'e ise okutmak yeter: Android telefonlar tag'e değer değmez ağa katılmayı önerir. QR kodun yanına bir çıkartma yapıştır, her misafir kendi telefonunda işe yarayan yolu seçsin. Tipik bir ev ağı yaklaşık 100 bayt tutar, yani küçük NTAG213 yeter; seninkini [tag boyutu hesaplayıcı](/tr/tools/nfc-tag-size-calculator/) söyler.

Ücretsiz NFC.cool uygulaması iPhone ve Android'de [NFC tag'lere Wi-Fi ağı yazar](/tr/features/nfc-reader-writer/); uygulamadaki [QR Code Studio](/tr/features/qr-scanner/) da bu kodu senin renklerinde, ortasında logonla yeniden oluşturur. Android'de [çevrimiçi NFC okuyucumla](/tr/online-nfc-reader/) Wi-Fi tag'ini doğrudan Chrome'da da yazabilirsin.

</section>

<section class="page-hero nfc-reader-cta">

## Okutarak ya da tarayarak Wi-Fi

Ücretsiz NFC.cool uygulamasıyla NFC tag'e Wi-Fi yaz ya da logon ve renklerinle QR kod tasarla.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-tr&mt=8" class="landing-store-button is-apple" aria-label="App Store'dan indir" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool'u App Store'dan indir" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-tr" class="landing-store-button is-google" aria-label="Google Play'den edin" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool'u Google Play'den edin" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Wi-Fi QR kodu hakkında sık sorulanlar</h2>

<details class="faq-item">
<summary>Wi-Fi QR kodlar iPhone'da çalışır mı?</summary>
<p>Evet. iPhone kamerası iOS 11'den beri Wi-Fi QR kodlarını okuyor; Android telefonlar da onları kamerada ya da Google Lens ile okur. Misafirler kamerayı tutar ve Katıl'a dokunur.</p>
</details>

<details class="faq-item">
<summary>Wi-Fi parolamı QR koda koymak güvenli mi?</summary>
<p>Kod parolayı düz metin olarak tutar; yani onu tarayan herkes bağlanabilir, tıpkı bir nottaki parolayı okuyan herkesin bağlanabileceği gibi. Kodu notu koyacağın yere koy ve modeminde misafir ağı varsa ziyaretçiler için onu kullan.</p>
</details>

<details class="faq-item">
<summary>Wi-Fi parolamı değiştirirsem ne olur?</summary>
<p>Eski kod çalışmaz olur, çünkü parola onun içinde. Burada yeni bir kod oluştur ve yeniden bas. <a href="/tr/blog/nfc-tags-beginners-guide/">NFC tag</a> ise yeniden basılmak yerine yeniden yazılabilir.</p>
</details>

<details class="faq-item">
<summary>Parolam bir yere gönderiliyor mu?</summary>
<p>Hayır. Kod tarayıcında oluşturulur; yazdığın hiçbir şey yüklenmez ya da saklanmaz.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"wifi.empty": "Wi-Fi ağının adını yaz.",
"wifi.label": "{ssid} Wi-Fi ağına bağlayan QR kod",
"qr.size": "{b} bayt veri, {m} x {m} QR kod.",
"qr.dense": "Bu kod sık. En az 3 cm (1,2 inç) genişlikte bas ya da adresi ve notu çıkar.",
"qr.tooLong": "Bu, tek QR kod için fazla. Kısalt ya da bir web sayfasına koyup o sayfanın bağlantısı için kod oluştur."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
