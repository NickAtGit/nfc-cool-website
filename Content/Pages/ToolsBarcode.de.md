---
title: "Kostenloser Barcode-Generator: 90 Typen, von EAN-13 bis Data Matrix"
slug: "tools/barcode-generator"
description: "Erstelle kostenlos einen Barcode in einem von 90 Typen: EAN-13, UPC-A, Code 128, Code 39, ITF-14, GS1-128, ISBN, Data Matrix, PDF417, Aztec, Postcodes und mehr. Lade ihn als SVG oder PNG herunter. Ohne Anmeldung, nichts wird hochgeladen."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Barcode-Generator

Wähle einen von 90 Barcode-Typen, gib die Nummer oder den Text ein und lade einen Barcode herunter, der sich scannen lässt: Produktcodes, Versandetiketten, Lageretiketten, 2D-Codes und Postcodes. Bei Produktnummern wird die Prüfziffer für dich ergänzt. Kostenlos, ohne Konto, und nichts, was du eingibst, verlässt deinen Browser.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">Barcode-Typ</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="Einzelhandel">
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
<optgroup label="Versand und Logistik">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="Etiketten, Lager und Industrie">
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
<optgroup label="Gesundheitswesen">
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
<optgroup label="2D-Codes">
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
<label class="tool-label tool-label-spaced" for="bg-value">Nummer oder Text</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> Text unter den Strichen anzeigen</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>Gib die Nummer oder den Text für deinen Barcode ein, zum Beispiel 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>SVG herunterladen</button>
<button type="button" class="landing-cta-button" data-bc-png>PNG herunterladen</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Welchen Barcode brauche ich?

<div class="table-scroll">

| Typ | Enthält | Wofür |
| --- | --- | --- |
| EAN-13 | 12 Ziffern und eine Prüfziffer | Produkte, die weltweit im Handel verkauft werden |
| UPC-A | 11 Ziffern und eine Prüfziffer | Produkte, die in den USA und Kanada im Handel verkauft werden |
| EAN-8, UPC-E | 7 oder 6 Ziffern und eine Prüfziffer | Kleine Verpackungen ohne Platz für einen Code in voller Größe |
| ISBN, ISSN, ISMN | Eine Buch-, Zeitschriften- oder Musikaliennummer | Bücher, Zeitschriften und Noten |
| GS1-128, ITF-14, SSCC-18 | Produktnummern, Chargen, Daten, Sendungsnummern | Kartons, Paletten und Versandetiketten |
| Code 128 | Buchstaben, Ziffern und Sonderzeichen | Lager- und Regaletiketten, Seriennummern, alles Interne |
| Code 39 | Großbuchstaben, Ziffern und einige Sonderzeichen | Ältere Systeme, Ausweise, Inventaretiketten |
| QR Code, Data Matrix | Bis zu einigen tausend Zeichen | Links, Tickets und winzige Codes auf Bauteilen und Verpackungen |
| PDF417, Aztec | Bis zu etwa tausend Zeichen | Bordkarten, Ausweiskarten, Bahntickets |

</div>

Im Menü findest du außerdem GS1 DataBar für frische Lebensmittel, Codabar für Bibliotheken und Blutbanken, die Apothekencodes (Pharmacode, PZN, Code 32), die HIBC-Codes für Medizinprodukte und die Codes, die Postdienste auf Briefe drucken, etwa USPS Intelligent Mail, Royal Mail und Japan Post. Jeder Typ zeigt beim Auswählen ein Beispiel dafür, was er annimmt.

Damit du ein Produkt im Handel verkaufen kannst, muss seine EAN- oder UPC-Nummer von GS1 stammen, der Organisation, die Produktnummern vergibt, und zwar über ein auf dich registriertes Firmenpräfix. Eine ausgedachte Nummer kann zum Produkt eines anderen gehören, und Händler prüfen das. Für dein eigenes Lager, deine Regale, dein Inventar und deine Veranstaltungen ist jede Nummer und jeder Text in Code 128 in Ordnung: Er muss nur für dein eigenes System etwas bedeuten.

</section>

<section class="page-section">

## So druckst du ihn, dass er scannt

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>Lass den weißen Rand stehen</h3>
<p>Der freie Raum um den Code gehört dazu. Scanner brauchen ihn, um zu erkennen, wo der Code beginnt, also schneide ihn nie ab und druck keinen Text direkt an die Striche.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Skalieren, nicht verzerren</h3>
<p>Ändere die Größe des Barcodes gleichmäßig. Wenn du nur die Breite ziehst, ändert sich das Verhältnis zwischen dünnen und dicken Strichen, und der Code lässt sich nicht mehr lesen. Ein EAN-13 ist in Standardgröße 37 mm breit.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Teste ihn vor der Auflage</h3>
<p>Druck ein Exemplar aus und scanne es mit deinem Handy, bevor du tausend Stück bestellst. Schwarz auf Weiß ist am sichersten; rote Striche sind für viele Laserscanner unsichtbar.</p>
</article>

</div>

</section>

<section class="page-section">

## Barcodes mit dem Handy scannen

Die kostenlose NFC.cool App hat einen [Barcode-Scanner](/de/features/barcode-scanner/), der EAN, UPC, Code 128, Code 39, ITF, Codabar, PDF417, Aztec, Data Matrix und mehr liest, im Batch-Modus auch einen nach dem anderen für die Inventur, und der eine Produktnummer für dich nachschlagen kann. Du brauchst einen Code, der einen Link enthält? Nimm den [QR-Code-Generator](/de/tools/qr-code-generator/): Er ist genau dafür gemacht, und du kannst die Farben wählen.

</section>

<section class="page-hero nfc-reader-cta">

## Jeden Barcode scannen

Scanne Barcodes und QR-Codes, einzeln oder ein ganzes Regal am Stück, in der kostenlosen NFC.cool App.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-de&mt=8" class="landing-store-button is-apple" aria-label="Im App Store laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool im App Store laden" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-de" class="landing-store-button is-google" aria-label="Bei Google Play laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool bei Google Play laden" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Häufige Fragen zum Barcode-Generator</h2>

<details class="faq-item">
<summary>Welche Barcode-Typen kann ich erstellen?</summary>
<p>90 Stück: die Handelscodes (EAN, UPC, ISBN, GS1 DataBar), die Versandcodes (GS1-128, ITF-14, SSCC-18), die allgemeinen (Code 128, Code 39, Code 93, Codabar, 2 of 5 und mehr), Codes aus dem Gesundheitswesen, 2D-Codes (QR Code, Data Matrix, PDF417, Aztec, MaxiCode, DotCode, Han Xin) und die Postcodes der USA, Großbritanniens, der Niederlande, Japans und Australiens.</p>
</details>

<details class="faq-item">
<summary>Was ist eine Prüfziffer?</summary>
<p>Die letzte Ziffer einer EAN-, UPC- oder ITF-14-Nummer. Sie wird aus den anderen Ziffern berechnet, damit ein Scanner merkt, wenn er eine davon falsch gelesen hat. Gibst du die Nummer ohne sie ein, ergänzt das Tool sie; gibst du sie mit ein, prüft das Tool sie.</p>
</details>

<details class="faq-item">
<summary>Darf ich diese Barcodes auf Produkten verwenden, die ich verkaufe?</summary>
<p>Das Barcode-Bild darfst du überall verwenden. Worauf es ankommt, ist die Nummer: Geschäfte und Marktplätze erwarten eine EAN oder UPC, die bei GS1 auf deine Firma registriert ist. Sobald du diese Nummer hast, zeichnet dieses Tool den Barcode dazu.</p>
</details>

<details class="faq-item">
<summary>Wie schreibe ich GS1-Daten?</summary>
<p>Setz jeden Datenbezeichner (Application Identifier) in Klammern, gefolgt von seinem Wert: (01) für die Produktnummer, (10) für die Charge, (17) für das Verfallsdatum, zum Beispiel (01)09521234543213(10)ABC123. Die GS1-Typen zeigen dieses Format als Beispiel.</p>
</details>

<details class="faq-item">
<summary>Soll ich Code 128 oder Code 39 nehmen?</summary>
<p>Code 128 für alles Neue: Er kann Kleinbuchstaben und Sonderzeichen und ist kompakter. Nimm Code 39 nur, wenn ein älteres System oder ein älterer Scanner ihn verlangt.</p>
</details>

<details class="faq-item">
<summary>Ist es kostenlos, und werden meine Daten irgendwohin geschickt?</summary>
<p>Es ist kostenlos, ohne Konto und ohne Limit. Der Barcode entsteht in deinem Browser, und nichts, was du eingibst, wird hochgeladen oder gespeichert.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bc.empty":"Gib die Nummer oder den Text für deinen Barcode ein, zum Beispiel {example}","bc.ok":"Scanne ihn einmal mit deinem Handy, bevor du eine ganze Auflage druckst.","bc.err.check":"Die Prüfziffer stimmt nicht. Lass die letzte Ziffer weg, dann wird die richtige für dich ergänzt.","bc.err.tooLong":"Das ist zu lang für {format}. Kürze es, oder wähle einen Typ, der mehr aufnimmt.","bc.err.gs1":"{format} erwartet GS1-Daten mit jedem Datenbezeichner in Klammern, zum Beispiel {example}","bc.err.format":"{format} nimmt das nicht an. So sieht es aus: {example}","bc.label":"{format}: {value}"}</script>
<script type="module" src="/tools/tools.mjs"></script>
