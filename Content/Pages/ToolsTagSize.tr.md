---
title: "NFC tag boyutu hesaplayıcı: hangi NFC tag'i almalıyım?"
slug: "tools/nfc-tag-size-calculator"
description: "Ücretsiz NFC tag bellek hesaplayıcı. Bağlantı, metin, kişi ya da Wi-Fi ağı yaz; tam NDEF boyutunu bayt cinsinden ve NTAG213, NTAG215, NTAG216 ya da başka bir çipe sığıp sığmadığını gör."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NFC tag boyutu hesaplayıcı

Bağlantın NTAG213'e sığar mı, yoksa NTAG215 mi gerekir? Tag'e koymak istediğini yaz; telefonun yazacağı baytları zarfıyla birlikte tek tek sayayım, sonra sığdığı her tag'i göstereyim.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">Tag'e ne yazılacak</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">Bağlantı</option>
<option value="text">Metin</option>
<option value="contact">Kişi kartı (vCard)</option>
<option value="wifi">Wi-Fi ağı</option>
<option value="phone">Telefon numarası</option>
<option value="email">E-posta</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://ornek.com" aria-label="Bağlantı"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="Metnini buraya yaz" aria-label="Metin"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="Ad soyad" aria-label="Kişinin adı"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Telefon (isteğe bağlı)" aria-label="Telefon, isteğe bağlı"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="E-posta (isteğe bağlı)" aria-label="E-posta, isteğe bağlı"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Şirket (isteğe bağlı)" aria-label="Şirket, isteğe bağlı"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="Web sitesi (isteğe bağlı)" aria-label="Web sitesi, isteğe bağlı"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="Ağ adı (SSID)" aria-label="Wi-Fi ağının adı"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="Parola" aria-label="Wi-Fi parolası"/>
<select class="nfc-reader-select" data-k="security" aria-label="Wi-Fi güvenliği">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">Açık (parolasız)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Telefon numarası" aria-label="Telefon numarası"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="E-posta adresi" aria-label="E-posta adresi"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="Konu (isteğe bağlı)" aria-label="E-posta konusu, isteğe bağlı"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>bayt</small></p>
<p class="tool-result-note" data-ts-summary>Bu bağlantının NDEF mesajı 20 bayt. Aşağıdaki tablodaki her tag'e sığar.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>Yazılacak baytlar (Tip 2 TLV, hex)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/tr/tools/ndef-decoder/" hidden>Bu baytları NDEF çözücüde aç</a></details>
</div>
</div>

</section>

<section class="page-section">

## Hangi NFC tag'e ne kadar sığar

Hesaplayıcının kullandığı rakamlar bunlar; `https://` ile başlayan tek bir bağlantı için. NDEF alanı, çipin yetenek kapsayıcısının sunduğu alandır; mesajının çevresindeki zarf (TLV başlığı ve bitiş işareti ya da Tip 4 çiplerde iki baytlık uzunluk) bu alandan düşer.

<div class="table-scroll">

| Tag | NDEF alanı | https:// sonrası bağlantı karakteri | iPhone'da çalışır |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48 bayt | 40 | evet |
| NTAG212 | 128 bayt | 115 | evet |
| Ultralight EV1 128 B | 128 bayt | 120 | evet |
| ICODE SLIX | 108 bayt | 100 | evet |
| NTAG213 | 144 bayt | 131 | evet |
| NTAG 424 DNA | 256 baytlık NDEF dosyası | 249 | evet |
| ICODE SLIX2 | 312 bayt | 299 | evet |
| NTAG215 | 496 bayt | 483 | evet |
| NTAG216 | 872 bayt | 859 | evet |
| DESFire EV3 2K | 2048 bayta kadar | 2038'e kadar | evet |

</div>

Neredeyse her mağazada bulacağın üç tag NTAG213, NTAG215 ve NTAG216. Kısaca: bağlantı için NTAG213, kişi kartı için NTAG215, NTAG216 ise yalnızca büyük bir vCard ya da uzun bir metin tag'in kendisinde durmak zorundaysa. Benim aldıklarım [önerdiğim NFC tag'ler](/tr/affiliate-links/) sayfasında. Daha derine inmek istersen her çipi [en kapsamlı NFC tag rehberimde](/tr/blog/ultimate-nfc-tag-guide/) anlatıyorum.

</section>

<section class="page-section">

## Baytları nasıl sayıyorum

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>Kayıt</h3>
<p>İçeriğin bir NDEF kaydına dönüşür: bayrak baytı, tür uzunluğu, yük uzunluğu ve tür, ardından yükün kendisi. Bağlantı yolda kısalır: <code>https://</code> tek bir önek baytına dönüşür.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>Zarf</h3>
<p>NTAG, Ultralight ve ICODE tag'lerde mesaj bir TLV'nin içinde durur: tür için bir bayt, bir uzunluk baytı (255 bayttan itibaren üç) ve bitiş işareti. Fabrikadan çıktığı haliyle NTAG213 ya da NTAG212 ayrıca 5 baytlık Lock Control TLV'yi de tutar.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>Sonuç</h3>
<p>Mesaj zarfıyla birlikte çipin NDEF alanına sığıyorsa, sığar. NFC.cool uygulamam tag yazarken de aynı kuralları kullanır; yani rakamlar gerçek bir tag'de olanla birebir örtüşür.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Tag'e yaz

Doğru tag'i buldun mu? Ücretsiz NFC.cool uygulaması iPhone ve Android'de bağlantılardan kişilere, Wi-Fi ağlarına kadar <a href="/tr/features/nfc-reader-writer/">25'ten fazla veri türü yazar</a>. Telefonuna yaklaştırdığın her tag'in tam çipini ve boş belleğini de söyler.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-tr&mt=8" class="landing-store-button is-apple" aria-label="App Store'dan indir" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool'u App Store'dan indir" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-tr" class="landing-store-button is-google" aria-label="Google Play'den edin" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool'u Google Play'den edin" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NFC tag boyutu hakkında sık sorulanlar</h2>

<details class="faq-item">
<summary>NTAG213'e kaç karakter sığar?</summary>
<p>Fabrikadan çıktığı haliyle NTAG213'e https:// sonrasında 131 karakterlik bağlantı sığar. Çipin 144 bayt kullanıcı belleği var; fabrikadan gelen Lock Control TLV, NDEF zarfı, kayıt başlığı ve önek baytı bunun 13'ünü alır. Düz metinde biraz daha az sığar, çünkü metin kaydı dil kodunu da saklar.</p>
</details>

<details class="faq-item">
<summary>vCard NTAG213'e sığar mı?</summary>
<p>Genellikle hayır. Ad, telefon, e-posta ve web sitesi içeren bir kişi yaklaşık 130 baytlık vCard eder; kayıt başlığı ve zarfla birlikte NTAG213'e yaklaşık 9 bayt farkla sığmaz, yani NTAG215 ya da NTAG216 gerekir. Ham vCard sığdığında bile çok kısıtlıdır: iPhone tag'deki vCard verisini kendiliğinden açmaz, yalnızca onu okumaya hazır bir uygulamayla açar (<a href="/tr/blog/vcard-nfc-iphone-not-working/">nedenini burada anlatıyorum</a>). Fotoğraf ya da logo için yer yoktur ve her yeni unvan ya da numara tag'i yeniden yazmak demektir. <a href="/tr/business-card/">NFC.cool Business Card</a> uygulamasını bu yüzden yaptım: NTAG213 dahil her tag'e kartına giden kısa bir bağlantı koyar. Kart iPhone'da ve Android'de uygulamasız açılır, bilgilerini tag'i yeniden yazmadan istediğin zaman değiştirirsin, tanıştığın kişiler de kendi bilgilerini sana geri gönderebilir.</p>
</details>

<details class="faq-item">
<summary>Uygulamam neden çipin veri sayfasındakinden daha az bellek gösteriyor?</summary>
<p>Veri sayfaları toplam belleği verir; buna seri numarası, kilit bitleri ve yapılandırma sayfaları da dahildir. Kullanabileceğin kısım NDEF alanıdır. NTAG215 ve NTAG216'da NXP'nin kendi yetenek kapsayıcısı 496 ve 872 bayt beyan eder, yani kullanıcı belleğinden biraz az. Küçük rakamı gösteren uygulamalar haklı.</p>
</details>

<details class="faq-item">
<summary>Kısa bağlantı daha mı iyi?</summary>
<p>Evet. Kısa bağlantı en küçük, en ucuz tag'lere sığar ve daha hızlı okunur. Bağlantın uzunsa bağlantı kısaltıcı ya da kendi alan adındaki bir sayfa onu NTAG213'te tutar.</p>
</details>

<details class="faq-item">
<summary>Bu hesaplayıcı ücretsiz mi?</summary>
<p>Tamamen ücretsiz, kayıt yok. Tarayıcında çalışır, yani yazdığın hiçbir şey cihazından çıkmaz.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bytes": "bayt",
"fits": "Sığar, {n} bayt boş",
"fitsExact": "Tam sığar",
"tooBig": "{n} bayt fazla",
"smallest": "{chip} al: bunu tutan yaygın tag'lerin en küçüğü.",
"smallestRare": "Yaygın NTAG213, 215 ve 216 için fazla büyük. Bunu tutan en küçük çip: {chip}.",
"noneFits": "Bu, buradaki her tag için fazla büyük. İçeriği bir web sayfasına koy, tag'e de onun bağlantısını yaz.",
"empty": "Boyutunu görmek için bir şey yaz.",
"common": "yaygın"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
