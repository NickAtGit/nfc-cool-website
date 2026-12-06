---
title: "Decodificador NDEF: decodifica online los bytes de una etiqueta NFC"
slug: "tools/ndef-decoder"
description: "Decodificador y analizador NDEF online gratis. Pega el hex de una etiqueta NFC, un volcado de memoria o un bloque TLV y mira cada registro: enlaces, texto, vCards, Wi-Fi, smart posters, flags y prefijos."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Decodificador NDEF

Pega los bytes en bruto de una etiqueta NFC y desmontaré el mensaje NDEF por ti: cada registro, su tipo, sus flags y lo que dice. Acepta un mensaje sin más, un bloque TLV, un volcado de memoria de una NTAG desde la página 0, un volcado ICODE o un archivo NDEF de Tipo 4.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">Bytes de tu etiqueta, en hex</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">Probar un ejemplo</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## Lo que entiende el decodificador

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>Todos los tipos de registro</h3>
<p>Enlaces con su prefijo URI expandido, texto con su idioma, contactos vCard, credenciales Wi-Fi, smart posters con sus registros internos, registros de app Android, tipos MIME y tipos externos.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Lo que hayas copiado</h3>
<p>Espacios, dos puntos, comas, saltos de línea y prefijos <code>0x</code>: todo vale. Encuentro el mensaje yo solo: al principio, dentro de un TLV, después del capability container de una NTAG en el byte 12 o detrás de la longitud de un archivo de Tipo 4.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Los bits de la cabecera</h3>
<p>Cada registro muestra su byte de flags con MB, ME, CF, SR e IL desglosados, su type name format, la longitud de su payload y sus bytes en bruto, para que puedas comprobar un codificador byte a byte.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Qué etiqueta necesita</h3>
<p>Después de decodificar te digo el chip habitual más pequeño en el que cabe el mensaje. La <a href="/es/tools/nfc-tag-size-calculator/">calculadora de tamaño de etiquetas</a> va en sentido contrario: construye los bytes por ti.</p>
</article>

</div>

</section>

<section class="page-section">

## Leer un registro NDEF a mano

Toma el ejemplo de NXP de su propia hoja de datos, `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`:

<div class="table-scroll">

| Bytes | Campo | Significado |
| --- | --- | --- |
| D1 | flags | 1101 0001: inicio de mensaje (MB), fin de mensaje (ME), registro corto (SR), type name format 1 (well-known) |
| 01 | longitud del tipo | el tipo ocupa 1 byte |
| 0C | longitud del payload | tras el tipo vienen 12 bytes de payload |
| 55 | tipo | "U", un registro URI |
| 01 | prefijo URI | el código 01 equivale a http://www. |
| 6E 78 70 ... 66 63 | resto del URI | nxp.com/nfc |

</div>

Todo junto, la etiqueta abre `http://www.nxp.com/nfc`. La lista completa de códigos de prefijo y los demás tipos de registro están en mi [guía definitiva de etiquetas NFC](/es/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-hero nfc-reader-cta">

## Saca los bytes de una etiqueta

La <a href="/es/features/nfc-reader-writer/">app NFC.cool</a> gratis lee cualquier etiqueta y muestra sus registros, y en iPhone y Android puede volcar la memoria en bruto del chip para que la pegues aquí. En Android, mi <a href="/es/online-nfc-reader/">lector NFC online</a> muestra los registros de una etiqueta en el navegador.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-es&mt=8" class="landing-store-button is-apple" aria-label="Descargar en la App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descargar NFC.cool en la App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-es" class="landing-store-button is-google" aria-label="Consíguelo en Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Consigue NFC.cool en Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Preguntas frecuentes sobre el decodificador NDEF</h2>

<details class="faq-item">
<summary>¿Qué es NDEF?</summary>
<p>NDEF, el NFC Data Exchange Format, es el sobre que usan los móviles para guardar datos en <a href="/es/blog/nfc-tags-beginners-guide/">etiquetas NFC</a>. Un mensaje contiene uno o más registros, y cada registro tiene un tipo (un enlace, un texto, un contacto) y un payload.</p>
</details>

<details class="faq-item">
<summary>¿Puedo pegar un volcado de memoria completo?</summary>
<p>Sí. En las etiquetas NTAG y Ultralight, pega el volcado desde la página 0: encuentro el capability container en el byte 12 y leo los TLV que vienen después. Los volcados ICODE que empiezan por el capability container también funcionan.</p>
</details>

<details class="faq-item">
<summary>¿Por qué dice que no ha encontrado ningún mensaje NDEF?</summary>
<p>Puede que los bytes vengan de una etiqueta que nunca se formateó para NDEF, de un sector MIFARE Classic con sus claves o de la mitad de un mensaje. Prueba a pegar desde el primer byte de la memoria de usuario, o desde la página 0 del volcado.</p>
</details>

<details class="faq-item">
<summary>¿Se suben mis bytes a algún sitio?</summary>
<p>No. El decodificador funciona en tu navegador. Lo que pegas nunca sale de tu dispositivo.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bytes": "bytes",
"common": "habitual",
"decode.source.message": "Leído como un mensaje NDEF sin más.",
"decode.source.tlv": "He encontrado el mensaje NDEF dentro de un bloque TLV (03 ...).",
"decode.source.type2Dump": "Leído como un volcado de memoria de Tipo 2 (NTAG, Ultralight) desde la página 0.",
"decode.source.type5Dump": "Leído como un volcado de memoria de Tipo 5 (ICODE, ST25DV) desde el capability container.",
"decode.source.type4File": "Leído como un archivo NDEF de Tipo 4 con su longitud de dos bytes.",
"decode.err.empty": "Pega los bytes de tu etiqueta en hex.",
"decode.err.notHex": "Eso no es hex. Usa solo 0-9 y A-F; los espacios, los dos puntos y 0x no molestan.",
"decode.err.odd": "Falta un dígito: el hex va por parejas.",
"decode.err.noNdef": "No he encontrado ningún mensaje NDEF en estos bytes.",
"decode.err.truncated": "El mensaje se corta antes de tiempo: su cabecera promete más bytes de los que has pegado.",
"decode.err.invalid": "Estos bytes no forman un mensaje NDEF válido.",
"decode.empty": "La etiqueta está formateada para NDEF, pero no contiene ningún registro.",
"decode.records": "{n} registros, {b} bytes en total.",
"decode.record1": "1 registro, {b} bytes en total.",
"decode.fit": "Este mensaje cabe en una {chip}, la más pequeña de las etiquetas habituales en la que cabe.",
"decode.fitRare": "Este mensaje es demasiado grande para las etiquetas habituales; el chip más pequeño en el que cabe es el {chip}.",
"decode.record": "Registro {n}",
"kind.uri": "Enlace",
"kind.phone": "Teléfono",
"kind.email": "Correo electrónico",
"kind.sms": "SMS",
"kind.location": "Ubicación",
"kind.text": "Texto",
"kind.vcard": "Tarjeta de contacto",
"kind.wifi": "Red Wi-Fi",
"kind.smartPoster": "Smart Poster",
"kind.androidApp": "App Android",
"kind.mime": "Datos MIME",
"kind.external": "Tipo externo",
"kind.empty": "Registro vacío",
"kind.chunk": "Registro fragmentado",
"kind.unknown": "Registro desconocido",
"field.tnf": "Type name format",
"field.type": "Tipo",
"field.id": "ID del registro",
"field.payload": "Payload",
"field.flags": "Flags",
"field.lang": "Idioma",
"field.encoding": "Codificación",
"field.prefix": "Prefijo URI",
"field.ssid": "Red",
"field.auth": "Seguridad",
"field.key": "Contraseña",
"field.name": "Nombre",
"field.raw": "Bytes en bruto",
"field.offset": "Offset",
"value.binary": "(datos binarios, mira los bytes en bruto)",
"value.none": "(ninguno)"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
