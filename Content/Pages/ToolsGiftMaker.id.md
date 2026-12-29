---
title: "Pembuat hadiah NFC: hadiah 3D di tag NFC"
slug: "tools/nfc-gift-maker"
description: "Tulis pesan, pilih dari 18 bungkus, dan dapatkan tautan gratis yang terbuka sebagai hadiah 3D. Tulis ke tag NFC, dan siapa pun yang mengetuk tag akan membuka hadiah Anda. Tanpa mendaftar."
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# Pembuat hadiah NFC

Tulis pesan, pilih bungkusnya, dan dapatkan tautan yang terbuka sebagai hadiah 3D. Tulis ke tag NFC, dan siapa pun yang mengetuk tag akan menarik pita dan membuka hadiah Anda. Gratis dan privat.

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">Bungkus</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Segala acara</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ulang tahun</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Pernikahan</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Kelahiran bayi</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Wisuda</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Terima kasih</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Natal</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Hanukkah</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Tahun Baru Imlek</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Hari Valentine</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ramadan</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Idulfitri</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Paskah</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Hari Ibu</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Iduladha</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Hari Ayah</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Maulid Nabi</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Diwali</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">Untuk (opsional)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">Dari (opsional)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">Pesan Anda</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="Selamat ulang tahun! Makan malam saya yang traktir."></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">Tautan (opsional)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">Voucer, lagu, video, atau album foto. Terbuka dengan tombol di bawah pesan Anda.</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">Tulis pesan untuk mendapatkan tautan.</p>
<div data-gift-ready hidden>
<div class="tool-label">Tautan hadiah Anda</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="Salin tautan hadiah">Salin</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>Pratinjau</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## Sekarang tulis ke tag

Unduh aplikasi NFC.cool gratis, tempel tautan Anda, lalu tulis ke tag NFC. Tidak sampai satu menit.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-id&mt=8" class="landing-store-button is-apple" aria-label="Unduh di App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Unduh NFC.cool di App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-id" class="landing-store-button is-google" aria-label="Dapatkan di Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Dapatkan NFC.cool di Google Play" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>Sedang di komputer? Pindai kode ini dengan ponsel untuk melanjutkan hadiah yang sama di sana.</p>
</div>
-->

</section>

<section class="page-section">

## Cara menulis hadiah ke tag NFC

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>Dapatkan aplikasi NFC.cool</h3>
<p>Unduh di ponsel yang akan Anda pakai untuk menulis tag. Gratis di iPhone dan Android.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>Tempel tautannya sebagai tautan web</h3>
<p>Di aplikasi, ketuk <strong>Tulis NFC</strong>, pilih <strong>Tautan Web</strong>, lalu tempel tautan hadiah Anda.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>Dekatkan ponsel ke tag</h3>
<p>Mulai menulis, lalu sentuhkan ponsel ke tag: tepi atas pada iPhone, bagian tengah belakang pada sebagian besar ponsel Android. Setelah itu ketuk sekali untuk membukanya sendiri.</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ hadiah NFC</h2>

<details class="faq-item">
<summary>Apakah penerima membutuhkan aplikasinya?</summary>
<p>Tidak. Penerima cukup mendekatkan ponsel ke tag, dan hadiahnya terbuka di browser. iPhone mulai XS dan XR membaca tag dengan sendirinya, begitu juga ponsel Android dengan NFC aktif.</p>
</details>

<details class="faq-item">
<summary>Tag NFC mana yang sebaiknya saya beli?</summary>
<p>Stiker atau kartu kosong NTAG213, NTAG215, atau NTAG216 mana saja. Pesan pendek muat di NTAG213 yang kecil. Untuk pesan atau tautan panjang, pilih NTAG215 atau NTAG216. Alat ini menunjukkan tag mana yang muat.</p>
</details>

<details class="faq-item">
<summary>Siapa yang dapat membaca hadiah saya?</summary>
<p>Siapa pun yang mengetuk tag atau memiliki tautannya. Seluruh hadiah ada di dalam tautan, bukan di server, dan yang Anda ketik di sini tidak dikirim kepada saya. Jangan masukkan kata sandi atau rahasia lain.</p>
</details>

<details class="faq-item">
<summary>Apakah hadiahnya bisa kedaluwarsa?</summary>
<p>Tidak. Hadiah tersimpan di tag dan bisa dibuka sesering yang Anda mau. Untuk mengubahnya, buat tautan baru dan tulis ke tag yang sama, selama tag itu tidak terkunci.</p>
</details>

<details class="faq-item">
<summary>Bisakah saya mengirim hadiah tanpa tag?</summary>
<p>Bisa. Kirim tautannya lewat pesan, dan hadiah 3D yang sama akan terbuka.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "Tulis pesan untuk mendapatkan tautan.", "gift.fits": "Muat di {tags}.", "gift.tooLong": "Terlalu panjang untuk tag. Persingkat pesan atau tautannya.", "gift.insecure": "Hadiah hanya membuka tautan aman. Gunakan alamat yang diawali https.", "gift.invalid": "Tautan ini tampaknya salah. Periksa alamatnya.", "gift.copyFailed": "Browser Anda memblokir penyalinan. Pilih tautannya dan salin secara manual.", "gift.qr": "Kode QR yang membuka hadiah ini di ponsel Anda"}</script>
<script type="module" src="/tools/tools.mjs"></script>
