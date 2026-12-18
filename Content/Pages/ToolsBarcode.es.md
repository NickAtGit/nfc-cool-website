---
title: "Generador de códigos de barras gratis: 90 tipos, de EAN-13 a Data Matrix"
slug: "tools/barcode-generator"
description: "Crea gratis un código de barras en cualquiera de 90 tipos: EAN-13, UPC-A, Code 128, Code 39, ITF-14, GS1-128, ISBN, Data Matrix, PDF417, Aztec, códigos postales y más. Descárgalo en SVG o PNG. Sin registro, no se sube nada."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Generador de códigos de barras

Elige uno de los 90 tipos de código de barras, escribe el número o el texto y descarga un código de barras que se escanea: códigos de producto, etiquetas de envío, etiquetas de almacén, códigos 2D y códigos postales. En los números de producto, el dígito de control se añade solo. Gratis, sin cuenta, y nada de lo que escribes sale de tu navegador.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">Tipo de código de barras</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="Productos de venta al público">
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
<optgroup label="Envíos y logística">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="Etiquetas, almacén e industria">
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
<optgroup label="Sanidad">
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
<optgroup label="Códigos 2D">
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
<optgroup label="Correos">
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
<label class="tool-label tool-label-spaced" for="bg-value">Número o texto</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> Mostrar el texto debajo de las barras</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>Escribe el número o el texto de tu código de barras, por ejemplo 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>Descargar SVG</button>
<button type="button" class="landing-cta-button" data-bc-png>Descargar PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## ¿Qué código de barras necesito?

<div class="table-scroll">

| Tipo | Contiene | Se usa para |
| --- | --- | --- |
| EAN-13 | 12 dígitos y un dígito de control | Productos que se venden en tiendas de todo el mundo |
| UPC-A | 11 dígitos y un dígito de control | Productos que se venden en tiendas de EE. UU. y Canadá |
| EAN-8, UPC-E | 7 o 6 dígitos y un dígito de control | Envases pequeños sin sitio para un código de tamaño completo |
| ISBN, ISSN, ISMN | Un número de libro, revista o partitura | Libros, revistas y partituras |
| GS1-128, ITF-14, SSCC-18 | Números de producto, lotes, fechas, números de envío | Cajas, palés y etiquetas de envío |
| Code 128 | Letras, dígitos y símbolos | Etiquetas de almacén y de estantería, números de serie, cualquier uso interno |
| Code 39 | Mayúsculas, dígitos y algunos símbolos | Sistemas antiguos, acreditaciones, etiquetas de inventario |
| QR Code, Data Matrix | Hasta unos pocos miles de caracteres | Enlaces, entradas y códigos diminutos en piezas y envases |
| PDF417, Aztec | Hasta unos mil caracteres | Tarjetas de embarque, documentos de identidad, billetes de tren |

</div>

El menú también incluye GS1 DataBar para alimentos frescos, Codabar para bibliotecas y bancos de sangre, los códigos farmacéuticos (Pharmacode, PZN, Code 32), los códigos HIBC para productos sanitarios y los códigos que los servicios postales imprimen en las cartas, como USPS Intelligent Mail, Royal Mail y Japan Post. Al elegir un tipo, verás un ejemplo de lo que admite.

Para vender un producto en tiendas, su número EAN o UPC tiene que venir de GS1, la organización que asigna los números de producto, mediante un prefijo de empresa registrado a tu nombre. Un número inventado puede pertenecer al producto de otra empresa, y los comercios lo comprueban. Para tu propio almacén, tus estanterías, tu inventario y tus eventos, cualquier número o texto en Code 128 sirve: solo tiene que significar algo para tu propio sistema.

</section>

<section class="page-section">

## Imprímelo para que se escanee

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>Deja el margen blanco</h3>
<p>El espacio en blanco alrededor del código forma parte de él. Los lectores lo necesitan para saber dónde empieza el código, así que nunca lo recortes ni imprimas texto pegado a las barras.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Escálalo, no lo estires</h3>
<p>Cambia el tamaño del código de barras de forma proporcional. Si estiras solo el ancho, cambia la proporción entre barras finas y gruesas, y el código deja de leerse. Un EAN-13 mide 37 mm de ancho en su tamaño estándar.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Pruébalo antes de la tirada</h3>
<p>Imprime una copia y escanéala con el móvil antes de encargar mil. Negro sobre blanco es lo más seguro; las barras rojas son invisibles para muchos lectores láser.</p>
</article>

</div>

</section>

<section class="page-section">

## Escanea códigos de barras con el móvil

La app gratuita NFC.cool tiene un [escáner de códigos de barras](/es/features/barcode-scanner/) que lee EAN, UPC, Code 128, Code 39, ITF, Codabar, PDF417, Aztec, Data Matrix y más, uno tras otro en modo de lote para hacer inventario, y que puede buscar un número de producto por ti. ¿Necesitas un código que lleve un enlace? Usa el [generador de códigos QR](/es/tools/qr-code-generator/): está hecho para eso y te deja elegir los colores.

</section>

<section class="page-hero nfc-reader-cta">

## Escanea cualquier código de barras

Escanea códigos de barras y códigos QR, de uno en uno o una estantería entera seguida, en la app NFC.cool gratis.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-es&mt=8" class="landing-store-button is-apple" aria-label="Descargar en la App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descargar NFC.cool en la App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-es" class="landing-store-button is-google" aria-label="Consíguelo en Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Consigue NFC.cool en Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Preguntas frecuentes sobre el generador de códigos de barras</h2>

<details class="faq-item">
<summary>¿Qué tipos de códigos de barras puedo crear?</summary>
<p>90 en total: los códigos de comercio (EAN, UPC, ISBN, GS1 DataBar), los de envío (GS1-128, ITF-14, SSCC-18), los de uso general (Code 128, Code 39, Code 93, Codabar, 2 of 5 y más), códigos sanitarios, códigos 2D (QR Code, Data Matrix, PDF417, Aztec, MaxiCode, DotCode, Han Xin) y los códigos postales de EE. UU., Reino Unido, Países Bajos, Japón y Australia.</p>
</details>

<details class="faq-item">
<summary>¿Qué es un dígito de control?</summary>
<p>El último dígito de un número EAN, UPC o ITF-14. Se calcula a partir de los demás dígitos, para que el lector detecte si ha leído mal alguno. Escribe el número sin él y la herramienta lo añade; escríbelo con él y la herramienta lo comprueba.</p>
</details>

<details class="faq-item">
<summary>¿Puedo usar estos códigos de barras en productos que vendo?</summary>
<p>La imagen del código de barras es tuya y puedes usarla donde quieras. Lo que importa es el número: las tiendas y los marketplaces esperan un EAN o UPC registrado a nombre de tu empresa en GS1. Cuando tengas ese número, esta herramienta dibuja su código de barras.</p>
</details>

<details class="faq-item">
<summary>¿Cómo escribo datos GS1?</summary>
<p>Pon cada identificador de aplicación entre paréntesis, seguido de su valor: (01) para el número de producto, (10) para el lote, (17) para la fecha de caducidad, por ejemplo (01)09521234543213(10)ABC123. Los tipos GS1 muestran este formato como ejemplo.</p>
</details>

<details class="faq-item">
<summary>¿Uso Code 128 o Code 39?</summary>
<p>Code 128 para todo lo nuevo: admite minúsculas y símbolos, y es más compacto. Elige Code 39 solo cuando un sistema o un lector antiguo lo pida.</p>
</details>

<details class="faq-item">
<summary>¿Es gratis? ¿Se envían mis datos a algún sitio?</summary>
<p>Es gratis, sin cuenta y sin límite. El código de barras se dibuja en tu navegador, y nada de lo que escribes se sube ni se guarda.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bc.empty": "Escribe el número o el texto de tu código de barras, por ejemplo {example}",
"bc.ok": "Escanéalo una vez con el móvil antes de imprimir una tanda.",
"bc.err.check": "El dígito de control no coincide. Quita el último dígito y se añade el correcto automáticamente.",
"bc.err.tooLong": "Es demasiado largo para {format}. Acórtalo, o elige un tipo que admita más.",
"bc.err.gs1": "{format} admite datos GS1 con cada identificador de aplicación entre paréntesis, por ejemplo {example}",
"bc.err.format": "{format} no admite esto. Tiene este aspecto: {example}",
"bc.label": "{format}: {value}"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
