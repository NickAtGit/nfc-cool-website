---
title: "Ücretsiz barkod oluşturucu: EAN-13'ten Data Matrix'e 90 tür"
slug: "tools/barcode-generator"
description: "90 türden birinde ücretsiz barkod oluştur: EAN-13, UPC-A, Code 128, Code 39, ITF-14, GS1-128, ISBN, Data Matrix, PDF417, Aztec, posta kodları ve daha fazlası. SVG veya PNG olarak indir. Kayıt yok, hiçbir şey yüklenmez."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Barkod oluşturucu

90 barkod türünden birini seç, numarayı ya da metni yaz ve sorunsuz taranan barkodu indir: ürün kodları, kargo etiketleri, stok etiketleri, 2B kodlar ve posta kodları. Ürün numaralarında kontrol hanesi senin yerine eklenir. Ücretsiz, hesap gerektirmez ve yazdığın hiçbir şey tarayıcından çıkmaz.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">Barkod türü</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="Perakende ürünleri">
<option value="ean13" data-kind="linear" data-example="400638133393" selected>EAN-13</option>
<option value="upca" data-kind="linear" data-example="03600029145">UPC-A</option>
<option value="ean8" data-kind="linear" data-example="9638507">EAN-8</option>
<option value="upce" data-kind="linear" data-example="0123456">UPC-E</option>
<option value="isbn" data-kind="linear" data-example="978-1-56581-231-4">ISBN</option>
<option value="issn" data-kind="linear" data-example="0311-175X 00">ISSN</option>
<option value="ismn" data-kind="linear" data-example="979-0-2605-3211-3">ISMN</option>
<option value="ean5" data-kind="linear" data-example="90200">EAN-5 (add-on)</option>
<option value="ean2" data-kind="linear" data-example="05">EAN-2 (add-on)</option>
<option value="databaromni" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Omnidirectional</option>
<option value="databarstacked" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked</option>
<option value="databarstackedomni" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked Omnidirectional</option>
<option value="databartruncated" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Truncated</option>
<option value="databarlimited" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Limited</option>
<option value="databarexpanded" data-kind="linear" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded</option>
<option value="databarexpandedstacked" data-kind="postal" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded Stacked</option>
</optgroup>
<optgroup label="Kargo ve lojistik">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="Etiket, stok ve endüstri">
<option value="code128" data-kind="linear" data-example="SHELF-A12-0042">Code 128</option>
<option value="code39" data-kind="linear" data-example="ASSET-0042">Code 39</option>
<option value="code39ext" data-kind="linear" data-example="Asset-42">Code 39 Extended</option>
<option value="code93" data-kind="linear" data-example="TEST93" data-options="includecheck=true">Code 93</option>
<option value="code93ext" data-kind="linear" data-example="Test-93" data-options="includecheck=true">Code 93 Extended</option>
<option value="rationalizedCodabar" data-kind="linear" data-example="A0123456789B">Codabar</option>
<option value="code11" data-kind="linear" data-example="0123456789" data-options="includecheck=true">Code 11</option>
<option value="msi" data-kind="linear" data-example="0123456709" data-options="includecheck=true">MSI Plessey</option>
<option value="plessey" data-kind="linear" data-example="01234ABCD">Plessey</option>
<option value="telepen" data-kind="linear" data-example="Telepen">Telepen</option>
<option value="telepennumeric" data-kind="linear" data-example="01234567">Telepen Numeric</option>
<option value="code2of5" data-kind="linear" data-example="0123456789">Standard 2 of 5</option>
<option value="industrial2of5" data-kind="linear" data-example="0123456789">Industrial 2 of 5</option>
<option value="iata2of5" data-kind="linear" data-example="0123456789">IATA 2 of 5</option>
<option value="matrix2of5" data-kind="linear" data-example="0123456789">Matrix 2 of 5</option>
<option value="coop2of5" data-kind="linear" data-example="0123456789">COOP 2 of 5</option>
<option value="datalogic2of5" data-kind="linear" data-example="0123456789">Datalogic 2 of 5</option>
<option value="bc412" data-kind="linear" data-example="BC412SEMI">BC412</option>
<option value="channelcode" data-kind="linear" data-example="3493">Channel Code</option>
<option value="posicode" data-kind="linear" data-example="ABC123">PosiCode</option>
</optgroup>
<optgroup label="Sağlık">
<option value="pharmacode" data-kind="postal" data-example="117480">Pharmacode</option>
<option value="pharmacode2" data-kind="postal" data-example="117480">Two-track Pharmacode</option>
<option value="code32" data-kind="linear" data-example="01234567">Italian Pharmacode (Code 32)</option>
<option value="pzn" data-kind="linear" data-example="123456">PZN (Pharmazentralnummer)</option>
<option value="hibccode128" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 128</option>
<option value="hibccode39" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 39</option>
<option value="hibcdatamatrix" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix</option>
<option value="hibcdatamatrixrectangular" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix Rectangular</option>
<option value="hibcqrcode" data-kind="2d" data-example="A123BJC5D6E71">HIBC QR Code</option>
<option value="hibcpdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC PDF417</option>
<option value="hibcmicropdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC MicroPDF417</option>
<option value="hibcazteccode" data-kind="2d" data-example="A123BJC5D6E71">HIBC Aztec Code</option>
<option value="hibccodablockf" data-kind="2d" data-example="A123BJC5D6E71">HIBC Codablock F</option>
</optgroup>
<optgroup label="2B kodlar">
<option value="qrcode" data-kind="2d" data-example="https://nfc.cool">QR Code</option>
<option value="microqrcode" data-kind="2d" data-example="1234">Micro QR Code</option>
<option value="rectangularmicroqrcode" data-kind="2d" data-example="1234" data-options="version=R13x77">rMQR (Rectangular Micro QR)</option>
<option value="datamatrix" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix</option>
<option value="datamatrixrectangular" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular</option>
<option value="datamatrixrectangularextension" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular Extension (DMRE)</option>
<option value="pdf417" data-kind="2d" data-example="Hello from NFC.cool">PDF417</option>
<option value="pdf417compact" data-kind="2d" data-example="Hello from NFC.cool">Compact PDF417</option>
<option value="micropdf417" data-kind="2d" data-example="Hello from NFC.cool">MicroPDF417</option>
<option value="azteccode" data-kind="2d" data-example="Hello from NFC.cool">Aztec Code</option>
<option value="azteccodecompact" data-kind="2d" data-example="1234">Compact Aztec Code</option>
<option value="aztecrune" data-kind="2d" data-example="25">Aztec Rune</option>
<option value="maxicode" data-kind="2d" data-example="Hello from NFC.cool">MaxiCode</option>
<option value="dotcode" data-kind="2d" data-example="Hello from NFC.cool">DotCode</option>
<option value="hanxin" data-kind="2d" data-example="Hello from NFC.cool">Han Xin</option>
<option value="codeone" data-kind="2d" data-example="Hello from NFC.cool">Code One</option>
<option value="ultracode" data-kind="2d" data-example="Hello from NFC.cool">Ultracode</option>
<option value="code16k" data-kind="2d" data-example="Hello from NFC.cool">Code 16K</option>
<option value="code49" data-kind="2d" data-example="HELLO 49">Code 49</option>
<option value="codablockf" data-kind="2d" data-example="Hello from NFC.cool">Codablock F</option>
<option value="gs1datamatrix" data-kind="2d" data-example="(01)09521234543213(17)280101(10)ABC123">GS1 DataMatrix</option>
<option value="gs1datamatrixrectangular" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DataMatrix Rectangular</option>
<option value="gs1qrcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 QR Code</option>
<option value="gs1dotcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DotCode</option>
<option value="gs1dldatamatrix" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link Data Matrix</option>
<option value="gs1dlqrcode" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link QR Code</option>
</optgroup>
<optgroup label="Posta">
<option value="onecode" data-kind="postal" data-example="0123456709498765432101234567891">USPS Intelligent Mail</option>
<option value="postnet" data-kind="postal" data-example="01234">USPS POSTNET</option>
<option value="planet" data-kind="postal" data-example="01234567890">USPS PLANET</option>
<option value="royalmail" data-kind="postal" data-example="LE28HS9Z">Royal Mail 4-State (RM4SCC)</option>
<option value="kix" data-kind="postal" data-example="1231FZ13XHS">PostNL KIX</option>
<option value="japanpost" data-kind="postal" data-example="6540123789-A-K-Z">Japan Post</option>
<option value="auspost" data-kind="postal" data-example="5956439111ABA 9">Australia Post</option>
<option value="daft" data-kind="postal" data-example="FADT">DAFT</option>
</optgroup>
</select>
<label class="tool-label tool-label-spaced" for="bg-value">Numara ya da metin</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> Metni çubukların altında göster</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>Barkodun için numarayı ya da metni yaz, örneğin 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>SVG indir</button>
<button type="button" class="landing-cta-button" data-bc-png>PNG indir</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Hangi barkoda ihtiyacın var?

<div class="table-scroll">

| Tür | Ne tutar | Nerede kullanılır |
| --- | --- | --- |
| EAN-13 | 12 hane ve kontrol hanesi | Dünyanın her yerinde mağazalarda satılan ürünler |
| UPC-A | 11 hane ve kontrol hanesi | ABD ve Kanada'da mağazalarda satılan ürünler |
| EAN-8, UPC-E | 7 ya da 6 hane ve kontrol hanesi | Tam boy koda yer olmayan küçük ambalajlar |
| ISBN, ISSN, ISMN | Kitap, dergi ya da nota numarası | Kitaplar, dergiler ve basılı notalar |
| GS1-128, ITF-14, SSCC-18 | Ürün numaraları, parti numaraları, tarihler, sevkiyat numaraları | Koliler, paletler ve kargo etiketleri |
| Code 128 | Harfler, rakamlar ve semboller | Stok ve raf etiketleri, seri numaraları, şirket içi her şey |
| Code 39 | Büyük harfler, rakamlar ve birkaç sembol | Eski sistemler, personel kartları, demirbaş etiketleri |
| QR Code, Data Matrix | Birkaç bin karaktere kadar | Bağlantılar, biletler, parçalar ve ambalajlar üzerindeki minik kodlar |
| PDF417, Aztec | Yaklaşık bin karaktere kadar | Biniş kartları, kimlik kartları, tren biletleri |

</div>

Menüde ayrıca taze gıda için GS1 DataBar, kütüphaneler ve kan bankaları için Codabar, eczane kodları (Pharmacode, PZN, Code 32), tıbbi cihazlar için HIBC kodları ve posta hizmetlerinin mektuplara bastığı USPS Intelligent Mail, Royal Mail, Japan Post gibi kodlar var. Bir türü seçtiğinde, ne kabul ettiğini gösteren örnek çıkar.

Ürünü mağazalarda satmak için EAN ya da UPC numarasının, ürün numaralarını dağıtan kuruluş olan GS1'den, sana kayıtlı firma önekiyle alınması gerekir. Uydurduğun numara başkasının ürününe ait olabilir ve perakendeciler bunu kontrol eder. Kendi stoğun, rafların, demirbaşların ve etkinliklerin için Code 128'de her numara ya da metin olur: yalnızca kendi sisteminde bir anlam taşıması yeter.

</section>

<section class="page-section">

## Taranacak şekilde bas

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>Beyaz kenar boşluğunu bırak</h3>
<p>Kodun çevresindeki boşluk kodun parçasıdır. Okuyucular kodun nerede başladığını bulmak için ona ihtiyaç duyar; o yüzden onu asla kırpma ve çubukların dibine kadar yazı basma.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Ölçekle, esnetme</h3>
<p>Barkodu orantılı olarak büyült ya da küçült. Yalnızca genişliği esnetmek ince ve kalın çubuklar arasındaki oranı bozar, kod da okunmaz olur. EAN-13 standart boyutunda 37 mm genişliğindedir.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Toplu baskıdan önce test et</h3>
<p>Bin tane sipariş etmeden önce tek kopya bas ve telefonunla tara. En güvenlisi beyaz üstüne siyahtır; kırmızı çubukları birçok lazer okuyucu göremez.</p>
</article>

</div>

</section>

<section class="page-section">

## Barkodları telefonunla tara

Ücretsiz NFC.cool uygulamasındaki [Barkod Tarayıcı](/tr/features/barcode-scanner/) EAN, UPC, Code 128, Code 39, ITF, Codabar, PDF417, Aztec, Data Matrix ve daha fazlasını okur; stok sayımı için toplu modda kodları arka arkaya tarar ve ürün numarasını senin için arayabilir. Bağlantı tutan kod mu lazım? [QR kod oluşturucuyu](/tr/tools/qr-code-generator/) kullan: tam bunun için yapıldı ve renkleri seçmene izin verir.

</section>

<section class="page-hero nfc-reader-cta">

## Her barkodu tara

Ücretsiz NFC.cool uygulamasıyla barkodları ve QR kodları tek tek ya da bütün bir rafı arka arkaya tara.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-tr&mt=8" class="landing-store-button is-apple" aria-label="App Store'dan indir" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool'u App Store'dan indir" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-tr" class="landing-store-button is-google" aria-label="Google Play'den edin" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool'u Google Play'den edin" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Barkod oluşturucu hakkında sık sorulanlar</h2>

<details class="faq-item">
<summary>Hangi barkod türlerini oluşturabilirim?</summary>
<p>Tam 90 tür: perakende kodları (EAN, UPC, ISBN, GS1 DataBar), kargo kodları (GS1-128, ITF-14, SSCC-18), genel amaçlı kodlar (Code 128, Code 39, Code 93, Codabar, 2 of 5 ve diğerleri), sağlık kodları, 2B kodlar (QR Code, Data Matrix, PDF417, Aztec, MaxiCode, DotCode, Han Xin) ve ABD, Birleşik Krallık, Hollanda, Japonya ile Avustralya'nın posta kodları.</p>
</details>

<details class="faq-item">
<summary>Kontrol hanesi nedir?</summary>
<p>EAN, UPC ya da ITF-14 numarasının son hanesi. Diğer hanelerden hesaplanır; böylece okuyucu bir haneyi yanlış okuduğunda bunu anlar. Numarayı kontrol hanesi olmadan yazarsan araç onu ekler; kontrol hanesiyle yazarsan araç onu doğrular.</p>
</details>

<details class="faq-item">
<summary>Bu barkodları sattığım ürünlerde kullanabilir miyim?</summary>
<p>Barkod görseli senin, her yerde kullanabilirsin. Asıl önemli olan numara: mağazalar ve pazaryerleri, şirketin adına GS1'e kayıtlı EAN ya da UPC bekler. O numara elindeyse barkodunu bu araç çizer.</p>
</details>

<details class="faq-item">
<summary>GS1 verisini nasıl yazarım?</summary>
<p>Her uygulama tanımlayıcısını parantez içinde, ardından değeriyle yaz: ürün numarası için (01), parti numarası için (10), son kullanma tarihi için (17); örneğin (01)09521234543213(10)ABC123. GS1 türleri örnek olarak bu biçimi gösterir.</p>
</details>

<details class="faq-item">
<summary>Code 128 mi kullanmalıyım, Code 39 mu?</summary>
<p>Yeni olan her şey için Code 128: küçük harf ve sembol tutar, üstelik daha kompakttır. Code 39'u yalnızca eski bir sistem ya da okuyucu istediğinde seç.</p>
</details>

<details class="faq-item">
<summary>Ücretsiz mi, verilerim bir yere gönderiliyor mu?</summary>
<p>Ücretsiz; hesap ve sınır yok. Barkod tarayıcında çizilir, yazdığın hiçbir şey yüklenmez ya da saklanmaz.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bc.empty": "Barkodun için numarayı ya da metni yaz, örneğin {example}",
"bc.ok": "Toplu baskıdan önce telefonunla bir kez tara.",
"bc.err.check": "Kontrol hanesi tutmuyor. Son haneyi yazma, doğrusu senin yerine eklenir.",
"bc.err.tooLong": "Bu, {format} için fazla uzun. Kısalt ya da daha fazlasını tutan bir tür seç.",
"bc.err.gs1": "{format} türü GS1 verisi alır; her uygulama tanımlayıcısı parantez içinde olmalı, örneğin {example}",
"bc.err.format": "{format} türü bunu kabul etmez. Şuna benzemeli: {example}",
"bc.label": "{format}: {value}"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
