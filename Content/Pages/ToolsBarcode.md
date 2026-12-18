---
title: "Free Barcode Generator: 90 Types, From EAN-13 to Data Matrix"
slug: "tools/barcode-generator"
description: "Make a free barcode in any of 90 types: EAN-13, UPC-A, Code 128, Code 39, ITF-14, GS1-128, ISBN, Data Matrix, PDF417, Aztec, postal codes and more. Download it as SVG or PNG. No sign-up, nothing uploaded."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Barcode Generator

Pick one of 90 barcode types, type the number or text and download a barcode that scans: product codes, shipping labels, stock labels, 2D codes and postal codes. For product numbers the check digit is added for you. Free, no account, and nothing you type leaves your browser.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">Barcode type</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="Retail products">
<option value="ean13" data-kind="linear" data-example="400638133393" selected>EAN-13</option>
<option value="upca" data-kind="linear" data-example="03600029145">UPC-A</option>
<option value="ean8" data-kind="linear" data-example="9638507">EAN-8</option>
<option value="upce" data-kind="linear" data-example="0123456">UPC-E</option>
<option value="isbn" data-kind="linear" data-example="978-1-56581-231-4">ISBN</option>
<option value="issn" data-kind="linear" data-example="0311-175X 00">ISSN</option>
<option value="ismn" data-kind="linear" data-example="979-0-2605-3211-3">ISMN</option>
<option value="ean5" data-kind="linear" data-example="90200">EAN-5 (add-on)</option>
<option value="ean2" data-kind="linear" data-example="05">EAN-2 (add-on)</option>
<option value="databaromni" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Omnidirectional</option>
<option value="databarstacked" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked</option>
<option value="databarstackedomni" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked Omnidirectional</option>
<option value="databartruncated" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Truncated</option>
<option value="databarlimited" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Limited</option>
<option value="databarexpanded" data-kind="linear" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded</option>
<option value="databarexpandedstacked" data-kind="postal" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded Stacked</option>
</optgroup>
<optgroup label="Shipping and logistics">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="Labels, stock and industry">
<option value="code128" data-kind="linear" data-example="SHELF-A12-0042">Code 128</option>
<option value="code39" data-kind="linear" data-example="ASSET-0042">Code 39</option>
<option value="code39ext" data-kind="linear" data-example="Asset-42">Code 39 Extended</option>
<option value="code93" data-kind="linear" data-example="TEST93" data-options="includecheck=true">Code 93</option>
<option value="code93ext" data-kind="linear" data-example="Test-93" data-options="includecheck=true">Code 93 Extended</option>
<option value="rationalizedCodabar" data-kind="linear" data-example="A0123456789B">Codabar</option>
<option value="code11" data-kind="linear" data-example="0123456789" data-options="includecheck=true">Code 11</option>
<option value="msi" data-kind="linear" data-example="0123456709" data-options="includecheck=true">MSI Plessey</option>
<option value="plessey" data-kind="linear" data-example="01234ABCD">Plessey</option>
<option value="telepen" data-kind="linear" data-example="Telepen">Telepen</option>
<option value="telepennumeric" data-kind="linear" data-example="01234567">Telepen Numeric</option>
<option value="code2of5" data-kind="linear" data-example="0123456789">Standard 2 of 5</option>
<option value="industrial2of5" data-kind="linear" data-example="0123456789">Industrial 2 of 5</option>
<option value="iata2of5" data-kind="linear" data-example="0123456789">IATA 2 of 5</option>
<option value="matrix2of5" data-kind="linear" data-example="0123456789">Matrix 2 of 5</option>
<option value="coop2of5" data-kind="linear" data-example="0123456789">COOP 2 of 5</option>
<option value="datalogic2of5" data-kind="linear" data-example="0123456789">Datalogic 2 of 5</option>
<option value="bc412" data-kind="linear" data-example="BC412SEMI">BC412</option>
<option value="channelcode" data-kind="linear" data-example="3493">Channel Code</option>
<option value="posicode" data-kind="linear" data-example="ABC123">PosiCode</option>
</optgroup>
<optgroup label="Healthcare">
<option value="pharmacode" data-kind="postal" data-example="117480">Pharmacode</option>
<option value="pharmacode2" data-kind="postal" data-example="117480">Two-track Pharmacode</option>
<option value="code32" data-kind="linear" data-example="01234567">Italian Pharmacode (Code 32)</option>
<option value="pzn" data-kind="linear" data-example="123456">PZN (Pharmazentralnummer)</option>
<option value="hibccode128" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 128</option>
<option value="hibccode39" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 39</option>
<option value="hibcdatamatrix" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix</option>
<option value="hibcdatamatrixrectangular" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix Rectangular</option>
<option value="hibcqrcode" data-kind="2d" data-example="A123BJC5D6E71">HIBC QR Code</option>
<option value="hibcpdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC PDF417</option>
<option value="hibcmicropdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC MicroPDF417</option>
<option value="hibcazteccode" data-kind="2d" data-example="A123BJC5D6E71">HIBC Aztec Code</option>
<option value="hibccodablockf" data-kind="2d" data-example="A123BJC5D6E71">HIBC Codablock F</option>
</optgroup>
<optgroup label="2D codes">
<option value="qrcode" data-kind="2d" data-example="https://nfc.cool">QR Code</option>
<option value="microqrcode" data-kind="2d" data-example="1234">Micro QR Code</option>
<option value="rectangularmicroqrcode" data-kind="2d" data-example="1234" data-options="version=R13x77">rMQR (Rectangular Micro QR)</option>
<option value="datamatrix" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix</option>
<option value="datamatrixrectangular" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular</option>
<option value="datamatrixrectangularextension" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular Extension (DMRE)</option>
<option value="pdf417" data-kind="2d" data-example="Hello from NFC.cool">PDF417</option>
<option value="pdf417compact" data-kind="2d" data-example="Hello from NFC.cool">Compact PDF417</option>
<option value="micropdf417" data-kind="2d" data-example="Hello from NFC.cool">MicroPDF417</option>
<option value="azteccode" data-kind="2d" data-example="Hello from NFC.cool">Aztec Code</option>
<option value="azteccodecompact" data-kind="2d" data-example="1234">Compact Aztec Code</option>
<option value="aztecrune" data-kind="2d" data-example="25">Aztec Rune</option>
<option value="maxicode" data-kind="2d" data-example="Hello from NFC.cool">MaxiCode</option>
<option value="dotcode" data-kind="2d" data-example="Hello from NFC.cool">DotCode</option>
<option value="hanxin" data-kind="2d" data-example="Hello from NFC.cool">Han Xin</option>
<option value="codeone" data-kind="2d" data-example="Hello from NFC.cool">Code One</option>
<option value="ultracode" data-kind="2d" data-example="Hello from NFC.cool">Ultracode</option>
<option value="code16k" data-kind="2d" data-example="Hello from NFC.cool">Code 16K</option>
<option value="code49" data-kind="2d" data-example="HELLO 49">Code 49</option>
<option value="codablockf" data-kind="2d" data-example="Hello from NFC.cool">Codablock F</option>
<option value="gs1datamatrix" data-kind="2d" data-example="(01)09521234543213(17)280101(10)ABC123">GS1 DataMatrix</option>
<option value="gs1datamatrixrectangular" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DataMatrix Rectangular</option>
<option value="gs1qrcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 QR Code</option>
<option value="gs1dotcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DotCode</option>
<option value="gs1dldatamatrix" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link Data Matrix</option>
<option value="gs1dlqrcode" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link QR Code</option>
</optgroup>
<optgroup label="Post">
<option value="onecode" data-kind="postal" data-example="0123456709498765432101234567891">USPS Intelligent Mail</option>
<option value="postnet" data-kind="postal" data-example="01234">USPS POSTNET</option>
<option value="planet" data-kind="postal" data-example="01234567890">USPS PLANET</option>
<option value="royalmail" data-kind="postal" data-example="LE28HS9Z">Royal Mail 4-State (RM4SCC)</option>
<option value="kix" data-kind="postal" data-example="1231FZ13XHS">PostNL KIX</option>
<option value="japanpost" data-kind="postal" data-example="6540123789-A-K-Z">Japan Post</option>
<option value="auspost" data-kind="postal" data-example="5956439111ABA 9">Australia Post</option>
<option value="daft" data-kind="postal" data-example="FADT">DAFT</option>
</optgroup>
</select>
<label class="tool-label tool-label-spaced" for="bg-value">Number or text</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> Show the text under the bars</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>Type the number or text for your barcode, for example 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>Download SVG</button>
<button type="button" class="landing-cta-button" data-bc-png>Download PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Which Barcode Do I Need?

<div class="table-scroll">

| Type | Holds | Used for |
| --- | --- | --- |
| EAN-13 | 12 digits and a check digit | Products sold in shops anywhere in the world |
| UPC-A | 11 digits and a check digit | Products sold in shops in the US and Canada |
| EAN-8, UPC-E | 7 or 6 digits and a check digit | Small packages with no room for a full-size code |
| ISBN, ISSN, ISMN | A book, magazine or sheet music number | Books, magazines and printed music |
| GS1-128, ITF-14, SSCC-18 | Product numbers, batches, dates, shipment numbers | Cartons, pallets and shipping labels |
| Code 128 | Letters, digits and symbols | Stock and shelf labels, serial numbers, anything in-house |
| Code 39 | Capital letters, digits and a few symbols | Older systems, ID badges, asset tags |
| QR Code, Data Matrix | Up to a few thousand characters | Links, tickets, and tiny codes on parts and packaging |
| PDF417, Aztec | Up to about a thousand characters | Boarding passes, ID cards, train tickets |

</div>

The menu also has GS1 DataBar for fresh food, Codabar for libraries and blood banks, the pharmacy codes (Pharmacode, PZN, Code 32), the HIBC codes for medical devices, and the codes post services print on letters, such as USPS Intelligent Mail, Royal Mail and Japan Post. Each type shows an example of what it takes when you pick it.

To sell a product in shops, its EAN or UPC number has to come from GS1, the organisation that hands out product numbers, through a company prefix registered to you. A number you make up can belong to someone else's product, and retailers check. For your own stock, shelves, assets and events, any number or text in Code 128 is fine: it only has to mean something to your own system.

</section>

<section class="page-section">

## Print It So It Scans

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>Leave the white margin</h3>
<p>The blank space around the code is part of it. Scanners need it to find where the code starts, so never crop it or print text right up to the bars.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Scale it, don't stretch it</h3>
<p>Resize the barcode evenly. Stretching only its width changes the ratio between thin and thick bars, and the code stops reading. An EAN-13 is 37 mm wide at its standard size.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Test it before the print run</h3>
<p>Print one copy and scan it with your phone before you order a thousand. Black on white is the safest; red bars are invisible to many laser scanners.</p>
</article>

</div>

</section>

<section class="page-section">

## Scan Barcodes With Your Phone

The free NFC.cool app has a [barcode scanner](/features/barcode-scanner/) that reads EAN, UPC, Code 128, Code 39, ITF, Codabar, PDF417, Aztec, Data Matrix and more, one after another in batch mode for stocktakes, and can look a product number up for you. Need a code that holds a link? Use the [QR code generator](/tools/qr-code-generator/): it is made for that, and lets you pick the colours.

</section>

<section class="page-hero nfc-reader-cta">

## Scan Every Barcode

Scan barcodes and QR codes, one at a time or a whole shelf in a row, in the free NFC.cool app.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-en&mt=8" class="landing-store-button is-apple" aria-label="Download on the App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Download NFC.cool on the App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-en" class="landing-store-button is-google" aria-label="Get it on Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Get NFC.cool on Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Barcode Generator FAQ</h2>

<details class="faq-item">
<summary>Which barcode types can I make?</summary>
<p>90 of them: the retail codes (EAN, UPC, ISBN, GS1 DataBar), the shipping codes (GS1-128, ITF-14, SSCC-18), the general ones (Code 128, Code 39, Code 93, Codabar, 2 of 5 and more), healthcare codes, 2D codes (QR Code, Data Matrix, PDF417, Aztec, MaxiCode, DotCode, Han Xin) and the postal codes of the US, UK, Netherlands, Japan and Australia.</p>
</details>

<details class="faq-item">
<summary>What is a check digit?</summary>
<p>The last digit of an EAN, UPC or ITF-14 number. It is calculated from the other digits, so a scanner can tell when it misread one. Type the number without it and the tool adds it; type it with one and the tool checks it.</p>
</details>

<details class="faq-item">
<summary>Can I use these barcodes on products I sell?</summary>
<p>The barcode picture is yours to use anywhere. The number is the part that matters: shops and marketplaces expect an EAN or UPC registered to your company with GS1. Once you have that number, this tool draws its barcode.</p>
</details>

<details class="faq-item">
<summary>How do I write GS1 data?</summary>
<p>Put each application identifier in brackets, followed by its value: (01) for the product number, (10) for the batch, (17) for the expiry date, for example (01)09521234543213(10)ABC123. The GS1 types show this format as their example.</p>
</details>

<details class="faq-item">
<summary>Should I use Code 128 or Code 39?</summary>
<p>Code 128 for anything new: it holds lower-case letters and symbols, and it is more compact. Pick Code 39 only when an older system or scanner asks for it.</p>
</details>

<details class="faq-item">
<summary>Is it free, and is my data sent anywhere?</summary>
<p>It is free, with no account and no limit. The barcode is drawn in your browser, and nothing you type is uploaded or stored.</p>
</details>

</div>

</section>

<script type="module" src="/tools/tools.mjs"></script>
