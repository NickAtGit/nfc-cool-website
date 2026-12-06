---
title: "Free Wi-Fi QR Code Generator: Share Your Wi-Fi Without the Password"
slug: "tools/wifi-qr-code-generator"
description: "Make a free QR code that joins your Wi-Fi network in one scan, on iPhone and Android. No typing the password. Download it as SVG or PNG to print for your home, café or office."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Wi-Fi QR Code Generator

Type your network name and password and get a QR code your guests scan with the camera to join, no typing, no spelling out the password. It's free, and the password never leaves your browser.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">Network name (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">Password</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="Password" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">Security</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA, WPA2 or WPA3 (most networks)</option>
<option value="wep">WEP (old routers)</option>
<option value="open">None (open network)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> The network is hidden</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Type the name of your Wi-Fi network.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Download SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Download PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## How Your Guests Join

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>Point the camera</h3>
<p>On iPhone and on Android, the built-in camera app recognizes a Wi-Fi code. No extra app is needed.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>Tap Join</h3>
<p>The phone shows the network name and a Join button. One tap and they are online, without ever seeing or typing the password.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>Print it where people ask</h3>
<p>By the router, on the fridge, on a café table or in a meeting room. Use the SVG for print: it stays sharp at any size.</p>
</article>

</div>

</section>

<section class="page-section">

## Even Faster: a Wi-Fi NFC Tag

A QR code needs the camera. An NFC tag needs only a tap: Android phones offer to join the network as soon as they touch it. Put a sticker next to the QR code and every guest can pick the way that works on their phone. A typical home network takes about 100 bytes, so the small NTAG213 is enough; the [tag size calculator](/tools/nfc-tag-size-calculator/) tells you for yours.

The free NFC.cool app [writes Wi-Fi networks to NFC tags](/features/nfc-reader-writer/) on iPhone and Android, and its [QR Code Studio](/features/qr-scanner/) turns this code into one in your colours, with your logo in the middle. On Android you can also write a Wi-Fi tag right in Chrome with my [online NFC reader](/online-nfc-reader/).

</section>

<section class="page-hero nfc-reader-cta">

## Wi-Fi by Tap or by Scan

Write Wi-Fi to an NFC tag, or design a QR code with your logo and colours, in the free NFC.cool app.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-en&mt=8" class="landing-store-button is-apple" aria-label="Download on the App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Download NFC.cool on the App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-en" class="landing-store-button is-google" aria-label="Get it on Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Get NFC.cool on Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Wi-Fi QR Code FAQ</h2>

<details class="faq-item">
<summary>Do Wi-Fi QR codes work on iPhone?</summary>
<p>Yes. The iPhone camera has read Wi-Fi QR codes since iOS 11, and Android phones read them in the camera or with Google Lens. Guests point the camera and tap Join.</p>
</details>

<details class="faq-item">
<summary>Is it safe to put my Wi-Fi password in a QR code?</summary>
<p>The code holds the password as plain text, so anyone who scans it can join, just as anyone who reads a password on a note can. Put it where you would put the note, and use a guest network for visitors if your router has one.</p>
</details>

<details class="faq-item">
<summary>What happens if I change my Wi-Fi password?</summary>
<p>The old code stops working, because the password is inside it. Make a new code here and print it again. An <a href="/blog/nfc-tags-beginners-guide/">NFC tag</a> can be rewritten instead of reprinted.</p>
</details>

<details class="faq-item">
<summary>Is my password sent anywhere?</summary>
<p>No. The code is made in your browser, and nothing you type is uploaded or stored.</p>
</details>

</div>

</section>

<script type="module" src="/tools/tools.mjs"></script>
