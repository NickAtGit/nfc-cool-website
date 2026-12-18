---
title: "Generator kode QR Wi-Fi gratis: bagikan Wi-Fi tanpa memberi tahu kata sandi"
slug: "tools/wifi-qr-code-generator"
description: "Buat kode QR gratis untuk tersambung ke jaringan Wi-Fi Anda dengan sekali pindai, di iPhone dan Android. Tanpa mengetik kata sandi. Unduh sebagai SVG atau PNG untuk dicetak di rumah, kafe, atau kantor Anda."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Generator kode QR Wi-Fi

Ketik nama jaringan dan kata sandi Anda, lalu dapatkan kode QR yang cukup dipindai tamu dengan kamera untuk tersambung, tanpa mengetik dan tanpa mengeja kata sandi. Gratis, dan kata sandinya tidak pernah meninggalkan browser Anda.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">Nama jaringan (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">Kata sandi</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="Kata sandi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">Keamanan</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA, WPA2, atau WPA3 (sebagian besar jaringan)</option>
<option value="wep">WEP (router lama)</option>
<option value="open">Tanpa keamanan (jaringan terbuka)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> Jaringan ini tersembunyi</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Ketik nama jaringan Wi-Fi Anda.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Unduh SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Unduh PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Cara tamu Anda tersambung

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>Arahkan kamera</h3>
<p>Di iPhone dan Android, aplikasi kamera bawaan mengenali kode Wi-Fi. Tidak perlu aplikasi tambahan.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>Ketuk Gabung</h3>
<p>Ponsel menampilkan nama jaringan dan tombol Gabung. Sekali ketuk, mereka langsung online, tanpa pernah melihat atau mengetik kata sandi.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>Cetak di tempat orang biasa bertanya</h3>
<p>Di dekat router, di kulkas, di meja kafe, atau di ruang rapat. Pakai SVG untuk cetak: tetap tajam di ukuran berapa pun.</p>
</article>

</div>

</section>

<section class="page-section">

## Lebih cepat lagi: tag NFC Wi-Fi

Kode QR memerlukan kamera. Tag NFC cukup diketuk: ponsel Android menawarkan untuk bergabung ke jaringan begitu menyentuhnya. Tempelkan stiker di samping kode QR, dan setiap tamu bisa memilih cara yang berfungsi di ponselnya. Jaringan rumah biasa memakan sekitar 100 byte, jadi NTAG213 yang kecil sudah cukup; [kalkulator ukuran tag](/id/tools/nfc-tag-size-calculator/) memberi tahu angka untuk jaringan Anda.

Aplikasi NFC.cool gratis [menulis jaringan Wi-Fi ke tag NFC](/id/features/nfc-reader-writer/) di iPhone dan Android, dan [QR Code Studio](/id/features/qr-scanner/)-nya mengubah kode ini menjadi kode dengan warna Anda dan logo Anda di tengahnya. Di Android, Anda juga bisa menulis tag Wi-Fi langsung di Chrome dengan [pembaca NFC online](/id/online-nfc-reader/) saya.

</section>

<section class="page-hero nfc-reader-cta">

## Wi-Fi lewat ketukan atau pindaian

Tulis Wi-Fi ke tag NFC, atau rancang kode QR dengan logo dan warna Anda, di aplikasi NFC.cool gratis.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-id&mt=8" class="landing-store-button is-apple" aria-label="Unduh di App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Unduh NFC.cool di App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-id" class="landing-store-button is-google" aria-label="Dapatkan di Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Dapatkan NFC.cool di Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ kode QR Wi-Fi</h2>

<details class="faq-item">
<summary>Apakah kode QR Wi-Fi berfungsi di iPhone?</summary>
<p>Ya. Kamera iPhone sudah bisa membaca kode QR Wi-Fi sejak iOS 11, dan ponsel Android membacanya di kamera atau dengan Google Lens. Tamu cukup mengarahkan kamera dan mengetuk Gabung.</p>
</details>

<details class="faq-item">
<summary>Apakah aman menaruh kata sandi Wi-Fi di kode QR?</summary>
<p>Kode ini menyimpan kata sandi sebagai teks biasa, jadi siapa pun yang memindainya bisa tersambung, sama seperti siapa pun yang membaca kata sandi di secarik catatan. Taruh di tempat Anda biasa menaruh catatan itu, dan gunakan jaringan tamu untuk pengunjung jika router Anda memilikinya.</p>
</details>

<details class="faq-item">
<summary>Apa yang terjadi jika saya mengganti kata sandi Wi-Fi?</summary>
<p>Kode lama berhenti berfungsi, karena kata sandinya ada di dalam kode itu. Buat kode baru di sini dan cetak lagi. <a href="/id/blog/nfc-tags-beginners-guide/">Tag NFC</a> bisa ditulis ulang, tidak perlu dicetak ulang.</p>
</details>

<details class="faq-item">
<summary>Apakah kata sandi saya dikirim ke suatu tempat?</summary>
<p>Tidak. Kodenya dibuat di browser Anda, dan tidak ada yang Anda ketik yang diunggah atau disimpan.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"wifi.empty": "Ketik nama jaringan Wi-Fi Anda.", "wifi.label": "Kode QR untuk tersambung ke jaringan Wi-Fi {ssid}", "qr.size": "{b} byte data, kode QR {m} x {m}.", "qr.dense": "Kode ini padat. Cetak dengan lebar minimal 3 cm (1,2 inci), atau hilangkan alamat dan catatan.", "qr.tooLong": "Isinya terlalu banyak untuk satu kode QR. Persingkat, atau taruh di halaman web lalu buat kode untuk tautan halaman itu."}</script>
<script type="module" src="/tools/tools.mjs"></script>
