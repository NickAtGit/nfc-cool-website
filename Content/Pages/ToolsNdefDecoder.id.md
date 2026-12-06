---
title: "Dekoder NDEF: dekode byte tag NFC secara online"
slug: "tools/ndef-decoder"
description: "Dekoder dan parser NDEF online gratis. Tempelkan hex dari tag NFC, dump memori, atau blok TLV, lalu lihat setiap rekaman: tautan, teks, vCard, Wi-Fi, smart poster, flag, dan prefiks."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Dekoder NDEF

Tempelkan byte mentah dari tag NFC, dan saya akan mengurai pesan NDEF-nya untuk Anda: setiap rekaman, tipenya, flag-nya, dan isinya. Dekoder ini menerima pesan polos, blok TLV, dump memori NTAG dari halaman 0, dump ICODE, atau file NDEF Type 4.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">Byte dari tag Anda, dalam hex</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">Coba contoh</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## Apa yang dipahami dekoder ini

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>Setiap tipe rekaman</h3>
<p>Tautan dengan prefiks URI yang sudah diuraikan, teks beserta bahasanya, kontak vCard, kredensial Wi-Fi, smart poster beserta rekaman di dalamnya, rekaman aplikasi Android, serta tipe MIME dan eksternal.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Apa pun yang Anda salin</h3>
<p>Spasi, titik dua, koma, baris baru, dan prefiks <code>0x</code> tidak masalah. Saya menemukan pesannya sendiri: di awal, di dalam TLV, setelah capability container NTAG di byte 12, atau di belakang panjang file Type 4.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Bit di header</h3>
<p>Setiap rekaman menampilkan byte flag-nya dengan MB, ME, CF, SR, dan IL diuraikan, type name format-nya, panjang payload-nya, dan byte mentahnya, sehingga Anda bisa memeriksa sebuah encoder byte demi byte.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Tag yang dibutuhkan</h3>
<p>Setelah mendekode, saya memberi tahu chip umum terkecil yang bisa menampung pesan itu. <a href="/id/tools/nfc-tag-size-calculator/">Kalkulator ukuran tag</a> bekerja sebaliknya: kalkulator itu menyusun byte-nya untuk Anda.</p>
</article>

</div>

</section>

<section class="page-section">

## Membaca rekaman NDEF secara manual

Ambil contoh dari datasheet NXP sendiri, `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`:

<div class="table-scroll">

| Byte | Kolom | Arti |
| --- | --- | --- |
| D1 | flag | 1101 0001: message begin, message end, short record, type name format 1 (well-known) |
| 01 | panjang tipe | tipenya sepanjang 1 byte |
| 0C | panjang payload | 12 byte payload mengikuti tipe |
| 55 | tipe | "U", rekaman URI |
| 01 | prefiks URI | kode 01 berarti http://www. |
| 6E 78 70 ... 66 63 | sisa URI | nxp.com/nfc |

</div>

Jika digabungkan, tag ini membuka `http://www.nxp.com/nfc`. Daftar lengkap kode prefiks dan tipe rekaman lainnya ada di [panduan lengkap tag NFC](/id/blog/ultimate-nfc-tag-guide/) saya.

</section>

<section class="page-hero nfc-reader-cta">

## Ambil byte dari tag

<a href="/id/features/nfc-reader-writer/">Aplikasi NFC.cool</a> gratis membaca tag apa pun dan menampilkan rekamannya, dan di iPhone serta Android aplikasi ini bisa men-dump memori mentah chip untuk Anda tempelkan di sini. Di Android, <a href="/id/online-nfc-reader/">pembaca NFC online</a> saya menampilkan rekaman tag di browser.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-id&mt=8" class="landing-store-button is-apple" aria-label="Unduh di App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Unduh NFC.cool di App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-id" class="landing-store-button is-google" aria-label="Dapatkan di Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Dapatkan NFC.cool di Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ dekoder NDEF</h2>

<details class="faq-item">
<summary>Apa itu NDEF?</summary>
<p>NDEF, atau NFC Data Exchange Format, adalah amplop yang dipakai ponsel untuk menyimpan data di <a href="/id/blog/nfc-tags-beginners-guide/">tag NFC</a>. Satu pesan berisi satu rekaman atau lebih, dan setiap rekaman punya tipe (tautan, teks, kontak) dan payload.</p>
</details>

<details class="faq-item">
<summary>Bisakah saya menempelkan dump memori lengkap?</summary>
<p>Bisa. Untuk tag NTAG dan Ultralight, tempelkan dump mulai dari halaman 0: saya menemukan capability container di byte 12 dan membaca TLV sesudahnya. Dump ICODE yang diawali capability container juga bisa.</p>
</details>

<details class="faq-item">
<summary>Mengapa muncul pesan bahwa tidak ada pesan NDEF yang ditemukan?</summary>
<p>Byte tersebut mungkin berasal dari tag yang belum pernah diformat untuk NDEF, dari sektor MIFARE Classic beserta kuncinya, atau dari tengah sebuah pesan. Coba tempelkan mulai dari byte pertama memori pengguna, atau dari halaman 0 dump.</p>
</details>

<details class="faq-item">
<summary>Apakah byte saya diunggah?</summary>
<p>Tidak. Dekoder berjalan di browser Anda. Apa yang Anda tempelkan tidak pernah meninggalkan perangkat Anda.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "byte", "common": "umum", "decode.source.message": "Dibaca sebagai pesan NDEF polos.", "decode.source.tlv": "Pesan NDEF ditemukan di dalam blok TLV (03 ...).", "decode.source.type2Dump": "Dibaca sebagai dump memori Type 2 (NTAG, Ultralight) dari halaman 0.", "decode.source.type5Dump": "Dibaca sebagai dump memori Type 5 (ICODE, ST25DV) dari capability container.", "decode.source.type4File": "Dibaca sebagai file NDEF Type 4 dengan panjang dua byte.", "decode.err.empty": "Tempelkan byte dari tag Anda dalam bentuk hex.", "decode.err.notHex": "Itu bukan hex. Gunakan hanya 0-9 dan A-F; spasi, titik dua, dan 0x tidak masalah.", "decode.err.odd": "Ada satu digit yang hilang: hex selalu berpasangan.", "decode.err.noNdef": "Saya tidak menemukan pesan NDEF di byte ini.", "decode.err.truncated": "Pesannya berhenti terlalu awal: header-nya menjanjikan lebih banyak byte daripada yang Anda tempelkan.", "decode.err.invalid": "Byte ini tidak membentuk pesan NDEF yang valid.", "decode.empty": "Tag ini sudah diformat untuk NDEF tetapi tidak berisi rekaman.", "decode.records": "{n} rekaman, total {b} byte.", "decode.record1": "1 rekaman, total {b} byte.", "decode.fit": "Pesan ini muat di {chip}, tag umum terkecil yang bisa menampungnya.", "decode.fitRare": "Pesan ini terlalu besar untuk tag umum; chip terkecil yang bisa menampungnya adalah {chip}.", "decode.record": "Rekaman {n}", "kind.uri": "Tautan", "kind.phone": "Telepon", "kind.email": "Email", "kind.sms": "SMS", "kind.location": "Lokasi", "kind.text": "Teks", "kind.vcard": "Kartu kontak", "kind.wifi": "Jaringan Wi-Fi", "kind.smartPoster": "Smart Poster", "kind.androidApp": "Aplikasi Android", "kind.mime": "Data MIME", "kind.external": "Tipe eksternal", "kind.empty": "Rekaman kosong", "kind.chunk": "Rekaman terpotong (chunked)", "kind.unknown": "Rekaman tidak dikenal", "field.tnf": "Type name format", "field.type": "Tipe", "field.id": "ID rekaman", "field.payload": "Payload", "field.flags": "Flag", "field.lang": "Bahasa", "field.encoding": "Encoding", "field.prefix": "Prefiks URI", "field.ssid": "Jaringan", "field.auth": "Keamanan", "field.key": "Kata sandi", "field.name": "Nama", "field.raw": "Byte mentah", "field.offset": "Offset", "value.binary": "(data biner, lihat byte mentah)", "value.none": "(tidak ada)"}</script>
<script type="module" src="/tools/tools.mjs"></script>
