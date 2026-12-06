---
title: "NDEF Decoder: Decode NFC Tag Bytes Online"
slug: "tools/ndef-decoder"
description: "Free online NDEF decoder and parser. Paste hex from an NFC tag, a memory dump or a TLV block and see every record: links, text, vCards, Wi-Fi, smart posters, flags and prefixes."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NDEF Decoder

Paste the raw bytes from an NFC tag and I'll take the NDEF message apart for you: every record, its type, its flags and what it says. It takes a bare message, a TLV block, an NTAG memory dump from page 0, an ICODE dump or a Type 4 NDEF file.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">Bytes from your tag, in hex</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">Try an example</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## What the Decoder Understands

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>Every record type</h3>
<p>Links with their URI prefix expanded, text with its language, vCard contacts, Wi-Fi credentials, smart posters with their inner records, Android app records, MIME and external types.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Whatever you copied</h3>
<p>Spaces, colons, commas, line breaks and <code>0x</code> prefixes are all fine. I find the message on my own: at the start, inside a TLV, after an NTAG's capability container at byte 12, or behind a Type 4 file length.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>The bits in the header</h3>
<p>Each record shows its flags byte with MB, ME, CF, SR and IL spelled out, its type name format, its payload length and its raw bytes, so you can check an encoder byte by byte.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Which tag it needs</h3>
<p>After decoding I tell you the smallest common chip the message fits on. The <a href="/tools/nfc-tag-size-calculator/">tag size calculator</a> goes the other way: it builds the bytes for you.</p>
</article>

</div>

</section>

<section class="page-section">

## Reading an NDEF Record by Hand

Take NXP's example from its own data sheet, `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`:

<div class="table-scroll">

| Bytes | Field | Meaning |
| --- | --- | --- |
| D1 | flags | 1101 0001: message begin, message end, short record, type name format 1 (well-known) |
| 01 | type length | the type is 1 byte long |
| 0C | payload length | 12 bytes of payload follow the type |
| 55 | type | "U", a URI record |
| 01 | URI prefix | code 01 stands for http://www. |
| 6E 78 70 ... 66 63 | rest of the URI | nxp.com/nfc |

</div>

Put together, the tag opens `http://www.nxp.com/nfc`. The full list of prefix codes and the other record types is in my [Ultimate NFC Tag Guide](/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-hero nfc-reader-cta">

## Get the Bytes Off a Tag

The free <a href="/features/nfc-reader-writer/">NFC.cool app</a> reads any tag and shows its records, and on iPhone and Android it can dump the chip's raw memory for you to paste here. On Android, my <a href="/online-nfc-reader/">online NFC reader</a> shows a tag's records in the browser.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-en&mt=8" class="landing-store-button is-apple" aria-label="Download on the App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Download NFC.cool on the App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-en" class="landing-store-button is-google" aria-label="Get it on Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Get NFC.cool on Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NDEF Decoder FAQ</h2>

<details class="faq-item">
<summary>What is NDEF?</summary>
<p>NDEF, the NFC Data Exchange Format, is the envelope phones use to store data on <a href="/blog/nfc-tags-beginners-guide/">NFC tags</a>. A message holds one or more records, and each record has a type (a link, text, a contact) and a payload.</p>
</details>

<details class="faq-item">
<summary>Can I paste a full memory dump?</summary>
<p>Yes. For NTAG and Ultralight tags, paste the dump from page 0: I find the capability container at byte 12 and read the TLVs after it. ICODE dumps that start with the capability container work too.</p>
</details>

<details class="faq-item">
<summary>Why does it say no NDEF message was found?</summary>
<p>The bytes may come from a tag that was never formatted for NDEF, from a MIFARE Classic sector with its keys, or from the middle of a message. Try pasting from the first byte of user memory, or from page 0 of the dump.</p>
</details>

<details class="faq-item">
<summary>Are my bytes uploaded?</summary>
<p>No. The decoder runs in your browser. What you paste never leaves your device.</p>
</details>

</div>

</section>

<script type="module" src="/tools/tools.mjs"></script>
