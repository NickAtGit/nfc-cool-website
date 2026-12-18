---
title: "Free QR Code Generator: No Sign-Up, Never Expires"
slug: "tools/qr-code-generator"
description: "Make a free QR code for any link or text, in your colours, and download it as SVG or PNG. No sign-up, no tracking, and the code never expires because it points straight at your link."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# QR Code Generator

Paste a link or type some text and get a QR code you can print or share right away. It's free, it needs no account, and the code works forever: it holds your link itself, not a redirect through someone else's server.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">Link or text</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">Error correction</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">Low: the smallest code, for screens</option>
<option value="M" selected>Medium: right for most print</option>
<option value="Q">High: for rough surfaces and outdoors</option>
<option value="H">Highest: survives scratches and dirt</option>
</select>
<p class="tool-fieldset-title">Code colour</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="Code colour"/></div>
<p class="tool-fieldset-title">Background colour</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="Background colour"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Type a link or some text.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Download SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Download PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Make a Code That Scans Every Time

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>Keep the link short</h3>
<p>Every character adds dots. A short link gives a code with big modules that a phone reads from further away and in poor light.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>Dark on light</h3>
<p>Any colour works if the code is clearly darker than its background. A light code on a dark background confuses many scanners, so the tool warns you.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Print it big enough</h3>
<p>About 2 cm (0.8 in) is the smallest for a code read from a hand's length; allow 1 cm more for every 10 cm of reading distance. The SVG stays sharp at any size.</p>
</article>

</div>

</section>

<section class="page-section">

## Why This Code Never Expires

Many QR code sites make a "dynamic" code: the code holds their short link, which forwards to yours. That lets them count scans, and it also lets them switch your code off when a trial ends or a subscription lapses. Printed menus, flyers and packaging have stopped working that way.

The code made here is static. It holds your link or text itself, so it works without this website, without an account and without me. The flip side: to change where it points, you make a new code. If you want to change the destination of a printed code later, point it at a page you control and change that page.

Want the code in your brand colours with your logo in the middle? The free NFC.cool app's [QR Code Studio](/features/qr-scanner/) does that, and the app scans every kind of QR code and [barcode](/tools/barcode-generator/) too. For Wi-Fi and contact details there are dedicated tools: the [Wi-Fi QR code generator](/tools/wifi-qr-code-generator/) and the [business card QR code generator](/tools/business-card-qr-code-generator/). Or skip the camera entirely: an [NFC tag](/blog/nfc-tags-beginners-guide/) opens the same link with a tap.

</section>

<section class="page-hero nfc-reader-cta">

## Scan and Design QR Codes

Scan any QR code or barcode, and design codes with your logo and colours, in the free NFC.cool app.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-en&mt=8" class="landing-store-button is-apple" aria-label="Download on the App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Download NFC.cool on the App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-en" class="landing-store-button is-google" aria-label="Get it on Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Get NFC.cool on Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">QR Code Generator FAQ</h2>

<details class="faq-item">
<summary>Is this QR code generator really free?</summary>
<p>Yes. There is no account, no watermark, no limit on how many codes you make and no paid tier. The codes are yours to use anywhere, including on products you sell.</p>
</details>

<details class="faq-item">
<summary>Do the QR codes expire?</summary>
<p>No. The code holds your link or text directly, with no redirect in between, so it keeps working as long as the link it points to does.</p>
</details>

<details class="faq-item">
<summary>Can I change the link after printing the code?</summary>
<p>Not in the code itself: a static code holds the link it was made with. If you expect the destination to change, make the code for a page on your own website and update that page whenever you need to.</p>
</details>

<details class="faq-item">
<summary>Which error correction level should I pick?</summary>
<p>Medium suits most print. Pick High or Highest for codes on rough surfaces, outdoors or with a logo printed over the middle; the code gets denser in exchange. Low gives the smallest code and is fine on a screen.</p>
</details>

<details class="faq-item">
<summary>SVG or PNG?</summary>
<p>SVG for print and design tools, because it stays sharp at any size. PNG for documents, slides, messages and anywhere that wants a picture; it is 1200 pixels wide.</p>
</details>

<details class="faq-item">
<summary>Do you see what I put in the code?</summary>
<p>No. The code is made in your browser, and nothing you type is uploaded, stored or counted.</p>
</details>

</div>

</section>

<script type="module" src="/tools/tools.mjs"></script>
