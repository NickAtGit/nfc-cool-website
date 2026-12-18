---
title: "Generator QR code gratis: tanpa daftar, tidak pernah kedaluwarsa"
slug: "tools/qr-code-generator"
description: "Buat kode QR gratis untuk tautan atau teks apa pun, dengan warna pilihan Anda, lalu unduh sebagai SVG atau PNG. Tanpa daftar, tanpa pelacakan, dan kodenya tidak pernah kedaluwarsa karena langsung mengarah ke tautan Anda."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Generator kode QR

Tempel tautan atau ketik teks, lalu dapatkan kode QR yang bisa langsung Anda cetak atau bagikan. Gratis, tanpa akun, dan kodenya berfungsi selamanya: kode ini menyimpan tautan Anda sendiri, bukan pengalihan lewat server orang lain.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">Tautan atau teks</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">Koreksi kesalahan</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">Rendah: kode terkecil, untuk layar</option>
<option value="M" selected>Sedang: cocok untuk sebagian besar cetakan</option>
<option value="Q">Tinggi: untuk permukaan kasar dan luar ruangan</option>
<option value="H">Tertinggi: tahan goresan dan kotoran</option>
</select>
<p class="tool-fieldset-title">Warna kode</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="Warna kode"/></div>
<p class="tool-fieldset-title">Warna latar</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="Warna latar"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Ketik tautan atau teks.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Unduh SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Unduh PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Buat kode yang selalu terbaca

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>Buat tautannya pendek</h3>
<p>Setiap karakter menambah titik. Tautan pendek menghasilkan kode dengan modul besar yang bisa dibaca ponsel dari jarak lebih jauh dan dalam cahaya redup.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>Gelap di atas terang</h3>
<p>Warna apa pun bisa dipakai, asalkan kodenya jelas lebih gelap daripada latarnya. Kode terang di atas latar gelap membingungkan banyak pemindai, jadi alat ini memperingatkan Anda.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Cetak cukup besar</h3>
<p>Sekitar 2 cm (0,8 inci) adalah ukuran terkecil untuk kode yang dipindai dari jarak sejangkauan tangan; tambahkan 1 cm untuk setiap 10 cm jarak pindai. SVG tetap tajam di ukuran berapa pun.</p>
</article>

</div>

</section>

<section class="page-section">

## Mengapa kode ini tidak pernah kedaluwarsa

Banyak situs kode QR membuat kode "dinamis": kodenya menyimpan tautan pendek milik mereka, yang lalu meneruskan ke tautan Anda. Dengan begitu mereka bisa menghitung pindaian, tapi juga bisa mematikan kode Anda saat masa uji coba berakhir atau langganan berhenti. Menu, brosur, dan kemasan yang sudah dicetak pernah berhenti berfungsi gara-gara hal ini.

Kode yang dibuat di sini bersifat statis. Kode ini menyimpan tautan atau teks Anda sendiri, jadi tetap berfungsi tanpa situs ini, tanpa akun, dan tanpa saya. Konsekuensinya: untuk mengubah tujuannya, Anda perlu membuat kode baru. Jika ingin mengubah tujuan kode yang sudah dicetak di kemudian hari, arahkan kode itu ke halaman yang Anda kelola, lalu ubah halaman tersebut.

Ingin kode dengan warna merek Anda dan logo di tengahnya? [QR Code Studio](/id/features/qr-scanner/) di aplikasi NFC.cool gratis bisa melakukannya, dan aplikasi ini juga memindai semua jenis kode QR dan [barcode](/id/tools/barcode-generator/). Untuk Wi-Fi dan detail kontak ada alat khususnya: [generator kode QR Wi-Fi](/id/tools/wifi-qr-code-generator/) dan [generator kode QR kartu nama](/id/tools/business-card-qr-code-generator/). Atau lewati kamera sepenuhnya: [tag NFC](/id/blog/nfc-tags-beginners-guide/) membuka tautan yang sama dengan sekali ketuk.

</section>

<section class="page-hero nfc-reader-cta">

## Pindai dan rancang kode QR

Pindai kode QR atau barcode apa pun, dan rancang kode dengan logo dan warna Anda, di aplikasi NFC.cool gratis.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-id&mt=8" class="landing-store-button is-apple" aria-label="Unduh di App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Unduh NFC.cool di App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-id" class="landing-store-button is-google" aria-label="Dapatkan di Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Dapatkan NFC.cool di Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ generator kode QR</h2>

<details class="faq-item">
<summary>Apakah generator kode QR ini benar-benar gratis?</summary>
<p>Ya. Tanpa akun, tanpa watermark, tanpa batas jumlah kode, dan tanpa paket berbayar. Kode yang Anda buat bebas dipakai di mana saja, termasuk pada produk yang Anda jual.</p>
</details>

<details class="faq-item">
<summary>Apakah kode QR-nya bisa kedaluwarsa?</summary>
<p>Tidak. Kode ini menyimpan tautan atau teks Anda secara langsung, tanpa pengalihan di antaranya, jadi tetap berfungsi selama tautan yang dituju masih aktif.</p>
</details>

<details class="faq-item">
<summary>Bisakah saya mengubah tautan setelah kodenya dicetak?</summary>
<p>Tidak di dalam kodenya sendiri: kode statis menyimpan tautan yang dipakai saat membuatnya. Jika tujuannya mungkin berubah, buat kode untuk halaman di situs web Anda sendiri, lalu perbarui halaman itu kapan pun diperlukan.</p>
</details>

<details class="faq-item">
<summary>Tingkat koreksi kesalahan mana yang sebaiknya saya pilih?</summary>
<p>Sedang cocok untuk sebagian besar cetakan. Pilih Tinggi atau Tertinggi untuk kode di permukaan kasar, di luar ruangan, atau dengan logo yang dicetak di tengahnya; sebagai gantinya, kodenya jadi lebih padat. Rendah menghasilkan kode terkecil dan cukup untuk layar.</p>
</details>

<details class="faq-item">
<summary>SVG atau PNG?</summary>
<p>SVG untuk cetak dan aplikasi desain, karena tetap tajam di ukuran berapa pun. PNG untuk dokumen, slide, pesan, dan di mana pun yang memerlukan gambar; lebarnya 1200 piksel.</p>
</details>

<details class="faq-item">
<summary>Apakah Anda bisa melihat isi kode saya?</summary>
<p>Tidak. Kodenya dibuat di browser Anda, dan tidak ada yang Anda ketik yang diunggah, disimpan, atau dihitung.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qrgen.empty": "Ketik tautan atau teks.", "qrgen.link": "Membuka {url} saat dipindai.", "qrgen.text": "Menampilkan teks ini saat dipindai.", "qrgen.dense": "Kode ini padat. Cetak dengan lebar minimal 3 cm (1,2 inci), atau pakai tautan yang lebih pendek.", "qrgen.low": "Kedua warna ini terlalu mirip: sebagian kamera tidak akan bisa membaca kodenya. Buat kodenya lebih gelap atau latarnya lebih terang.", "qrgen.inverted": "Kode terang di atas latar gelap tidak bisa dipindai di banyak ponsel. Tukar kedua warnanya.", "qrgen.label": "Kode QR: {text}", "qr.size": "{b} byte data, kode QR {m} x {m}.", "qr.tooLong": "Isinya terlalu banyak untuk satu kode QR. Persingkat, atau taruh di halaman web lalu buat kode untuk tautan halaman itu."}</script>
<script type="module" src="/tools/tools.mjs"></script>
