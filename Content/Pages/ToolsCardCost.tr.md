---
title: "Kartvizit maliyet hesaplayıcı: ekipler için kâğıt ve dijital"
slug: "tools/business-card-cost-calculator"
description: "Kâğıt kartvizitler ekibine her yıl neye mal oluyor, dijital kartlar bunun yerine ne tutardı? Ekibinin büyüklüğünü ve baskı fiyatlarını gir, yeniden baskılar dahil dürüst bir karşılaştırma gör."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Kartvizit maliyet hesaplayıcı

Kâğıt kartvizitler ekibine bir yılda, yeniden baskılar dahil, neye mal oluyor ve dijital kartlar bunun yerine ne tutardı? Kendi rakamlarını gir. Kâğıt daha ucuz çıksa bile sonucu dürüstçe gösteririm.

</section>

<section class="page-section tool-stage">

<div id="tool-card-cost" class="partner-calc tool-cost">
<div class="partner-calc-inputs">
<div class="partner-slider"><label for="cc-people"><span>Ekipteki kişi sayısı</span><output for="cc-people" data-out="people" aria-live="polite">10</output></label><input id="cc-people" type="range" min="2" max="200" step="1" data-k="people" value="10"/></div>
<div class="partner-slider"><label for="cc-boxes"><span>Kişi başına yıllık kutu</span><output for="cc-boxes" data-out="boxes" aria-live="polite">1</output></label><input id="cc-boxes" type="range" min="0" max="10" step="0.5" data-k="boxes" value="1"/></div>
<div class="partner-slider"><label for="cc-reprints"><span>Yılda çöpe giden kutu</span><output for="cc-reprints" data-out="reprints" aria-live="polite">2</output></label><input id="cc-reprints" type="range" min="0" max="50" step="1" data-k="reprints" value="2"/><p class="partner-fine">Unvan, numara ya da logo değişince eski kartlar çöpe gider.</p></div>
<div class="partner-slider"><label for="cc-box-price"><span>Kutu fiyatı, kargo dahil</span><output for="cc-box-price" data-out="boxPrice" aria-live="polite">$80</output></label>
<div class="choice-chips" role="group" aria-label="Kart kalitesi">
<button type="button" class="choice-chip" data-quality="basic" data-note="Tek yüzü basılı standart kâğıt." aria-pressed="false">Temel</button>
<button type="button" class="choice-chip" data-quality="mid" data-note="İki yüzü basılı, daha kalın mat kâğıt." aria-pressed="false">Orta</button>
<button type="button" class="choice-chip" data-quality="high" data-note="Ekstra kalın premium karton." aria-pressed="true">Yüksek kalite</button>
</div>
<input id="cc-box-price" type="range" min="5" max="200" step="5" data-k="boxPrice" value="80"/><p class="partner-fine" data-out="quality">Ekstra kalın premium karton.</p></div>
<div class="segmented" role="group" aria-label="Ekip nasıl öder">
<button type="button" data-interval="year" aria-pressed="true">Yıllık ödeme</button>
<button type="button" data-interval="month" aria-pressed="false">Aylık ödeme</button>
</div>
</div>
<div class="partner-calc-results">
<div class="partner-result" aria-live="polite" aria-atomic="true"><p>Kâğıt kartlar</p><p class="partner-big">yılda <span data-out="paper">$960</span></p><p class="partner-fine" data-out="paper-how">12 kutu, tanesi $80</p></div>
<div class="partner-result is-highlight" aria-live="polite" aria-atomic="true"><p>NFC.cool Business Card for Teams</p><p class="partner-big">yılda <span data-out="digital">$500</span></p><p class="partner-fine" data-out="digital-how">10 kişi, kişi başı yılda $50</p></div>
<div class="partner-result partner-breakdown" aria-live="polite" aria-atomic="true"><p>Üç yılda</p><dl><div><dt>Kâğıt kartlar</dt><dd data-out="paper3">$2.880</dd></div><div><dt>Dijital kartlar</dt><dd data-out="digital3">$1.500</dd></div><div class="is-total is-saving" data-out="total"><dt data-out="verdict">Dijitalle tasarruf</dt><dd data-out="saving3">$1.380</dd></div></dl><p class="partner-fine" data-out="breakeven">Bir kullanıcı hakkı, kişi başı yılda 0,6 kutu kâğıt kart kadar tutar.</p></div>
<p class="partner-fine">Ekip fiyatlarına, çoğu kurumsal alımda olduğu gibi KDV ya da satış vergisi dahil değil; bu yüzden onları kâğıt kartların vergisiz fiyatlarıyla karşılaştır. Bir kutu 200 ila 250 kart; kalite ön ayarları, çevrimiçi matbaaların tipik fiyatları.</p>
</div>
</div>

</section>

<section class="page-section">

## Fiyat etiketinin göstermedikleri

Parayı karşılaştırmak işin kolay kısmı. Bunlar, iki yönde de baskı faturasında görünmeyen kalemler.

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/></svg></span>
<h3>Eskiyen kartlar</h3>
<p>Basılı kart, bir şey değişene kadar doğrudur. <a href="/tr/business-card/">Dijital kart</a> bir kez düzenlenir; birilerinin daha önce aldığı her NFC kart, QR kod ve bağlantı yeni bilgileri gösterir.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span>
<h3>Kiminle tanıştığını bilmek</h3>
<p>Kâğıt, tokalaşmada biter. <a href="/tr/business-card/teams/">Ekip planıyla</a> tanıştığın kişiler kendi bilgilerini sana geri gönderebilir; müşteri adayları tek ortak gelen kutusuna, HubSpot'a ya da webhook'la her yere düşer.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 10h8M6 14h5"/></svg></span>
<h3>Kâğıdın hâlâ önde olduğu yer</h3>
<p>Ekibin az kart dağıtıyorsa ve iş ya da numara nadiren değişiyorsa kâğıt daha ucuz seçenek olabilir; hesaplayıcı da bunu söyler. Bazı insanlar da elinde kart tutmayı sever. Yine de kalabalık bir fuarda <a href="/tr/blog/replace-paper-business-cards-conference/">bir kutu kart çabucak biter</a>.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Dijital kartları ekibinle dene

NFC.cool Business Card for Teams iki kişiden başlar ve 14 gün ücretsiz denenir. Herkes için kilitli tek marka, ortak müşteri adayı kutusu ve ekibindekiler değiştikçe değişen kartlar.

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Kartvizit maliyeti hakkında sık sorulanlar</h2>

<details class="faq-item">
<summary>Kâğıt kartvizit ne kadar tutar?</summary>
<p>Matbaaya, kâğıda ve yüzey işlemine bağlı. 250 standart kartlık bir kutu ucuzdur; kalın karton, özel yüzey işlemleri, tasarım ve kargo ise hızla toplanır. Ekibinin gerçekte ödediğini her şey dahil gir, gerisini hesaplayıcı yapar.</p>
</details>

<details class="faq-item">
<summary>Ekip için dijital kartvizit ne kadar tutar?</summary>
<p>NFC.cool Business Card for Teams, KDV ya da satış vergisi hariç, kişi başı yılda {{PRICE:seat:year}} ya da ayda {{PRICE:seat:month}} tutar ve iki kişiden başlar. Tek kişi <a href="/tr/business-card/">uygulamadaki ücretsiz kartla</a> başlayabilir.</p>
</details>

<details class="faq-item">
<summary>Dijital kartvizit kâğıttan ucuz mu?</summary>
<p>Her zaman değil. Ekibin çok kart dağıtıyorsa ya da bilgileri sık değişiyorsa dijital daha ucuza gelir, çünkü kâğıtta her değişiklik yeni bir kutu demek. Öyle değilse kâğıt daha az tutabilir; dijital için ödediğin fazlası da müşteri adayları, istatistikler ve hiç eskimeyen kartlar getirir.</p>
</details>

<details class="faq-item">
<summary>Dijital kartların yanında basılı karta hâlâ ihtiyacımız var mı?</summary>
<p>Hayır. Herkes <a href="/tr/blog/share-digital-business-card-without-app-download/">kartını</a> QR kodla, bağlantıyla, Apple Wallet ya da Google Wallet ile paylaşabilir; alan kişinin uygulamaya ihtiyacı yok. NFC kart ya da tag isteğe bağlıdır ve <a href="/tr/affiliate-links/">her NFC tag</a> uygulamayla çalışır. E-posta için <a href="/tr/tools/email-signature-generator/">imza oluşturucu</a> kart bağlantısını her iletinin altına koyar.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"cost.paperHow": "{n} kutu, tanesi {p}",
"cost.paperHow1": "1 kutu, {p}",
"cost.digitalYear": "{n} kişi, kişi başı yılda {p}",
"cost.digitalMonth": "{n} kişi, kişi başı ayda {p}",
"cost.digitalSaves": "Dijitalle tasarruf",
"cost.paperSaves": "Kâğıtla tasarruf",
"cost.same": "Fark",
"cost.ownPrice": "Kendi fiyatın.",
"cost.breakeven": "Bir kullanıcı hakkı, kişi başı yılda {n} kutu kâğıt kart kadar tutar."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
