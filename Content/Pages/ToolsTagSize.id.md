---
title: "Kalkulator ukuran tag NFC: tag NFC mana yang saya butuhkan?"
slug: "tools/nfc-tag-size-calculator"
description: "Kalkulator memori tag NFC gratis. Ketik tautan, teks, kontak, atau jaringan Wi-Fi, lalu lihat ukuran NDEF persisnya dalam byte dan apakah muat di NTAG213, NTAG215, NTAG216, atau chip lain."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Kalkulator ukuran tag NFC

Apakah tautan Anda muat di NTAG213, atau Anda perlu NTAG215? Ketik apa yang ingin Anda simpan di tag, dan saya akan menghitung byte persis yang ditulis ponsel, termasuk amplopnya, lalu menunjukkan semua tag yang bisa menampungnya.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">Apa yang akan ditulis ke tag</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">Tautan</option>
<option value="text">Teks</option>
<option value="contact">Kartu kontak (vCard)</option>
<option value="wifi">Jaringan Wi-Fi</option>
<option value="phone">Nomor telepon</option>
<option value="email">Email</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="Tautan"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="Teks Anda di sini" aria-label="Teks"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="Nama lengkap" aria-label="Nama kontak"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Telepon (opsional)" aria-label="Telepon, opsional"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Email (opsional)" aria-label="Email, opsional"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Perusahaan (opsional)" aria-label="Perusahaan, opsional"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="Situs web (opsional)" aria-label="Situs web, opsional"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="Nama jaringan (SSID)" aria-label="Nama jaringan Wi-Fi"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="Kata sandi" aria-label="Kata sandi Wi-Fi"/>
<select class="nfc-reader-select" data-k="security" aria-label="Keamanan Wi-Fi">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">Terbuka (tanpa kata sandi)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Nomor telepon" aria-label="Nomor telepon"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Alamat email" aria-label="Alamat email"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="Subjek (opsional)" aria-label="Subjek email, opsional"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>byte</small></p>
<p class="tool-result-note" data-ts-summary>Pesan NDEF untuk tautan ini berukuran 20 byte. Pesan ini muat di semua tag pada tabel di bawah.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>Byte yang akan ditulis (TLV Type 2, hex)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/id/tools/ndef-decoder/" hidden>Buka byte ini di dekoder NDEF</a></details>
</div>
</div>

</section>

<section class="page-section">

## Berapa banyak yang muat di setiap tag NFC

Inilah angka yang dipakai kalkulator, untuk satu tautan yang diawali `https://`. Area NDEF adalah ruang yang ditawarkan capability container chip; amplop di sekeliling pesan Anda (header TLV dan penanda akhirnya, atau panjang dua byte pada chip Type 4) ikut memakai ruang itu.

<div class="table-scroll">

| Tag | Area NDEF | Karakter tautan setelah https:// | Berfungsi di iPhone |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48 byte | 40 | ya |
| NTAG212 | 128 byte | 115 | ya |
| Ultralight EV1 128 B | 128 byte | 120 | ya |
| ICODE SLIX | 108 byte | 100 | ya |
| NTAG213 | 144 byte | 131 | ya |
| NTAG 424 DNA | file NDEF 256 byte | 249 | ya |
| ICODE SLIX2 | 312 byte | 299 | ya |
| NTAG215 | 496 byte | 483 | ya |
| NTAG216 | 872 byte | 859 | ya |
| DESFire EV3 2K | hingga 2048 byte | hingga 2038 | ya |

</div>

Tiga tag yang akan Anda temukan di hampir setiap toko adalah NTAG213, NTAG215, dan NTAG216. Versi singkat saya: NTAG213 untuk tautan, NTAG215 untuk kartu kontak, dan NTAG216 hanya jika vCard besar atau teks panjang harus disimpan di tag itu sendiri. Tag yang saya beli ada di halaman [tag NFC yang saya rekomendasikan](/id/affiliate-links/), dan jika Anda ingin mendalaminya, setiap chip dijelaskan di [panduan lengkap tag NFC](/id/blog/ultimate-nfc-tag-guide/) saya.

</section>

<section class="page-section">

## Cara saya menghitung byte

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>Rekamannya</h3>
<p>Konten Anda menjadi rekaman NDEF: satu byte flag, panjang tipe, panjang payload, dan tipe, lalu payload-nya. Tautan dipersingkat di tengah jalan: <code>https://</code> menjadi satu byte prefiks.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>Amplopnya</h3>
<p>Pada tag NTAG, Ultralight, dan ICODE, pesan berada di dalam TLV: satu byte untuk tipe, satu byte panjang (tiga byte mulai dari 255 byte), dan penanda akhir. NTAG213 atau NTAG212 dalam kondisi pabrik juga menyimpan Lock Control TLV sebesar 5 byte.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>Hasilnya</h3>
<p>Jika pesan beserta amplopnya muat di area NDEF chip, berarti muat. Ini aturan yang sama dengan yang dipakai aplikasi NFC.cool saya saat menulis tag, jadi angkanya sesuai dengan yang terjadi pada tag sungguhan.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Tulis ke tag

Sudah menemukan tag yang tepat? Aplikasi NFC.cool gratis <a href="/id/features/nfc-reader-writer/">menulis 25+ jenis data</a>, dari tautan dan kontak hingga jaringan Wi-Fi, di iPhone dan Android, dan aplikasi ini memberi tahu chip persis serta memori kosong dari tag apa pun yang Anda dekatkan ke ponsel.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-id&mt=8" class="landing-store-button is-apple" aria-label="Unduh di App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Unduh NFC.cool di App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-id" class="landing-store-button is-google" aria-label="Dapatkan di Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Dapatkan NFC.cool di Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ ukuran tag NFC</h2>

<details class="faq-item">
<summary>Berapa karakter yang muat di NTAG213?</summary>
<p>131 karakter tautan setelah https:// pada NTAG213 dalam kondisi pabrik. Chip ini punya 144 byte memori pengguna, dan Lock Control TLV bawaan pabrik, amplop NDEF, header rekaman, serta byte prefiks memakai 13 di antaranya. Untuk teks biasa sedikit lebih sedikit, karena rekaman teks juga menyimpan kode bahasanya.</p>
</details>

<details class="faq-item">
<summary>Apakah vCard muat di NTAG213?</summary>
<p>Biasanya tidak. Kontak dengan nama, telepon, email, dan situs web menjadi vCard sekitar 130 byte, dan dengan header rekaman serta amplopnya, ukurannya melebihi NTAG213 sekitar 9 byte, jadi Anda memerlukan NTAG215 atau NTAG216. vCard mentah juga sangat terbatas meskipun muat: iPhone tidak membuka data vCard dari tag dengan sendirinya, hanya lewat aplikasi yang siap membacanya (<a href="/id/blog/vcard-nfc-iphone-not-working/">saya jelaskan alasannya di sini</a>), tidak ada ruang untuk foto atau logo, dan setiap jabatan atau nomor baru berarti menulis ulang tag. Itulah sebabnya saya membuat <a href="/id/business-card/">NFC.cool Business Card</a>: aplikasi ini menaruh tautan pendek ke kartu Anda di tag apa pun, termasuk NTAG213. Kartu itu terbuka di iPhone dan Android tanpa aplikasi, Anda bisa mengubah detail kapan saja tanpa menyentuh tag, dan orang yang Anda temui bisa mengirim balik detail mereka.</p>
</details>

<details class="faq-item">
<summary>Mengapa aplikasi saya menampilkan memori lebih kecil daripada datasheet chip?</summary>
<p>Datasheet menyebut memori total, yang mencakup nomor seri, lock bit, dan halaman konfigurasi. Yang bisa Anda pakai adalah area NDEF, dan pada NTAG215 dan NTAG216, capability container bawaan NXP sendiri mendeklarasikan 496 dan 872 byte, sedikit lebih kecil dari memori penggunanya. Aplikasi yang melaporkan angka yang lebih kecil itu benar.</p>
</details>

<details class="faq-item">
<summary>Apakah tautan yang lebih pendek lebih baik?</summary>
<p>Ya. Tautan pendek muat di tag terkecil dan termurah, dan terbaca lebih cepat. Jika tautan Anda panjang, layanan penyingkat tautan atau halaman di domain Anda sendiri membuatnya tetap muat di NTAG213.</p>
</details>

<details class="faq-item">
<summary>Apakah kalkulator ini gratis?</summary>
<p>Sepenuhnya gratis, tanpa daftar. Kalkulator ini berjalan di browser Anda, jadi apa yang Anda ketik tidak pernah meninggalkan perangkat Anda.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "byte", "fits": "Muat, sisa {n} byte", "fitsExact": "Muat pas", "tooBig": "Kelebihan {n} byte", "smallest": "Pilih {chip}: tag umum terkecil yang bisa menampungnya.", "smallestRare": "Terlalu besar untuk NTAG213, 215, dan 216 yang umum. Chip terkecil yang bisa menampungnya adalah {chip}.", "noneFits": "Ini terlalu besar untuk semua tag di sini. Taruh kontennya di halaman web, lalu tulis tautannya saja.", "empty": "Ketik sesuatu untuk melihat ukurannya.", "common": "umum"}</script>
<script type="module" src="/tools/tools.mjs"></script>
