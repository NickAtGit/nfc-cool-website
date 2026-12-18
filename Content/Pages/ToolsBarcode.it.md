---
title: "Generatore di codici a barre gratis: 90 tipi, da EAN-13 a Data Matrix"
slug: "tools/barcode-generator"
description: "Crea gratis un codice a barre in uno dei 90 tipi disponibili: EAN-13, UPC-A, Code 128, Code 39, ITF-14, GS1-128, ISBN, Data Matrix, PDF417, Aztec, codici postali e altri. Scaricalo in SVG o PNG. Senza registrazione, nessun caricamento online."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Generatore di codici a barre

Scegli uno dei 90 tipi di codice a barre, scrivi il numero o il testo e scarica un codice a barre che si legge davvero: codici prodotto, etichette di spedizione, etichette di magazzino, codici 2D e codici postali. Per i numeri di prodotto, la cifra di controllo viene aggiunta in automatico. Gratis, senza account, e niente di quello che scrivi esce dal browser.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">Tipo di codice a barre</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="Prodotti in vendita">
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
<optgroup label="Spedizioni e logistica">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="Etichette, magazzino e industria">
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
<optgroup label="Sanità">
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
<optgroup label="Codici 2D">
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
<optgroup label="Posta">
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
<label class="tool-label tool-label-spaced" for="bg-value">Numero o testo</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> Mostra il testo sotto le barre</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>Scrivi il numero o il testo del codice a barre, per esempio 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>Scarica SVG</button>
<button type="button" class="landing-cta-button" data-bc-png>Scarica PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Quale codice a barre mi serve?

<div class="table-scroll">

| Tipo | Contiene | Si usa per |
| --- | --- | --- |
| EAN-13 | 12 cifre e una cifra di controllo | Prodotti venduti nei negozi di tutto il mondo |
| UPC-A | 11 cifre e una cifra di controllo | Prodotti venduti nei negozi di Stati Uniti e Canada |
| EAN-8, UPC-E | 7 o 6 cifre e una cifra di controllo | Confezioni piccole, senza spazio per un codice a grandezza piena |
| ISBN, ISSN, ISMN | Il numero di un libro, di una rivista o di uno spartito | Libri, riviste e musica a stampa |
| GS1-128, ITF-14, SSCC-18 | Numeri di prodotto, lotti, date, numeri di spedizione | Cartoni, pallet ed etichette di spedizione |
| Code 128 | Lettere, cifre e simboli | Etichette di magazzino e di scaffale, numeri di serie, qualsiasi uso interno |
| Code 39 | Lettere maiuscole, cifre e qualche simbolo | Sistemi datati, badge, etichette inventariali |
| QR Code, Data Matrix | Fino a qualche migliaio di caratteri | Link, biglietti e codici minuscoli su componenti e confezioni |
| PDF417, Aztec | Fino a circa mille caratteri | Carte d'imbarco, documenti d'identità, biglietti del treno |

</div>

Nel menu ci sono anche GS1 DataBar per i prodotti freschi, Codabar per biblioteche e banche del sangue, i codici farmaceutici (Pharmacode, PZN, Code 32), i codici HIBC per i dispositivi medici e i codici che i servizi postali stampano sulla corrispondenza, come USPS Intelligent Mail, Royal Mail e Japan Post. Quando scegli un tipo, compare un esempio di quello che accetta.

Per vendere un prodotto nei negozi, il suo numero EAN o UPC deve arrivare da GS1, l'organizzazione che assegna i numeri di prodotto, tramite un prefisso aziendale registrato a tuo nome. Un numero inventato può appartenere al prodotto di qualcun altro, e i rivenditori controllano. Per il magazzino, gli scaffali, l'inventario e gli eventi, va bene qualsiasi numero o testo in Code 128: deve avere un significato solo per il tuo sistema.

</section>

<section class="page-section">

## Stampalo in modo che si legga

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>Lascia il margine bianco</h3>
<p>Lo spazio vuoto attorno al codice fa parte del codice. Gli scanner ne hanno bisogno per capire dove inizia, quindi non ritagliarlo mai e non stampare testo a ridosso delle barre.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Ridimensiona senza deformare</h3>
<p>Ridimensiona il codice a barre in proporzione. Se allunghi solo la larghezza, cambia il rapporto tra barre sottili e spesse, e il codice non si legge più. Un EAN-13 alla dimensione standard è largo 37 mm.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Provalo prima della tiratura</h3>
<p>Stampane una copia e scansionala con il telefono prima di ordinarne mille. Nero su bianco è la scelta più sicura; le barre rosse sono invisibili per molti lettori laser.</p>
</article>

</div>

</section>

<section class="page-section">

## Scansiona i codici a barre con il telefono

L'app gratuita NFC.cool ha uno [scanner di codici a barre](/it/features/barcode-scanner/) che legge EAN, UPC, Code 128, Code 39, ITF, Codabar, PDF417, Aztec, Data Matrix e altri, uno dopo l'altro in modalità in serie per gli inventari, e sa cercare un numero di prodotto al posto tuo. Ti serve un codice che contenga un link? Usa il [generatore di codici QR](/it/tools/qr-code-generator/): è fatto apposta, e i colori li scegli tu.

</section>

<section class="page-hero nfc-reader-cta">

## Scansiona qualsiasi codice a barre

Scansiona codici a barre e codici QR, uno alla volta o un intero scaffale di fila, nell'app gratuita NFC.cool.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-it&mt=8" class="landing-store-button is-apple" aria-label="Scarica dall'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Scarica NFC.cool dall'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-it" class="landing-store-button is-google" aria-label="Scarica su Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Scarica NFC.cool su Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Domande frequenti sul generatore di codici a barre</h2>

<details class="faq-item">
<summary>Quali tipi di codice a barre posso creare?</summary>
<p>90 in tutto: i codici per la vendita al dettaglio (EAN, UPC, ISBN, GS1 DataBar), quelli per le spedizioni (GS1-128, ITF-14, SSCC-18), quelli generici (Code 128, Code 39, Code 93, Codabar, 2 of 5 e altri), i codici sanitari, i codici 2D (QR Code, Data Matrix, PDF417, Aztec, MaxiCode, DotCode, Han Xin) e i codici postali di Stati Uniti, Regno Unito, Paesi Bassi, Giappone e Australia.</p>
</details>

<details class="faq-item">
<summary>Cos'è la cifra di controllo?</summary>
<p>L'ultima cifra di un numero EAN, UPC o ITF-14. Si calcola dalle altre cifre, così lo scanner si accorge se ne ha letta male una. Se scrivi il numero senza, lo strumento la aggiunge; se la scrivi, lo strumento la verifica.</p>
</details>

<details class="faq-item">
<summary>Posso usare questi codici a barre sui prodotti che vendo?</summary>
<p>L'immagine del codice a barre la puoi usare ovunque. Quello che conta è il numero: negozi e marketplace si aspettano un EAN o un UPC registrato presso GS1 a nome della tua azienda. Una volta ottenuto quel numero, questo strumento ne disegna il codice a barre.</p>
</details>

<details class="faq-item">
<summary>Come si scrivono i dati GS1?</summary>
<p>Metti ogni identificatore di applicazione tra parentesi, seguito dal suo valore: (01) per il numero di prodotto, (10) per il lotto, (17) per la data di scadenza, per esempio (01)09521234543213(10)ABC123. I tipi GS1 mostrano questo formato come esempio.</p>
</details>

<details class="faq-item">
<summary>Meglio Code 128 o Code 39?</summary>
<p>Code 128 per tutto ciò che è nuovo: accetta lettere minuscole e simboli, ed è più compatto. Scegli Code 39 solo quando lo richiede un sistema o uno scanner datato.</p>
</details>

<details class="faq-item">
<summary>È gratis? I miei dati vengono inviati da qualche parte?</summary>
<p>È gratis, senza account e senza limiti. Il codice a barre viene disegnato nel browser, e niente di quello che scrivi viene caricato online o salvato.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bc.empty": "Scrivi il numero o il testo del codice a barre, per esempio {example}", "bc.ok": "Scansionalo una volta con il telefono prima di stamparne una serie.", "bc.err.check": "La cifra di controllo non corrisponde. Togli l'ultima cifra e quella giusta viene aggiunta in automatico.", "bc.err.tooLong": "È troppo lungo per {format}. Accorcialo, oppure scegli un tipo che contiene di più.", "bc.err.gs1": "{format} accetta dati GS1 con ogni identificatore di applicazione tra parentesi, per esempio {example}", "bc.err.format": "{format} non accetta questo contenuto. Ecco com'è fatto: {example}", "bc.label": "{format}: {value}"}</script>
<script type="module" src="/tools/tools.mjs"></script>
