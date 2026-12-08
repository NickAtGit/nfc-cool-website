---
title: "NFC.cool Business Card'da güvenlik: verilerini nasıl koruyoruz"
slug: "business-card/security"
description: "NFC.cool Business Card kartlarını, kişilerini ve ekibinin müşteri adaylarını nasıl korur: şifreleme, erişim, neyi ne kadar süre sakladığımız ve bir sorunu nasıl bildirebileceğin."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# NFC.cool Business Card'da güvenlik

Kartın, topladığın kişiler ve ekibinin müşteri adayları sana aittir. Onları aktarılırken, saklandıkları yerde ve ekibinin içinde koruyor, yalnızca ihtiyacımız olanı ve yalnızca gerektiği sürece tutuyor, hiçbirini satmıyoruz. Bu sayfa bunu nasıl yaptığımızı anlatıyor ve her maddeyi, bu sözü verdiğimiz belgeye bağlıyor.

<p class="landing-hero-trust">Son gözden geçirme: 8 Aralık 2026</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="Telefonda profil ayarları ekranı, yanında açılıp yeniden kilitlenen asma kilit" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## Aktarım sırasında

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>Her bağlantıda HTTPS</h3><p>Uygulamalar, kart sayfaları ve web paneli sunucularımızla yalnızca HTTPS üzerinden konuşur; tarayıcılara da başka bir yol kullanmamaları bildirilir. <a href="/privacy/business-card/#security">Gizlilik politikası</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>Şifreli veritabanı bağlantısı</h3><p>Sunucumuz veritabanına da yalnızca şifreli bir bağlantıyla ulaşır.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>İmzalı webhook'lar</h3><p>Bir ekibe gönderdiğimiz her webhook bir imza ve zaman damgası taşır. Böylece alan sistem, isteğin bizden geldiğini ve yeniden gönderilmiş eski bir istek olmadığını doğrulayabilir. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Veri işleme sözleşmesi, Ek 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>Kendi alan adın için sertifika</h3><p>Bir ekip kartlarını kendi alan adında çalıştırdığında sertifikayı biz alır ve yenileriz, böylece o bağlantılar da şifreli olur.</p></article>
</div>

</section>

<section class="page-section">

## Saklandığı yerde

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>Depolanırken şifreli</h3><p>Veritabanımız DigitalOcean'ın yönetilen veritabanı hizmetinde çalışır; bu hizmet depoladığı verileri şifreler.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>Parolalar ve PIN'ler</h3><p>Parolalar asla düz metin olarak değil, tuzlanmış hash olarak saklanır. Özel kartın PIN'i şifrelenerek saklanır. <a href="/privacy/business-card/#security">Gizlilik politikası</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>Token'lar</h3><p>Ekip API'si ve yapay zekâ asistanları için verilen her erişim token'ının yalnızca hash'ini tutarız. HubSpot ve Salesforce token'ları şifrelenerek saklanır.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>Özel dosyalar özel kalır</h3><p>Bir kişinin iletişim bilgileriyle bıraktığı selfie ve veri dışa aktarımların herkese kapalı saklanır. Yalnızca imzalı bir bağlantıyla açılırlar; bu bağlantı selfie için bir saat, dışa aktarım için 60 saniye sonra geçersiz olur.</p></article>
</div>

</section>

<section class="page-section">

## Kimler erişebilir

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>Ekipteki roller</h3><p>Sahip, yönetici, müdür, faturalama ya da üye. Üyeler yalnızca kendi kartlarını ve kişilerini görür. Faturalama rolü hiçbir kişiyi görmez. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Veri işleme sözleşmesi, Ek 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>Her yerden çıkış</h3><p>Uygulamalar 15 dakika geçerli erişim token'larıyla oturum açar. "Her yerden çıkış yap", parola değişikliği ya da parola sıfırlama diğer tüm oturumları anında kapatır.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>Yapay zekâ asistanları için token'lar</h3><p>Bir token tek ekibe erişir, değişikliğe izin vermediğin sürece yalnızca okur, başka bir süre seçmedikçe 90 gün sonra sona erer ve sahibi ekipten ayrıldığında geçersiz olur. Yöneticiler yaptığı her çağrıyı görür.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>Tahmin denemelerine karşı sınırlar</h3><p>Oturum açma, PIN girişi ve iletişim formlarında deneme sayısı sınırlıdır. Sayaçlar en fazla bir gün tutulur.</p></article>
</div>

</section>

<section class="page-section">

## Nasıl çalışıyoruz

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>Düzenli iç güvenlik incelemeleri</h3><p>Hizmeti güvenlik sorunlarına karşı düzenli olarak inceliyor ve bulduklarımızı düzeltiyoruz. Her sürümden önce tüm testler çalışır; biri başarısız olursa hiçbir şey yayına çıkmaz.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>Sunucuda en az yetki</h3><p>Hizmet yönetici yetkisi olmadan çalışır, bizim yönetici erişimimiz de iki adımlı doğrulama ister. Senin için bir web sitesini okuduğunda, örneğin sitenden kart oluşturmak için, yalnızca herkese açık adreslere ulaşır, asla iç ağımıza değil.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>Daha az bilgi tutan kayıtlar</h3><p>İstek kayıtlarımızdan PIN'ler ve oturum açma token'ları çıkarılır; kayıtlar sunucumuzda kalır ve 14 gün sonra silinir. Hata raporları Sentry'ye IP adresleri, iletişim bilgileri, e-posta adresleri, PIN'ler ya da token'lar olmadan ulaşır. <a href="/privacy/business-card/#technical-data-errors-and-security">Gizlilik politikası</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>Süresi dolan yedekler</h3><p>Silinen veriler, yedeklerin üzerine yazılana kadar en fazla 7 gün veritabanı yedeklerimizde kalır. <a href="/privacy/business-card/#how-long-we-keep-data">Verileri ne kadar süre saklıyoruz</a></p></article>
</div>

</section>

<section class="page-section">

## Verilerin, kararın

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>Her şeyi dışa aktar</h3><p>Tüm verilerini istediğin an web panelinden ya da uygulamadan ZIP dosyası olarak indir. <a href="/privacy/business-card/#download-your-data">Verilerini indir</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>Hesabını sil</h3><p>Uygulamadan, web panelinden ya da e-postayla. Hesabın, kartların ve kartlardaki kişiler silinir. <a href="/privacy/business-card/#delete-your-account">Hesabını sil</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>Asla satılmaz</h3><p>Verilerini ya da topladığın kişileri satmayız, müşteri adaylarını kendi amaçlarımız için de kullanmayız. <a href="/privacy/business-card/">Gizlilik politikası</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>GDPR kapsamındaki hakların</h3><p>Erişim, düzeltme, silme, kısıtlama, taşınabilirlik ve itiraz. Bir ay içinde yanıt veririz. <a href="/privacy/business-card/#your-rights">Hakların</a></p></article>
</div>

</section>

<section class="page-section">

## Ekipler için

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>Her ekip için veri işleme sözleşmesi</h3><p>GDPR'ın 28. maddesi kapsamındaki sözleşmemiz koşullarımızın bir parçasıdır ve her ekip için geçerlidir; imzalaman gereken bir şey yoktur. <a href="/terms/business-card/dpa/">Veri işleme sözleşmesi</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>Her alt işleyen adıyla</h3><p>Ekibinin verilerini işleyen hizmetler, bulundukları yer ve her biri için alınan güvenceyle birlikte listelenir. Birini eklemeden ya da değiştirmeden 30 gün önce ekip sahiplerine haber veririz. <a href="/terms/business-card/dpa/#annex-3-subprocessors">Alt işleyenler</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>48 saat içinde haber</h3><p>Bir ihlal ekibinin verilerini etkilerse ekip sahiplerine gereksiz gecikme olmadan, mümkünse 48 saat içinde e-posta göndeririz. <a href="/terms/business-card/dpa/#11-personal-data-breaches">Kişisel veri ihlalleri</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>Müşteri adayları ekipte kalır</h3><p>Biri ayrıldığında kartlar ve kişiler ekibinde kalır. Ekibi sildiğinde onlara ne olacağını sen seçersin. <a href="/terms/business-card/dpa/#13-return-and-deletion">İade ve silme</a></p></article>
</div>

Sunucumuz, veritabanımız ve dosyalarımız DigitalOcean tarafından, ABD'de New York bölgesindeki veri merkezlerinde barındırılır. AB dışına yapılan her aktarımın nasıl korunduğunu [gizlilik politikası](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu) anlatıyor. Güvenlik anketlerini memnuniyetle yanıtlarız: [seninkini gönder](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## Bir güvenlik sorunu mu buldun?

Lütfen önce bize [e-posta gönder](mailto:info@nfc.cool?subject=Security); ne bulduğunu ve nasıl yeniden oluşturulabileceğini yaz. Hızla yanıt verir, sorunu düzeltir ve düzeldiğinde sana haber veririz. Ararken lütfen başkalarının verilerine erişme ve hizmeti aksatma.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">Ekibini kurmaya hazır mısın?</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
