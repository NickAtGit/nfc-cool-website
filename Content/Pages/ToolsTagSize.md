---
title: "NFC Tag Size Calculator: Which NFC Tag Do I Need?"
slug: "tools/nfc-tag-size-calculator"
description: "Free NFC tag memory calculator. Type a link, text, contact or Wi-Fi network and see its exact NDEF size in bytes, and whether it fits on an NTAG213, NTAG215, NTAG216 or another chip."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NFC Tag Size Calculator

Will your link fit on an NTAG213, or do you need an NTAG215? Type what you want to put on the tag and I'll count the exact bytes a phone writes, envelope and all, then show you every tag it fits on.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">What goes on the tag</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">Link</option>
<option value="text">Text</option>
<option value="contact">Contact card (vCard)</option>
<option value="wifi">Wi-Fi network</option>
<option value="phone">Phone number</option>
<option value="email">Email</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="Link"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="Your text here" aria-label="Text"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="Full name" aria-label="Contact name"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Phone (optional)" aria-label="Phone, optional"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Email (optional)" aria-label="Email, optional"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Company (optional)" aria-label="Company, optional"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="Website (optional)" aria-label="Website, optional"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="Network name (SSID)" aria-label="Wi-Fi network name"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="Password" aria-label="Wi-Fi password"/>
<select class="nfc-reader-select" data-k="security" aria-label="Wi-Fi security">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">Open (no password)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Phone number" aria-label="Phone number"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Email address" aria-label="Email address"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="Subject (optional)" aria-label="Email subject, optional"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>bytes</small></p>
<p class="tool-result-note" data-ts-summary>The NDEF message for this link is 20 bytes. It fits on every tag in the table below.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>Bytes to write (Type 2 TLV, hex)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/tools/ndef-decoder/" hidden>Open these bytes in the NDEF decoder</a></details>
</div>
</div>

</section>

<section class="page-section">

## How Much Fits on Each NFC Tag

These are the figures the calculator uses, for a single link that starts with `https://`. The NDEF area is what the chip's capability container offers; the envelope around your message (the TLV header and its end marker, or a two-byte length on Type 4 chips) comes out of it.

<div class="table-scroll">

| Tag | NDEF area | Link characters after https:// | Works on iPhone |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48 bytes | 40 | yes |
| NTAG212 | 128 bytes | 115 | yes |
| Ultralight EV1 128 B | 128 bytes | 120 | yes |
| ICODE SLIX | 108 bytes | 100 | yes |
| NTAG213 | 144 bytes | 131 | yes |
| NTAG 424 DNA | 256-byte NDEF file | 249 | yes |
| ICODE SLIX2 | 312 bytes | 299 | yes |
| NTAG215 | 496 bytes | 483 | yes |
| NTAG216 | 872 bytes | 859 | yes |
| DESFire EV3 2K | up to 2048 bytes | up to 2038 | yes |

</div>

The three you will find in almost every shop are the NTAG213, NTAG215 and NTAG216. My short version: an NTAG213 for a link, an NTAG215 for a contact card, and an NTAG216 only when a big vCard or a long text has to live on the tag itself. The ones I buy are on my [recommended NFC tags](/affiliate-links/) page, and if you want to go deeper, every chip is explained in my [Ultimate NFC Tag Guide](/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-section">

## How I Count the Bytes

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>The record</h3>
<p>Your content becomes an NDEF record: a flags byte, the type length, the payload length and the type, then the payload. A link is shortened on the way: <code>https://</code> becomes a single prefix byte.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>The envelope</h3>
<p>On NTAG, Ultralight and ICODE tags the message sits in a TLV: one byte for the type, one length byte (three from 255 bytes on), and an end marker. A factory NTAG213 or NTAG212 also keeps a 5-byte Lock Control TLV.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>The verdict</h3>
<p>If the message plus its envelope fits in the chip's NDEF area, it fits. These are the same rules my NFC.cool app uses when it writes a tag, so the numbers match what happens on a real one.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Write It to a Tag

Found the right tag? The free NFC.cool app <a href="/features/nfc-reader-writer/">writes 25+ kinds of data</a>, from links and contacts to Wi-Fi networks, on iPhone and Android, and it tells you the exact chip and free memory of any tag you hold to your phone.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-en&mt=8" class="landing-store-button is-apple" aria-label="Download on the App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Download NFC.cool on the App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-en" class="landing-store-button is-google" aria-label="Get it on Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Get NFC.cool on Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NFC Tag Size FAQ</h2>

<details class="faq-item">
<summary>How many characters fit on an NTAG213?</summary>
<p>131 characters of link after https:// on a factory NTAG213. The chip has 144 bytes of user memory, and the factory Lock Control TLV, the NDEF envelope, the record header and the prefix byte take 13 of them. Plain text is a little less, because a text record also stores its language code.</p>
</details>

<details class="faq-item">
<summary>Does a vCard fit on an NTAG213?</summary>
<p>Usually not. A contact with a name, phone, email and website is around 130 bytes of vCard, and with the record header and envelope it misses an NTAG213 by about 9 bytes, so you would need an NTAG215 or NTAG216. A raw vCard is very limited even when it fits: an iPhone does not open vCard data from a tag on its own, only with an app ready to read it (<a href="/blog/vcard-nfc-iphone-not-working/">I explain why here</a>), there is no room for a photo or logo, and every new title or number means rewriting the tag. That is why I built <a href="/business-card/">NFC.cool Business Card</a>: it puts a short link to your card on any tag, an NTAG213 included. It opens on iPhone and Android without an app, you change your details at any time without touching the tag, and the people you meet can send their details back.</p>
</details>

<details class="faq-item">
<summary>Why does my app show less memory than the chip's data sheet?</summary>
<p>Data sheets quote total memory, which includes the serial number, lock bits and configuration pages. What you can use is the NDEF area, and on the NTAG215 and NTAG216 NXP's own capability container declares 496 and 872 bytes, a little less than their user memory. Apps that report the smaller number are right.</p>
</details>

<details class="faq-item">
<summary>Is a shorter link better?</summary>
<p>Yes. A short link fits on the smallest, cheapest tags, and it reads faster. If your link is long, a link shortener or a page on your own domain keeps it on an NTAG213.</p>
</details>

<details class="faq-item">
<summary>Is this calculator free?</summary>
<p>Completely free, with no sign-up. It runs in your browser, so what you type never leaves your device.</p>
</details>

</div>

</section>

<script type="module" src="/tools/tools.mjs"></script>
