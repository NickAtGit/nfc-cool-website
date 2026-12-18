---
title: "Ücretsiz QR kod oluşturucu: kayıt yok, süresi hiç dolmaz"
slug: "tools/qr-code-generator"
description: "Her bağlantı ya da metin için kendi renklerinde ücretsiz QR kod oluştur, SVG veya PNG olarak indir. Kayıt yok, takip yok; kod doğrudan bağlantını tuttuğu için süresi hiç dolmaz."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# QR kod oluşturucu

Bağlantını yapıştır ya da metnini yaz; hemen basabileceğin ya da paylaşabileceğin QR kodu al. Ücretsiz, hesap gerektirmez ve kod sonsuza dek çalışır: başkasının sunucusu üzerinden geçen bir yönlendirmeyi değil, bağlantının kendisini tutar.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">Bağlantı ya da metin</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">Hata düzeltme</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">Düşük: en küçük kod, ekranlar için</option>
<option value="M" selected>Orta: çoğu baskı için doğru seçim</option>
<option value="Q">Yüksek: pürüzlü yüzeyler ve dış mekân için</option>
<option value="H">En yüksek: çiziğe ve kire dayanır</option>
</select>
<p class="tool-fieldset-title">Kod rengi</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="Kod rengi"/></div>
<p class="tool-fieldset-title">Arka plan rengi</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="Arka plan rengi"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Bağlantı ya da metin yaz.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVG indir</button>
<button type="button" class="landing-cta-button" data-qr-png>PNG indir</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Her seferinde taranan kod oluştur

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>Bağlantıyı kısa tut</h3>
<p>Her karakter koda nokta ekler. Kısa bağlantı, telefonun daha uzaktan ve loş ışıkta tarayabildiği iri modüllü kod verir.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>Açık zemin üstüne koyu</h3>
<p>Kod arka planından belirgin biçimde koyuysa her renk olur. Koyu zemin üstündeki açık renkli kod birçok okuyucuyu şaşırtır, bu yüzden araç seni uyarır.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Yeterince büyük bas</h3>
<p>Elde tutulan telefonla taranacak kod için en küçük boyut yaklaşık 2 cm (0,8 inç); okuma mesafesinin her 10 cm'si için 1 cm ekle. SVG her boyutta keskin kalır.</p>
</article>

</div>

</section>

<section class="page-section">

## Bu kodun süresi neden hiç dolmaz

Birçok QR kod sitesi "dinamik" kod üretir: kod onların kısa bağlantısını tutar, o da seninkine yönlendirir. Bu sayede taramaları sayabilirler; ama deneme süresi bittiğinde ya da abonelik sona erdiğinde kodunu kapatabilirler de. Basılı menüler, broşürler ve ambalajlar bu yüzden çalışmaz hâle geldi.

Burada oluşturulan kod statiktir. Bağlantını ya da metnini kendisi tutar; yani bu site olmadan, hesap olmadan ve ben olmadan da çalışır. Bedeli şu: kodun açtığı yeri değiştirmek için yeni kod oluşturman gerekir. Basılı kodun hedefini sonradan değiştirmek istiyorsan, onu kendi yönettiğin sayfaya yönlendir ve o sayfayı değiştir.

Kodu marka renklerinde, ortasında logonla mı istiyorsun? Ücretsiz NFC.cool uygulamasındaki [QR Code Studio](/tr/features/qr-scanner/) bunu yapar; uygulama her türlü QR kodu ve [barkodu](/tr/tools/barcode-generator/) da tarar. Wi-Fi ve iletişim bilgileri için ayrı araçlar var: [Wi-Fi QR kod oluşturucu](/tr/tools/wifi-qr-code-generator/) ve [kartvizit QR kod oluşturucu](/tr/tools/business-card-qr-code-generator/). Ya da kamerayı hiç kullanma: [NFC tag](/tr/blog/nfc-tags-beginners-guide/) aynı bağlantıyı tek okutmayla açar.

</section>

<section class="page-hero nfc-reader-cta">

## QR kod tara ve tasarla

Ücretsiz NFC.cool uygulamasıyla her QR kodu ve barkodu tara; logon ve renklerinle kod tasarla.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-tr&mt=8" class="landing-store-button is-apple" aria-label="App Store'dan indir" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool'u App Store'dan indir" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-tr" class="landing-store-button is-google" aria-label="Google Play'den edin" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool'u Google Play'den edin" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">QR kod oluşturucu hakkında sık sorulanlar</h2>

<details class="faq-item">
<summary>Bu QR kod oluşturucu gerçekten ücretsiz mi?</summary>
<p>Evet. Hesap, filigran, kod sayısı sınırı ya da ücretli paket yok. Kodlar senin; sattığın ürünler dahil her yerde kullanabilirsin.</p>
</details>

<details class="faq-item">
<summary>QR kodların süresi dolar mı?</summary>
<p>Hayır. Kod bağlantını ya da metnini arada yönlendirme olmadan doğrudan tutar; yani gösterdiği bağlantı çalıştığı sürece o da çalışır.</p>
</details>

<details class="faq-item">
<summary>Kodu bastıktan sonra bağlantıyı değiştirebilir miyim?</summary>
<p>Kodun içinde değil: statik kod, oluşturulduğu bağlantıyı tutar. Hedefin değişmesini bekliyorsan kodu kendi web sitendeki sayfa için oluştur ve gerektiğinde o sayfayı güncelle.</p>
</details>

<details class="faq-item">
<summary>Hangi hata düzeltme seviyesini seçmeliyim?</summary>
<p>Çoğu baskı için Orta yeterli. Pürüzlü yüzeylerdeki, dış mekândaki ya da ortasına logo basılan kodlar için Yüksek veya En yüksek seç; karşılığında kod sıklaşır. Düşük en küçük kodu verir ve ekranda gayet iş görür.</p>
</details>

<details class="faq-item">
<summary>SVG mi, PNG mi?</summary>
<p>Baskı ve tasarım araçları için SVG, çünkü her boyutta keskin kalır. Belgeler, sunumlar, mesajlar ve resim isteyen her yer için PNG; genişliği 1200 pikseldir.</p>
</details>

<details class="faq-item">
<summary>Koda ne koyduğumu görüyor musun?</summary>
<p>Hayır. Kod tarayıcında oluşturulur; yazdığın hiçbir şey yüklenmez, saklanmaz ya da sayılmaz.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"qrgen.empty": "Bağlantı ya da metin yaz.",
"qrgen.link": "Tarandığında {url} adresini açar.",
"qrgen.text": "Tarandığında bu metni gösterir.",
"qrgen.dense": "Bu kod sık. En az 3 cm (1,2 inç) genişlikte bas ya da daha kısa bağlantı kullan.",
"qrgen.low": "Bu iki renk birbirine fazla yakın: bazı kameralar kodu okuyamaz. Kodu koyulaştır ya da arka planı aç.",
"qrgen.inverted": "Koyu zemin üstündeki açık renkli kod birçok telefonda taranmaz. İki rengin yerini değiştir.",
"qrgen.label": "QR kod: {text}",
"qr.size": "{b} bayt veri, {m} x {m} QR kod.",
"qr.tooLong": "Bu, tek QR kod için fazla. Kısalt ya da bir web sayfasına koyup o sayfanın bağlantısı için kod oluştur."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
