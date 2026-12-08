---
title: "Keamanan NFC.cool Business Card: cara kami melindungi data Anda"
slug: "business-card/security"
description: "Cara NFC.cool Business Card melindungi kartu Anda, kontak Anda, dan prospek tim Anda: enkripsi, akses, apa yang kami simpan dan berapa lama, serta cara melaporkan masalah."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# Keamanan di NFC.cool Business Card

Kartu Anda, kontak yang Anda kumpulkan, dan prospek tim Anda adalah milik Anda. Kami melindunginya saat dikirim, di tempat penyimpanannya, dan di dalam tim Anda, hanya menyimpan yang kami perlukan selama kami memerlukannya, dan tidak pernah menjual apa pun darinya. Halaman ini menjelaskan caranya, dan menautkan setiap poin ke dokumen tempat kami berkomitmen atasnya.

<p class="landing-hero-trust">Terakhir ditinjau pada 8 Desember 2026</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="Layar pengaturan profil di ponsel, di samping gembok yang terbuka lalu terkunci lagi" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## Saat dikirim

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>HTTPS di setiap koneksi</h3><p>Aplikasi, halaman kartu, dan dasbor web berkomunikasi dengan server kami hanya lewat HTTPS, dan browser diminta untuk tidak memakai yang lain. <a href="/privacy/business-card/#security">Kebijakan privasi</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>Koneksi database terenkripsi</h3><p>Server kami juga mengakses database-nya hanya lewat koneksi terenkripsi.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>Webhook bertanda tangan</h3><p>Setiap webhook yang kami kirim ke tim membawa tanda tangan dan stempel waktu, sehingga sistem penerima bisa memastikan webhook itu berasal dari kami dan bukan kiriman lama yang diputar ulang. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Perjanjian pemrosesan data, Lampiran 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>Sertifikat untuk domain Anda sendiri</h3><p>Saat tim menjalankan kartunya di domain sendiri, kami yang mendapatkan dan memperbarui sertifikatnya, sehingga tautan tersebut juga terenkripsi.</p></article>
</div>

</section>

<section class="page-section">

## Tempat data disimpan

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>Terenkripsi saat disimpan</h3><p>Database kami berjalan di layanan database terkelola DigitalOcean, yang mengenkripsi data yang disimpannya.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>Kata sandi dan PIN</h3><p>Kata sandi disimpan sebagai hash dengan salt, tidak pernah sebagai teks biasa. PIN kartu privat disimpan dalam bentuk terenkripsi. <a href="/privacy/business-card/#security">Kebijakan privasi</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>Token</h3><p>Dari setiap token akses untuk API tim dan asisten AI, kami hanya menyimpan hash-nya. Token dari HubSpot dan Salesforce disimpan dalam bentuk terenkripsi.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>File privat tetap privat</h3><p>Swafoto yang ditinggalkan bersama kontak dan ekspor data Anda disimpan secara privat. Keduanya hanya bisa dibuka lewat tautan bertanda tangan yang kedaluwarsa setelah satu jam untuk swafoto dan setelah 60 detik untuk ekspor.</p></article>
</div>

</section>

<section class="page-section">

## Siapa yang bisa masuk

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>Peran dalam tim</h3><p>Pemilik, admin, manajer, penagihan, atau anggota. Anggota hanya melihat kartu dan kontak mereka sendiri. Peran penagihan tidak melihat kontak sama sekali. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Perjanjian pemrosesan data, Lampiran 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>Keluar dari semua perangkat</h3><p>Aplikasi masuk dengan token akses yang berlaku 15 menit. "Keluar dari semua perangkat", penggantian kata sandi, atau reset kata sandi langsung mengakhiri semua sesi lainnya.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>Token untuk asisten AI</h3><p>Token hanya menjangkau satu tim, hanya bisa membaca kecuali Anda mengizinkan perubahan, kedaluwarsa setelah 90 hari kecuali Anda memilih lain, dan berhenti berlaku saat pemegangnya keluar dari tim. Admin melihat setiap panggilan yang dilakukannya.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>Batas untuk mencegah tebak-tebakan</h3><p>Proses masuk, pengisian PIN, dan formulir kontak dibatasi jumlah percobaannya. Penghitungnya disimpan paling lama satu hari.</p></article>
</div>

</section>

<section class="page-section">

## Cara kami bekerja

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>Tinjauan keamanan internal secara rutin</h3><p>Kami rutin memeriksa layanan untuk mencari masalah keamanan dan memperbaiki yang kami temukan. Seluruh pengujian dijalankan sebelum setiap rilis, dan tidak ada yang dirilis jika ada yang gagal.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>Hak akses minimum di server</h3><p>Layanan berjalan tanpa hak administrator, dan akses admin kami sendiri memerlukan autentikasi dua faktor. Saat membaca situs web untuk Anda, misalnya untuk membuat kartu dari situs Anda, layanan hanya menjangkau alamat publik, tidak pernah jaringan internal kami.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>Log yang lebih sedikit isinya</h3><p>PIN dan token masuk dihapus dari log permintaan kami, log tetap berada di server kami, dan dihapus setelah 14 hari. Laporan error sampai ke Sentry tanpa alamat IP, detail kontak, alamat email, PIN, atau token. <a href="/privacy/business-card/#technical-data-errors-and-security">Kebijakan privasi</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>Cadangan yang kedaluwarsa</h3><p>Data yang dihapus tetap ada di cadangan database kami hingga 7 hari, sampai cadangan itu ditimpa. <a href="/privacy/business-card/#how-long-we-keep-data">Berapa lama kami menyimpan data</a></p></article>
</div>

</section>

<section class="page-section">

## Data Anda, keputusan Anda

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>Ekspor semuanya</h3><p>Unduh semua data Anda sebagai file ZIP kapan saja dari dasbor web atau aplikasi. <a href="/privacy/business-card/#download-your-data">Unduh data Anda</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>Hapus akun Anda</h3><p>Di aplikasi, di dasbor web, atau lewat email. Akun Anda, kartu Anda, dan kontak di dalamnya akan dihapus. <a href="/privacy/business-card/#delete-your-account">Hapus akun Anda</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>Tidak pernah dijual</h3><p>Kami tidak menjual data Anda atau kontak yang Anda kumpulkan, dan tidak memakai prospek Anda untuk kepentingan kami sendiri. <a href="/privacy/business-card/">Kebijakan privasi</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>Hak Anda menurut GDPR</h3><p>Akses, perbaikan, penghapusan, pembatasan, portabilitas, dan keberatan. Kami menjawab dalam waktu satu bulan. <a href="/privacy/business-card/#your-rights">Hak Anda</a></p></article>
</div>

</section>

<section class="page-section">

## Untuk tim

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>Perjanjian pemrosesan data untuk setiap tim</h3><p>Perjanjian kami berdasarkan Pasal 28 GDPR adalah bagian dari ketentuan kami dan berlaku untuk setiap tim, tanpa ada yang perlu ditandatangani. <a href="/terms/business-card/dpa/">Perjanjian pemrosesan data</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>Setiap subprosesor disebutkan</h3><p>Layanan yang menangani data tim Anda dicantumkan beserta lokasinya dan perlindungan untuk masing-masing. Kami memberi tahu pemilik 30 hari sebelum menambah atau mengganti salah satunya. <a href="/terms/business-card/dpa/#annex-3-subprocessors">Subprosesor</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>Diberi tahu dalam 48 jam</h3><p>Jika terjadi pelanggaran yang memengaruhi data tim Anda, kami mengirim email kepada pemilik tim tanpa penundaan yang tidak semestinya, dan jika memungkinkan dalam 48 jam. <a href="/terms/business-card/dpa/#11-personal-data-breaches">Pelanggaran data pribadi</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>Prospek tetap di tim</h3><p>Saat seseorang keluar, kartu dan kontaknya tetap bersama tim Anda. Saat Anda menghapus tim, Anda yang memilih apa yang terjadi pada semuanya. <a href="/terms/business-card/dpa/#13-return-and-deletion">Pengembalian dan penghapusan</a></p></article>
</div>

Server, database, dan file kami dihosting oleh DigitalOcean di pusat datanya di area New York, AS. Cara setiap transfer ke luar UE dilindungi dijelaskan di [kebijakan privasi](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu). Kami dengan senang hati mengisi kuesioner keamanan: [kirimkan kuesioner Anda](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## Menemukan masalah keamanan?

Mohon [kirim email kepada kami](mailto:info@nfc.cool?subject=Security) terlebih dahulu, berisi apa yang Anda temukan dan cara memunculkannya kembali. Kami menjawab dengan cepat, memperbaikinya, dan memberi tahu Anda setelah diperbaiki. Selama mencari, mohon jangan mengakses data orang lain atau mengganggu layanan.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">Siap membuat tim Anda?</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
