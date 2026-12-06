---
title: "NDEF çözücü: NFC tag baytlarını çevrimiçi çöz"
slug: "tools/ndef-decoder"
description: "Ücretsiz çevrimiçi NDEF çözücü ve ayrıştırıcı. NFC tag'den, bellek dökümünden ya da TLV bloğundan hex yapıştır, her kaydı gör: bağlantılar, metin, vCard'lar, Wi-Fi, smart poster'lar, bayraklar ve önekler."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NDEF çözücü

NFC tag'den aldığın ham baytları yapıştır, NDEF mesajını senin için parça parça ayırayım: her kaydı, türünü, bayraklarını ve ne dediğini. Çıplak mesajı, TLV bloğunu, sayfa 0'dan başlayan NTAG bellek dökümünü, ICODE dökümünü ya da Tip 4 NDEF dosyasını kabul eder.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">Tag'indeki baytlar, hex olarak</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">Örnek dene</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## Çözücü neleri anlıyor

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>Her kayıt türü</h3>
<p>URI öneki açılmış bağlantılar, diliyle birlikte metin, vCard kişileri, Wi-Fi bilgileri, iç kayıtlarıyla smart poster'lar, Android uygulama kayıtları, MIME ve harici türler.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Ne kopyaladıysan</h3>
<p>Boşluklar, iki nokta üst üste, virgüller, satır sonları ve <code>0x</code> önekleri sorun değil. Mesajı kendim bulurum: en başta, bir TLV'nin içinde, NTAG tag'lerde 12. bayttaki yetenek kapsayıcısından sonra ya da Tip 4 dosya uzunluğunun arkasında.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Başlıktaki bitler</h3>
<p>Her kayıt; MB, ME, CF, SR ve IL bitleri tek tek açılmış bayrak baytını, tür adı biçimini, yük uzunluğunu ve ham baytlarını gösterir. Böylece bir kodlayıcıyı bayt bayt denetleyebilirsin.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Hangi tag gerekir</h3>
<p>Çözdükten sonra mesajın sığdığı en küçük yaygın çipi söylerim. <a href="/tr/tools/nfc-tag-size-calculator/">Tag boyutu hesaplayıcı</a> ters yönde çalışır: baytları senin için oluşturur.</p>
</article>

</div>

</section>

<section class="page-section">

## NDEF kaydını elle okumak

NXP'nin kendi veri sayfasındaki örneği ele alalım, `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`:

<div class="table-scroll">

| Baytlar | Alan | Anlamı |
| --- | --- | --- |
| D1 | bayraklar | 1101 0001: mesaj başı, mesaj sonu, kısa kayıt, tür adı biçimi 1 (well-known) |
| 01 | tür uzunluğu | tür 1 bayt uzunluğunda |
| 0C | yük uzunluğu | türün ardından 12 baytlık yük gelir |
| 55 | tür | "U", yani URI kaydı |
| 01 | URI öneki | 01 kodu http://www. demek |
| 6E 78 70 ... 66 63 | URI'nin geri kalanı | nxp.com/nfc |

</div>

Hepsi bir araya gelince tag `http://www.nxp.com/nfc` adresini açar. Önek kodlarının tam listesi ve diğer kayıt türleri [en kapsamlı NFC tag rehberimde](/tr/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-hero nfc-reader-cta">

## Baytları tag'den al

Ücretsiz <a href="/tr/features/nfc-reader-writer/">NFC.cool uygulaması</a> her tag'i okur ve kayıtlarını gösterir; iPhone'da ve Android'de çipin ham belleğini de döker, sen de buraya yapıştırırsın. Android'de <a href="/tr/online-nfc-reader/">çevrimiçi NFC okuyucum</a> tag'in kayıtlarını tarayıcıda gösterir.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-tr&mt=8" class="landing-store-button is-apple" aria-label="App Store'dan indir" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool'u App Store'dan indir" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-tr" class="landing-store-button is-google" aria-label="Google Play'den edin" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool'u Google Play'den edin" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NDEF çözücü hakkında sık sorulanlar</h2>

<details class="faq-item">
<summary>NDEF nedir?</summary>
<p>NDEF, yani NFC Data Exchange Format, telefonların <a href="/tr/blog/nfc-tags-beginners-guide/">NFC tag'lerde</a> veri saklamak için kullandığı zarftır. Mesaj bir ya da daha fazla kayıt tutar; her kaydın bir türü (bağlantı, metin, kişi) ve bir yükü vardır.</p>
</details>

<details class="faq-item">
<summary>Bellek dökümünün tamamını yapıştırabilir miyim?</summary>
<p>Evet. NTAG ve Ultralight tag'lerde dökümü sayfa 0'dan itibaren yapıştır: yetenek kapsayıcısını 12. baytta bulur, ardından gelen TLV'leri okurum. Yetenek kapsayıcısıyla başlayan ICODE dökümleri de çalışır.</p>
</details>

<details class="faq-item">
<summary>Neden NDEF mesajı bulunamadı diyor?</summary>
<p>Baytlar hiç NDEF için biçimlendirilmemiş bir tag'den, anahtarlarıyla birlikte bir MIFARE Classic sektöründen ya da bir mesajın ortasından geliyor olabilir. Kullanıcı belleğinin ilk baytından ya da dökümün sayfa 0'ından itibaren yapıştırmayı dene.</p>
</details>

<details class="faq-item">
<summary>Baytlarım bir yere yükleniyor mu?</summary>
<p>Hayır. Çözücü tarayıcında çalışır. Yapıştırdığın hiçbir şey cihazından çıkmaz.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bytes": "bayt",
"common": "yaygın",
"decode.source.message": "Çıplak NDEF mesajı olarak okundu.",
"decode.source.tlv": "NDEF mesajı bir TLV bloğunun içinde bulundu (03 ...).",
"decode.source.type2Dump": "Sayfa 0'dan başlayan Tip 2 bellek dökümü (NTAG, Ultralight) olarak okundu.",
"decode.source.type5Dump": "Yetenek kapsayıcısından başlayan Tip 5 bellek dökümü (ICODE, ST25DV) olarak okundu.",
"decode.source.type4File": "İki baytlık uzunluğuyla Tip 4 NDEF dosyası olarak okundu.",
"decode.err.empty": "Tag'indeki baytları hex olarak yapıştır.",
"decode.err.notHex": "Bu hex değil. Yalnızca 0-9 ve A-F kullan; boşluklar, iki nokta üst üste ve 0x sorun değil.",
"decode.err.odd": "Bir hane eksik: hex çiftler halinde gelir.",
"decode.err.noNdef": "Bu baytlarda NDEF mesajı bulamadım.",
"decode.err.truncated": "Mesaj erken bitiyor: başlığı, yapıştırdığından daha fazla bayt vaat ediyor.",
"decode.err.invalid": "Bu baytlar geçerli bir NDEF mesajı oluşturmuyor.",
"decode.empty": "Tag NDEF için biçimlendirilmiş ama hiç kayıt tutmuyor.",
"decode.records": "{n} kayıt, toplam {b} bayt.",
"decode.record1": "1 kayıt, toplam {b} bayt.",
"decode.fit": "Bu mesaj {chip} çipine sığar: onu tutan yaygın tag'lerin en küçüğü bu.",
"decode.fitRare": "Bu mesaj yaygın tag'ler için fazla büyük; onu tutan en küçük çip: {chip}.",
"decode.record": "Kayıt {n}",
"kind.uri": "Bağlantı",
"kind.phone": "Telefon",
"kind.email": "E-posta",
"kind.sms": "SMS",
"kind.location": "Konum",
"kind.text": "Metin",
"kind.vcard": "Kişi kartı",
"kind.wifi": "Wi-Fi ağı",
"kind.smartPoster": "Smart Poster",
"kind.androidApp": "Android uygulaması",
"kind.mime": "MIME verisi",
"kind.external": "Harici tür",
"kind.empty": "Boş kayıt",
"kind.chunk": "Parçalı kayıt",
"kind.unknown": "Bilinmeyen kayıt",
"field.tnf": "Tür adı biçimi",
"field.type": "Tür",
"field.id": "Kayıt kimliği",
"field.payload": "Yük",
"field.flags": "Bayraklar",
"field.lang": "Dil",
"field.encoding": "Kodlama",
"field.prefix": "URI öneki",
"field.ssid": "Ağ",
"field.auth": "Güvenlik",
"field.key": "Parola",
"field.name": "Ad",
"field.raw": "Ham baytlar",
"field.offset": "Ofset",
"value.binary": "(ikili veri, ham baytlara bak)",
"value.none": "(yok)"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
