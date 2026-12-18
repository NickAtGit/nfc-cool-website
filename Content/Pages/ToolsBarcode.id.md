---
title: "Generator barcode gratis: 90 jenis, dari EAN-13 hingga Data Matrix"
slug: "tools/barcode-generator"
description: "Buat barcode gratis dalam salah satu dari 90 jenis: EAN-13, UPC-A, Code 128, Code 39, ITF-14, GS1-128, ISBN, Data Matrix, PDF417, Aztec, kode pos, dan lainnya. Unduh sebagai SVG atau PNG. Tanpa daftar, dan tidak ada yang diunggah."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Generator barcode

Pilih salah satu dari 90 jenis barcode, ketik angka atau teksnya, lalu unduh barcode yang bisa dipindai: kode produk, label pengiriman, label stok, kode 2D, dan kode pos. Untuk nomor produk, digit periksa ditambahkan otomatis. Gratis, tanpa akun, dan tidak ada yang Anda ketik yang meninggalkan browser Anda.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">Jenis barcode</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="Produk ritel">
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
<optgroup label="Pengiriman dan logistik">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="Label, stok, dan industri">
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
<optgroup label="Kesehatan">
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
<optgroup label="Kode 2D">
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
<optgroup label="Pos">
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
<label class="tool-label tool-label-spaced" for="bg-value">Angka atau teks</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> Tampilkan teks di bawah batang</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>Ketik angka atau teks untuk barcode Anda, misalnya 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>Unduh SVG</button>
<button type="button" class="landing-cta-button" data-bc-png>Unduh PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Barcode mana yang saya perlukan?

<div class="table-scroll">

| Jenis | Isi | Dipakai untuk |
| --- | --- | --- |
| EAN-13 | 12 digit dan satu digit periksa | Produk yang dijual di toko di seluruh dunia |
| UPC-A | 11 digit dan satu digit periksa | Produk yang dijual di toko di AS dan Kanada |
| EAN-8, UPC-E | 7 atau 6 digit dan satu digit periksa | Kemasan kecil yang tidak muat untuk kode ukuran penuh |
| ISBN, ISSN, ISMN | Nomor buku, majalah, atau partitur musik | Buku, majalah, dan musik cetak |
| GS1-128, ITF-14, SSCC-18 | Nomor produk, batch, tanggal, nomor pengiriman | Karton, palet, dan label pengiriman |
| Code 128 | Huruf, angka, dan simbol | Label stok dan rak, nomor seri, apa pun untuk keperluan internal |
| Code 39 | Huruf kapital, angka, dan beberapa simbol | Sistem lama, kartu identitas karyawan, label aset |
| QR Code, Data Matrix | Hingga beberapa ribu karakter | Tautan, tiket, dan kode mungil pada suku cadang dan kemasan |
| PDF417, Aztec | Hingga sekitar seribu karakter | Boarding pass, kartu identitas, tiket kereta |

</div>

Menu ini juga berisi GS1 DataBar untuk makanan segar, Codabar untuk perpustakaan dan bank darah, kode farmasi (Pharmacode, PZN, Code 32), kode HIBC untuk alat kesehatan, dan kode yang dicetak layanan pos pada surat, seperti USPS Intelligent Mail, Royal Mail, dan Japan Post. Setiap jenis menampilkan contoh isian yang diterimanya saat Anda memilihnya.

Untuk menjual produk di toko, nomor EAN atau UPC-nya harus berasal dari GS1, organisasi yang membagikan nomor produk, melalui prefiks perusahaan yang terdaftar atas nama Anda. Nomor karangan sendiri bisa saja milik produk orang lain, dan peritel memeriksanya. Untuk stok, rak, aset, dan acara Anda sendiri, angka atau teks apa pun dalam Code 128 boleh dipakai: yang penting bermakna bagi sistem Anda sendiri.

</section>

<section class="page-section">

## Cetak agar bisa dipindai

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>Sisakan margin putih</h3>
<p>Ruang kosong di sekitar kode adalah bagian dari kode itu. Pemindai memerlukannya untuk menemukan awal kode, jadi jangan pernah memotongnya atau mencetak teks mepet ke batang.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Ubah ukuran, jangan ditarik</h3>
<p>Ubah ukuran barcode secara proporsional. Menarik lebarnya saja mengubah perbandingan batang tipis dan tebal, dan kodenya tidak bisa dibaca lagi. Pada ukuran standarnya, EAN-13 selebar 37 mm.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Uji sebelum cetak massal</h3>
<p>Cetak satu salinan dan pindai dengan ponsel Anda sebelum memesan seribu. Hitam di atas putih paling aman; batang merah tidak terlihat oleh banyak pemindai laser.</p>
</article>

</div>

</section>

<section class="page-section">

## Pindai barcode dengan ponsel Anda

Aplikasi NFC.cool gratis punya [pemindai barcode](/id/features/barcode-scanner/) yang membaca EAN, UPC, Code 128, Code 39, ITF, Codabar, PDF417, Aztec, Data Matrix, dan lainnya, satu demi satu dalam mode batch untuk penghitungan stok, dan bisa mencarikan informasi nomor produk untuk Anda. Butuh kode yang menyimpan tautan? Pakai [generator kode QR](/id/tools/qr-code-generator/): memang dibuat untuk itu, dan Anda bisa memilih warnanya.

</section>

<section class="page-hero nfc-reader-cta">

## Pindai semua barcode

Pindai barcode dan kode QR, satu per satu atau satu rak penuh berturut-turut, di aplikasi NFC.cool gratis.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-id&mt=8" class="landing-store-button is-apple" aria-label="Unduh di App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Unduh NFC.cool di App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-id" class="landing-store-button is-google" aria-label="Dapatkan di Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Dapatkan NFC.cool di Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ generator barcode</h2>

<details class="faq-item">
<summary>Jenis barcode apa saja yang bisa saya buat?</summary>
<p>Ada 90 jenis: kode ritel (EAN, UPC, ISBN, GS1 DataBar), kode pengiriman (GS1-128, ITF-14, SSCC-18), kode umum (Code 128, Code 39, Code 93, Codabar, 2 of 5, dan lainnya), kode kesehatan, kode 2D (QR Code, Data Matrix, PDF417, Aztec, MaxiCode, DotCode, Han Xin), serta kode pos dari AS, Inggris, Belanda, Jepang, dan Australia.</p>
</details>

<details class="faq-item">
<summary>Apa itu digit periksa?</summary>
<p>Digit terakhir dari nomor EAN, UPC, atau ITF-14. Digit ini dihitung dari digit lainnya, sehingga pemindai tahu jika ada digit yang salah dibaca. Ketik nomornya tanpa digit itu dan alat ini menambahkannya; ketik dengan digit itu dan alat ini memeriksanya.</p>
</details>

<details class="faq-item">
<summary>Bolehkah saya memakai barcode ini pada produk yang saya jual?</summary>
<p>Gambar barcode-nya bebas Anda pakai di mana saja. Yang penting adalah nomornya: toko dan marketplace mengharapkan EAN atau UPC yang terdaftar di GS1 atas nama perusahaan Anda. Setelah Anda punya nomor itu, alat ini menggambar barcode-nya.</p>
</details>

<details class="faq-item">
<summary>Bagaimana cara menulis data GS1?</summary>
<p>Tulis setiap application identifier di dalam tanda kurung, diikuti nilainya: (01) untuk nomor produk, (10) untuk batch, (17) untuk tanggal kedaluwarsa, misalnya (01)09521234543213(10)ABC123. Jenis GS1 menampilkan format ini sebagai contohnya.</p>
</details>

<details class="faq-item">
<summary>Sebaiknya pakai Code 128 atau Code 39?</summary>
<p>Code 128 untuk apa pun yang baru: bisa menyimpan huruf kecil dan simbol, dan lebih ringkas. Pilih Code 39 hanya jika sistem atau pemindai lama memintanya.</p>
</details>

<details class="faq-item">
<summary>Apakah gratis, dan apakah data saya dikirim ke suatu tempat?</summary>
<p>Gratis, tanpa akun dan tanpa batas. Barcode digambar di browser Anda, dan tidak ada yang Anda ketik yang diunggah atau disimpan.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bc.empty": "Ketik angka atau teks untuk barcode Anda, misalnya {example}", "bc.ok": "Pindai sekali dengan ponsel Anda sebelum mencetak banyak.", "bc.err.check": "Digit periksanya tidak cocok. Hapus digit terakhir, dan digit yang benar akan ditambahkan otomatis.", "bc.err.tooLong": "Terlalu panjang untuk {format}. Persingkat, atau pilih jenis yang bisa menampung lebih banyak.", "bc.err.gs1": "{format} menerima data GS1 dengan setiap application identifier di dalam tanda kurung, misalnya {example}", "bc.err.format": "{format} tidak menerima isian ini. Contohnya seperti ini: {example}", "bc.label": "{format}: {value}"}</script>
<script type="module" src="/tools/tools.mjs"></script>
