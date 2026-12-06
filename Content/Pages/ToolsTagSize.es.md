---
title: "Calculadora de tamaño de etiquetas NFC: ¿qué etiqueta NFC necesito?"
slug: "tools/nfc-tag-size-calculator"
description: "Calculadora gratis de memoria para etiquetas NFC. Escribe un enlace, un texto, un contacto o una red Wi-Fi y mira su tamaño NDEF exacto en bytes, y si cabe en una NTAG213, NTAG215, NTAG216 u otro chip."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Calculadora de tamaño de etiquetas NFC

¿Tu enlace cabe en una NTAG213 o necesitas una NTAG215? Escribe lo que quieres poner en la etiqueta y contaré los bytes exactos que graba un móvil, sobre incluido, y te mostraré todas las etiquetas en las que cabe.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">Qué va en la etiqueta</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">Enlace</option>
<option value="text">Texto</option>
<option value="contact">Tarjeta de contacto (vCard)</option>
<option value="wifi">Red Wi-Fi</option>
<option value="phone">Número de teléfono</option>
<option value="email">Correo electrónico</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="Enlace"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="Tu texto aquí" aria-label="Texto"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="Nombre completo" aria-label="Nombre del contacto"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Teléfono (opcional)" aria-label="Teléfono, opcional"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Correo electrónico (opcional)" aria-label="Correo electrónico, opcional"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Empresa (opcional)" aria-label="Empresa, opcional"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="Sitio web (opcional)" aria-label="Sitio web, opcional"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="Nombre de la red (SSID)" aria-label="Nombre de la red Wi-Fi"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="Contraseña" aria-label="Contraseña Wi-Fi"/>
<select class="nfc-reader-select" data-k="security" aria-label="Seguridad Wi-Fi">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">Abierta (sin contraseña)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Número de teléfono" aria-label="Número de teléfono"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Dirección de correo electrónico" aria-label="Dirección de correo electrónico"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="Asunto (opcional)" aria-label="Asunto del correo, opcional"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>bytes</small></p>
<p class="tool-result-note" data-ts-summary>El mensaje NDEF de este enlace ocupa 20 bytes. Cabe en todas las etiquetas de la tabla de abajo.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>Bytes a grabar (TLV de Tipo 2, hex)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/es/tools/ndef-decoder/" hidden>Abrir estos bytes en el decodificador NDEF</a></details>
</div>
</div>

</section>

<section class="page-section">

## Cuánto cabe en cada etiqueta NFC

Estas son las cifras que usa la calculadora, para un solo enlace que empieza por `https://`. El área NDEF es lo que ofrece el capability container del chip; el sobre que rodea tu mensaje (la cabecera TLV y su marcador de fin, o una longitud de dos bytes en los chips de Tipo 4) sale de ahí.

<div class="table-scroll">

| Etiqueta | Área NDEF | Caracteres del enlace después de https:// | Funciona en iPhone |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48 bytes | 40 | sí |
| NTAG212 | 128 bytes | 115 | sí |
| Ultralight EV1 128 B | 128 bytes | 120 | sí |
| ICODE SLIX | 108 bytes | 100 | sí |
| NTAG213 | 144 bytes | 131 | sí |
| NTAG 424 DNA | archivo NDEF de 256 bytes | 249 | sí |
| ICODE SLIX2 | 312 bytes | 299 | sí |
| NTAG215 | 496 bytes | 483 | sí |
| NTAG216 | 872 bytes | 859 | sí |
| DESFire EV3 2K | hasta 2048 bytes | hasta 2038 | sí |

</div>

Las tres que encontrarás en casi cualquier tienda son la NTAG213, la NTAG215 y la NTAG216. Mi versión corta: una NTAG213 para un enlace, una NTAG215 para una tarjeta de contacto, y una NTAG216 solo cuando una vCard grande o un texto largo tiene que vivir en la propia etiqueta. Las que yo compro están en mi página de [etiquetas NFC recomendadas](/es/affiliate-links/), y si quieres profundizar, cada chip está explicado en mi [guía definitiva de etiquetas NFC](/es/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-section">

## Cómo cuento los bytes

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>El registro</h3>
<p>Tu contenido se convierte en un registro NDEF: un byte de flags, la longitud del tipo, la longitud del payload y el tipo, y después el payload. Un enlace se acorta por el camino: <code>https://</code> se convierte en un único byte de prefijo.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>El sobre</h3>
<p>En las etiquetas NTAG, Ultralight e ICODE el mensaje va dentro de un TLV: un byte para el tipo, un byte de longitud (tres a partir de 255 bytes) y un marcador de fin. Una NTAG213 o NTAG212 de fábrica también conserva un Lock Control TLV de 5 bytes.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>El veredicto</h3>
<p>Si el mensaje más su sobre caben en el área NDEF del chip, cabe. Son las mismas reglas que usa mi app NFC.cool cuando graba una etiqueta, así que los números coinciden con lo que pasa en una de verdad.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Grábalo en una etiqueta

¿Ya tienes la etiqueta adecuada? La app NFC.cool gratis <a href="/es/features/nfc-reader-writer/">graba más de 25 tipos de datos</a>, de enlaces y contactos a redes Wi-Fi, en iPhone y Android, y te dice el chip exacto y la memoria libre de cualquier etiqueta que acerques al móvil.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-es&mt=8" class="landing-store-button is-apple" aria-label="Descargar en la App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descargar NFC.cool en la App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-es" class="landing-store-button is-google" aria-label="Consíguelo en Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Consigue NFC.cool en Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Preguntas frecuentes sobre el tamaño de las etiquetas NFC</h2>

<details class="faq-item">
<summary>¿Cuántos caracteres caben en una NTAG213?</summary>
<p>131 caracteres de enlace después de https:// en una NTAG213 de fábrica. El chip tiene 144 bytes de memoria de usuario, y el Lock Control TLV de fábrica, el sobre NDEF, la cabecera del registro y el byte de prefijo se llevan 13 de ellos. Con texto plano caben algunos menos, porque un registro de texto también guarda su código de idioma.</p>
</details>

<details class="faq-item">
<summary>¿Cabe una vCard en una NTAG213?</summary>
<p>Normalmente no. Un contacto con nombre, teléfono, correo y sitio web ocupa unos 130 bytes de vCard, y con la cabecera del registro y el sobre se pasa de una NTAG213 por unos 9 bytes, así que necesitarías una NTAG215 o NTAG216. Una vCard sin más es muy limitada incluso cuando cabe: un iPhone no abre por sí solo los datos vCard de una etiqueta, solo con una app preparada para leerlos (<a href="/es/blog/vcard-nfc-iphone-not-working/">aquí explico por qué</a>), no hay sitio para una foto ni un logo, y cada cargo o número nuevo obliga a volver a grabar la etiqueta. Por eso creé <a href="/es/business-card/">NFC.cool Business Card</a>: pone un enlace corto a tu tarjeta en cualquier etiqueta, también en una NTAG213. Se abre en iPhone y Android sin app, cambias tus datos cuando quieras sin tocar la etiqueta, y las personas que conoces pueden enviarte sus datos de vuelta.</p>
</details>

<details class="faq-item">
<summary>¿Por qué mi app muestra menos memoria que la hoja de datos del chip?</summary>
<p>Las hojas de datos indican la memoria total, que incluye el número de serie, los bits de bloqueo y las páginas de configuración. Lo que puedes usar es el área NDEF, y en la NTAG215 y la NTAG216 el propio capability container de NXP declara 496 y 872 bytes, algo menos que su memoria de usuario. Las apps que muestran la cifra más pequeña tienen razón.</p>
</details>

<details class="faq-item">
<summary>¿Es mejor un enlace más corto?</summary>
<p>Sí. Un enlace corto cabe en las etiquetas más pequeñas y baratas, y se lee más rápido. Si tu enlace es largo, un acortador de enlaces o una página en tu propio dominio lo mantiene dentro de una NTAG213.</p>
</details>

<details class="faq-item">
<summary>¿Esta calculadora es gratis?</summary>
<p>Totalmente gratis y sin registro. Funciona en tu navegador, así que lo que escribes nunca sale de tu dispositivo.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bytes": "bytes",
"fits": "Cabe, quedan {n} bytes libres",
"fitsExact": "Cabe justo",
"tooBig": "Se pasa por {n} bytes",
"smallest": "Elige una {chip}: la más pequeña de las etiquetas habituales en la que cabe.",
"smallestRare": "Demasiado grande para las habituales NTAG213, 215 y 216. El chip más pequeño en el que cabe es el {chip}.",
"noneFits": "Es demasiado grande para todas las etiquetas de aquí. Pon el contenido en una página web y graba su enlace.",
"empty": "Escribe algo para ver su tamaño.",
"common": "habitual"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
