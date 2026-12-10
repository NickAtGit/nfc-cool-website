---
id: "nfc-app-blocker-2026-12"
title: "Aplikasi media sosial saya kini hanya bisa dibuka dengan tag NFC di garasi"
date: "2026-12-06"
tags: ["iphone", "nfc-tags", "announcements"]
summary: "Pemblokir App NFC di NFC.cool Tools mengunci aplikasi pilihan Anda di balik layar blokir Durasi Layar dari Apple, dan hanya memindai tag NFC Anda yang bisa membukanya. Tag saya ada di garasi. Begini cara kerjanya dan cara menyiapkannya di iPhone Anda."
image: "/assets/images/Blog/nfc-app-blocker-iphone.webp"
imageAlt: "iPhone yang menampilkan layar blokir untuk aplikasi media sosial yang terkunci, di samping tag NFC di rak garasi"
author: "Nicolo Stanciu"
metaTitle: "Pemblokir App NFC di iPhone: kunci aplikasi dengan tag NFC apa pun"
metaDescription: "Kunci media sosial dan aplikasi lain yang menyita perhatian di iPhone sampai Anda memindai tag NFC. Tag apa pun bisa, siap dalam semenit, dan NFC.cool tidak pernah melihat aplikasi Anda."
ogTitle: "Satu-satunya kunci media sosial saya ada di garasi"
ogDescription: "Pemblokir App NFC mengunci aplikasi yang menyita perhatian sampai Anda memindai tag NFC. Taruh tagnya di tempat yang harus Anda datangi dengan berjalan kaki."
---
Saat ini aplikasi media sosial saya sedang terkunci. Kalau saya membuka salah satunya, iPhone saya tidak menampilkan feed, melainkan layar blokir, dan satu-satunya yang bisa menyingkirkan layar itu adalah tag NFC di garasi di lantai bawah.

Jadi setiap kali jempol saya tanpa sadar mengarah ke salah satu ikon itu, saya harus memilih: turun ke garasi dan memindai tagnya, atau menaruh ponsel. Hampir selalu, saya memilih menaruh ponsel. Memang itulah intinya.

Saya terus melihat aplikasi pemblokir yang memakai NFC untuk tujuan ini, dan idenya tidak bisa lepas dari kepala saya. Mengubah tag seharga beberapa sen menjadi sesuatu yang berguna di dunia nyata adalah bagian yang paling saya nikmati dari membangun NFC.cool, jadi saya membuat versi saya sendiri. Namanya **Pemblokir App NFC**, dan fitur ini ada di versi terbaru [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-id&mt=8) untuk iPhone.

---

## Kenapa tag lebih ampuh daripada pengatur waktu

iPhone Anda sebenarnya sudah punya batasan Durasi Layar. Saya pernah memasangnya, dan mungkin Anda juga. Masalahnya, batasan itu datang bersama cara untuk mengabaikannya, langsung di layar yang sama. Kalau melewati batasan cukup dengan satu ketukan, batasan itu justru kalah tepat di saat Anda paling membutuhkannya.

Tag mengubah harga yang harus dibayar untuk membuka kunci. Bukan lagi satu ketukan, melainkan berjalan kaki. Dan biasanya, di tengah perjalanan itu Anda sadar bahwa sebenarnya Anda tidak terlalu ingin scrolling.

Triknya sama dengan menyimpan camilan di lemari paling atas. Anda tetap bisa mengambilnya, tapi harus benar-benar menginginkannya.

Beberapa aplikasi pemblokir meminta Anda membeli perangkat NFC buatan mereka sendiri. Pemblokir App NFC tidak butuh perangkat khusus: tag NFC apa pun bisa dipakai, entah [stiker, gantungan kunci, atau kartu](/id/blog/ultimate-nfc-tag-guide/#bentuk-fisik-dan-jangkauan-baca). Aplikasi mengenali tag dari [ID chip-nya](/id/blog/ultimate-nfc-tag-guide/#uid), jadi tidak ada yang perlu ditulis ke tag. Kalau Anda belum punya tag, [panduan pemula saya tentang tag NFC](/id/blog/nfc-tags-beginners-guide/) menjelaskan tag mana yang sebaiknya dibeli.

---

## Siap dalam semenit

Buka [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-id&mt=8), masuk ke tab NFC, dan Anda akan menemukan **Pemblokir App NFC** di bagian Aplikasi NFC, tepat di samping [Alarm NFC](/id/blog/nfc-alarm-clock/).

1. **Izinkan akses Durasi Layar.** Pemblokir App NFC dibangun di atas [API Durasi Layar dari Apple](https://developer.apple.com/documentation/familycontrols), jadi iOS akan meminta izin sekali, dan Anda tinggal mengonfirmasinya.
2. **Buat profil.** Beri nama (punya saya "Media sosial"), lalu pilih apa yang dikuncinya lewat pemilih bawaan Apple: aplikasi satu per satu, seluruh kategori, atau situs web.
3. **Pasangkan tag.** Dekatkan iPhone Anda ke tag dan beri tag itu nama. Tag saya bernama Garasi. Satu profil bisa memiliki hingga empat tag, dan salah satu saja sudah cukup untuk membukanya, kecuali Anda menyalakan "Perlu setiap tag untuk membuka".
4. **Kunci.** Pindai tagnya, dan aplikasi-aplikasinya langsung terkunci.

Ada satu tambahan opsional: aplikasi bisa menulis tautan buka ke tag. iPhone XS dan yang lebih baru [membaca tag di latar belakang](/id/blog/nfc-on-iphones-insider-look/), jadi kalau tautan itu sudah ada di tag, cukup dekatkan ponsel ke tag dan layar buka langsung muncul, tanpa perlu membuka aplikasi lebih dulu.

<figure class="phone-figure" data-layout="stage">
<figcaption>Satu profil, satu tag</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/1-home-440w.webp" alt="NFC App Blocker di NFC.cool Tools dengan profil Social media, tag Garage, Off, baris Add profile, dan This week yang belum mencatat godaan yang ditahan"><p><strong>Buat profil.</strong> Satu profil untuk setiap kelompok aplikasi yang ingin Anda kunci.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/2-profile-440w.webp" alt="Pemilih Durasi Layar dari Apple untuk profil Social media, dengan 4 aplikasi dipilih di kategori Social"><p><strong>Pilih aplikasinya.</strong> Pemilih dari Apple yang menampilkannya, dan NFC.cool tidak pernah tahu mana yang Anda pilih.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/3-tag-440w.webp" alt="Tag kunci profil baru dengan tag Garage yang dipasangkan lewat ID chip-nya, opsi Locks itself, dan Strict mode yang dinyalakan"><p><strong>Pasangkan tagnya.</strong> Tag NFC apa pun, dikenali dari ID chip-nya.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/4-locked-440w.webp" alt="Social media terkunci: pindai tag Garage Anda untuk membukanya, di atas aplikasi yang dikuncinya, Threads, Instagram, Facebook, dan TikTok, serta tombol Scan tag"><p><strong>Terkunci.</strong> Mulai sekarang, hanya tag Garasi yang bisa membuka aplikasinya lagi.</p></li>
</ol>
</figure>

---

## Yang terjadi saat Anda membuka aplikasi yang terkunci

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/5-block-screen-440w.webp" alt="Layar blokir di atas Instagram: Instagram terkunci, bagian dari Social media, tag Garage Anda membukanya, dengan Scan tag dan More options serta pengatur waktu kunci di Dynamic Island"><p><strong>Layar blokir.</strong> Nama profil dan tagnya tertera di sana, jadi Anda tahu harus berjalan ke mana.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/6-more-options-440w.webp" alt="Menu More options di layar blokir: 5 minute break, Emergency unlock, Not now, dan Cancel"><p><strong>Opsi lainnya.</strong> Jeda atau buka darurat, untuk profil yang tidak ketat.</p></li>
</ol>
</figure>

Di sinilah fitur ini benar-benar diuji. Ketuk aplikasi yang terkunci, dan iOS menampilkan layar blokir sebagai gantinya: nama aplikasinya, profil tempat aplikasi itu berada, dan tag yang bisa membukanya. Ada tiga tombol di sana.

- **Pindai tag** membawa Anda ke NFC.cool, siap untuk memindai. Setelah itu tinggal berjalan ke tagnya.
- **Jangan sekarang** menutup aplikasinya.
- **Opsi lainnya** menawarkan jeda singkat atau buka darurat, kecuali profilnya ketat. Soal itu saya bahas di bawah.

Setiap kali Anda membuka aplikasi yang terkunci lalu membiarkannya tetap terkunci, aplikasi mencatatnya sebagai **godaan yang ditahan**. Ternyata saya lebih menyukai angka ini daripada yang saya kira. Inilah satu-satunya angka di ponsel saya yang naik justru ketika saya *lebih jarang* memakai ponsel.

---

## Terkunci tanpa perlu memindai

Memindai tag adalah cara paling jelas untuk mengunci profil, tapi Anda tidak akan selalu ingat melakukannya. Karena itu, profil juga bisa terkunci sendiri:

- **Sesuai jadwal.** Pilih hari dan rentang waktunya, misalnya hari kerja dari 09.00 sampai 17.00. Kuncinya berakhir bersamaan dengan rentang waktu itu.
- **Dengan Fokus.** Di Pengaturan iOS, tambahkan NFC.cool sebagai filter Fokus dan pilih profilnya. Profil itu tetap terkunci selama Fokus tersebut menyala.
- **Semalaman, sampai Alarm NFC dihentikan.** Profil terkunci pada jam yang Anda tentukan di malam hari, dan baru terbuka saat Anda memindai tag terakhir Alarm NFC Anda di pagi hari. Bangun dari kasur menjadi kuncinya.
- **Dari bagian lain iPhone Anda.** Pusat Kontrol, tombol Tindakan, widget, Siri, atau app Pintasan semuanya bisa mengunci profil, dan Siri bisa memberi tahu apakah profil sedang terkunci dan sudah berapa lama.

Ada satu aturan yang mengikat semuanya: mengakhiri kunci lebih awal selalu membutuhkan tag. Jadwal berakhir saat rentang waktunya habis dan kunci dari Fokus berakhir saat Fokus dimatikan, tapi kalau Anda ingin keluar sebelum itu, Anda harus berjalan ke tag. Selama profil terkunci, Aktivitas Langsung di Layar Terkunci menunjukkan sudah berapa lama profil itu terkunci.

---

## Mode ketat dan jalan keluarnya

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/7-emergency-440w.webp" alt="Emergency unlock dengan kalimat I am unlocking Social media without my tag yang baru setengah diketik, di atas tombol Unlock Social media"><p><strong>Buka darurat.</strong> Ketik kalimatnya untuk masuk tanpa tag, sekali sehari.</p></li>
</ol>
</figure>

Profil baru selalu dimulai dalam **mode ketat**, karena justru versi inilah yang benar-benar berhasil. Selama profil ketat terkunci, tidak ada jeda, tidak ada buka darurat, dan tidak ada aplikasi yang bisa dihapus dari ponsel, termasuk NFC.cool sendiri. Tag adalah satu-satunya kunci.

Kalau Anda ingin profil yang lebih longgar, matikan mode ketat, dan Anda mendapat dua jalan keluar:

- **Jeda** selama 5, 10, atau 15 menit, dengan jumlah tertentu per hari. Anda memulainya dari layar blokir, dan kuncinya kembali dengan sendirinya begitu jeda berakhir.
- **Buka darurat** untuk saat tagnya hilang atau ada sesuatu yang benar-benar tidak bisa menunggu. Anda mengetik kalimat seperti "Saya membuka Media sosial tanpa tag saya." huruf demi huruf, dan buka darurat berikutnya baru tersedia 24 jam kemudian.

Pemikirannya sama dengan penghentian darurat di Alarm NFC: jalan keluarnya harus kurang lebih sama repotnya dengan berjalan ke tag.

Meski begitu, kunci yang sama sekali tidak punya jalan keluar adalah ide yang buruk, jadi aplikasi mengatakannya dengan terus terang, dan saya juga: Pengaturan iOS selalu bisa mematikan akses Durasi Layar untuk NFC.cool, dan itu mengakhiri semua kunci. Itu aturan dari Apple, dan menurut saya aturan itu tepat. Mode ketat membuat kunci cukup kuat untuk menang melawan rasa malas sesaat, bukan lebih kuat daripada ponsel Anda sendiri.

---

## Yang tidak pernah dilihat NFC.cool

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/8-week-440w.webp" alt="This week di NFC App Blocker: Anda menahan godaan 2 kali, grafik godaan yang ditahan dan buka kunci, serta angka Durasi Layar untuk aplikasi yang dikunci"><p><strong>Minggu ini.</strong> Godaan yang ditahan, di samping angka Durasi Layar yang hanya disimpan iOS untuk dirinya sendiri.</p></li>
</ol>
</figure>

Aplikasi yang tahu aplikasi mana yang sulit Anda tinggalkan sebenarnya tahu banyak tentang Anda. Karena itu, saya membangun fitur ini supaya tahu sesedikit mungkin. Anda memilih aplikasinya di pemilih milik Apple, dan iOS-lah yang menampilkan nama-namanya. NFC.cool tidak pernah tahu aplikasi mana yang Anda pilih.

Laporan mingguannya bekerja dengan cara yang sama. Di bagian **Minggu ini** Anda bisa melihat berapa lama waktu yang habis di aplikasi yang dikunci dan seberapa sering Anda membukanya, tapi angka-angka itu ditampilkan iOS secara pribadi di dalam aplikasi, dan tidak pernah sampai ke NFC.cool. Di sampingnya ada hitungan milik Pemblokir App NFC sendiri: penguncian, pembukaan dengan tag, jeda, buka darurat, dan godaan yang ditahan.

---

## Di mana sebaiknya menaruh tag

Kekuatan kuncinya sebenarnya hanyalah jarak ke tag Anda. Kalau tagnya ada di meja tepat di sebelah Anda, itu cuma polisi tidur. Kalau tagnya ada di garasi, Anda harus benar-benar memutuskan. Pilih tempat yang agak merepotkan untuk dijangkau, tapi jangan sampai terlalu merepotkan sehingga akhirnya Anda mencopot tagnya dan mengantonginya ke mana-mana.

Pemblokir App NFC tersedia di [NFC.cool Tools di App Store](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-id&mt=8). Tag saya ada di garasi. Di mana Anda akan menaruh tag Anda?
