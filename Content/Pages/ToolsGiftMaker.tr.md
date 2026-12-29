---
title: "NFC hediye oluşturucu: NFC tag'inde 3D hediye"
slug: "tools/nfc-gift-maker"
description: "Bir mesaj yaz, 18 paket arasından seç ve 3D hediye olarak açılan ücretsiz bir bağlantı al. NFC tag'e yaz; tag'e telefonunu yaklaştıran kişi hediyeni açsın. Kayıt gerekmez."
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# NFC hediye oluşturucu

Bir mesaj yaz, bir paket seç ve 3D hediye olarak açılan bir bağlantı al. NFC tag'e yazdığında, telefonunu tag'e yaklaştıran kişi kurdeleyi çeker ve hediyeni açar. Ücretsiz ve gizlidir.

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">Paket</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Her durum için</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Doğum günü</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Düğün</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Yeni bebek</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Mezuniyet</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Teşekkürler</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Noel</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Hanuka</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Çin Yeni Yılı</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Sevgililer Günü</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ramazan</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ramazan Bayramı</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Paskalya</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Anneler Günü</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Kurban Bayramı</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Babalar Günü</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Mevlid</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Diwali</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">Kime (isteğe bağlı)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">Kimden (isteğe bağlı)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">Mesajın</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="Doğum günün kutlu olsun! Akşam yemeği benden."></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">Bağlantı (isteğe bağlı)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">Bir hediye çeki, şarkı, video ya da fotoğraf albümü. Mesajının altındaki düğmeyle açılır.</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">Bağlantını almak için bir mesaj yaz.</p>
<div data-gift-ready hidden>
<div class="tool-label">Hediye bağlantın</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="Hediye bağlantısını kopyala">Kopyala</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>Önizleme</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## Şimdi tag'e yaz

Ücretsiz NFC.cool uygulamasını indir, bağlantını yapıştır ve NFC tag'e yaz. Bir dakikadan kısa sürer.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-tr&mt=8" class="landing-store-button is-apple" aria-label="App Store'dan indir" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool'u App Store'dan indir" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-tr" class="landing-store-button is-google" aria-label="Google Play'den edin" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool'u Google Play'den edin" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>Bilgisayarda mısın? Aynı hediyeyle telefonunda devam etmek için bu kodu telefonunla tara.</p>
</div>
-->

</section>

<section class="page-section">

## Hediyeni NFC tag'e nasıl yazarsın

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>NFC.cool uygulamasını edin</h3>
<p>Tag'i yazacağın telefona indir. iPhone ve Android'de ücretsizdir.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>Bağlantıyı web bağlantısı olarak yapıştır</h3>
<p>Uygulamada <strong>NFC Yaz</strong> seçeneğine dokun, <strong>Web Bağlantısı</strong> seç ve hediye bağlantını yapıştır.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>Telefonunu tag'e yaklaştır</h3>
<p>Yazmayı başlat ve telefonu tag'e değdir: iPhone'da üst kenarı, çoğu Android telefonda arka yüzün ortasını. Sonra bir kez daha yaklaştır ve hediyeyi kendin aç.</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NFC hediyeleri hakkında sık sorulanlar</h2>

<details class="faq-item">
<summary>Hediyeyi alan kişinin uygulamaya ihtiyacı var mı?</summary>
<p>Hayır. Telefonunu tag'e yaklaştırır ve hediye tarayıcısında açılır. XS ve XR'den itibaren iPhone'lar tag'leri kendiliğinden okur; NFC'si açık Android telefonlar da öyle.</p>
</details>

<details class="faq-item">
<summary>Hangi NFC tag'i almalıyım?</summary>
<p>Boş bir NTAG213, NTAG215 ya da NTAG216 çıkartması veya kartı yeterli. Kısa bir mesaj küçük NTAG213'e sığar. Uzun bir mesaj ya da bağlantı için NTAG215 veya NTAG216 al. Araç, hediyenin hangilerine sığdığını gösterir.</p>
</details>

<details class="faq-item">
<summary>Hediyemi kimler okuyabilir?</summary>
<p>Telefonunu tag'e yaklaştıran ya da bağlantıya sahip olan herkes. Hediyenin tamamı bağlantının içindedir, bir sunucuda değil; burada yazdığın hiçbir şey bana gönderilmez. Parola gibi gizli bilgiler yazma.</p>
</details>

<details class="faq-item">
<summary>Hediyenin süresi doluyor mu?</summary>
<p>Hayır. Hediye tag'de saklanır ve istediğin kadar açılabilir. Değiştirmek için yeni bir bağlantı oluştur ve kilitli değilse aynı tag'e yaz.</p>
</details>

<details class="faq-item">
<summary>Tag olmadan hediye gönderebilir miyim?</summary>
<p>Evet. Bağlantıyı mesajla gönder; aynı 3D hediye açılır.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "Bağlantını almak için bir mesaj yaz.", "gift.fits": "Sığdığı tag'ler: {tags}.", "gift.tooLong": "Tag için çok uzun. Mesajı ya da bağlantıyı kısalt.", "gift.insecure": "Hediyeler yalnızca güvenli bağlantıları açar. https ile başlayan bir adres kullan.", "gift.invalid": "Bu bağlantı doğru görünmüyor. Adresi kontrol et.", "gift.copyFailed": "Tarayıcın kopyalamayı engelledi. Bağlantıyı seçip elle kopyala.", "gift.qr": "Bu hediyeyi telefonunda açan QR kod"}</script>
<script type="module" src="/tools/tools.mjs"></script>
