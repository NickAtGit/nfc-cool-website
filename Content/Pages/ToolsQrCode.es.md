---
title: "Generador de códigos QR gratis: sin registro y sin caducidad"
slug: "tools/qr-code-generator"
description: "Crea gratis un código QR para cualquier enlace o texto, con tus colores, y descárgalo en SVG o PNG. Sin registro, sin rastreo, y el código nunca caduca porque apunta directamente a tu enlace."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Generador de códigos QR

Pega un enlace o escribe un texto y obtén al momento un código QR para imprimir o compartir. Es gratis, no necesita cuenta y el código funciona para siempre: guarda tu enlace tal cual, no una redirección a través del servidor de otra persona.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">Enlace o texto</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">Corrección de errores</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">Baja: el código más pequeño, para pantallas</option>
<option value="M" selected>Media: válida para casi cualquier impresión</option>
<option value="Q">Alta: para superficies rugosas y exteriores</option>
<option value="H">Máxima: resiste arañazos y suciedad</option>
</select>
<p class="tool-fieldset-title">Color del código</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="Color del código"/></div>
<p class="tool-fieldset-title">Color de fondo</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="Color de fondo"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Escribe un enlace o un texto.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Descargar SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Descargar PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Un código que se escanea siempre

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>Usa un enlace corto</h3>
<p>Cada carácter añade puntos. Un enlace corto da un código con módulos grandes, que el móvil lee desde más lejos y con poca luz.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>Oscuro sobre claro</h3>
<p>Vale cualquier color si el código es claramente más oscuro que el fondo. Un código claro sobre fondo oscuro confunde a muchos lectores, así que la herramienta te avisa.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Imprímelo con tamaño suficiente</h3>
<p>Unos 2 cm es lo mínimo para un código que se lee con el brazo extendido; suma 1 cm por cada 10 cm de distancia de lectura. El SVG se mantiene nítido a cualquier tamaño.</p>
</article>

</div>

</section>

<section class="page-section">

## Por qué este código nunca caduca

Muchas webs de códigos QR crean un código "dinámico": el código guarda su enlace corto, que redirige al tuyo. Así pueden contar los escaneos, y también desactivar tu código cuando termina una prueba o vence una suscripción. Por eso han dejado de funcionar cartas de restaurante, folletos y envases ya impresos.

El código que creas aquí es estático. Guarda tu enlace o tu texto tal cual, así que funciona sin esta web, sin cuenta y sin mí. La contrapartida: para cambiar adónde lleva, creas un código nuevo. Si quieres poder cambiar más adelante el destino de un código impreso, haz que apunte a una página que controles y cambia esa página.

¿Quieres el código con los colores de tu marca y tu logo en el centro? El [QR Code Studio](/es/features/qr-scanner/) de la app gratuita NFC.cool lo hace, y la app también escanea cualquier tipo de código QR y de [código de barras](/es/tools/barcode-generator/). Para el Wi-Fi y los datos de contacto hay herramientas específicas: el [generador de códigos QR de Wi-Fi](/es/tools/wifi-qr-code-generator/) y el [generador de códigos QR para tarjetas de visita](/es/tools/business-card-qr-code-generator/). O sáltate la cámara: una [etiqueta NFC](/es/blog/nfc-tags-beginners-guide/) abre el mismo enlace con solo acercar el móvil.

</section>

<section class="page-hero nfc-reader-cta">

## Escanea y diseña códigos QR

Escanea cualquier código QR o de barras y diseña códigos con tu logo y tus colores en la app NFC.cool gratis.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-es&mt=8" class="landing-store-button is-apple" aria-label="Descargar en la App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descargar NFC.cool en la App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-es" class="landing-store-button is-google" aria-label="Consíguelo en Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Consigue NFC.cool en Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Preguntas frecuentes sobre el generador de códigos QR</h2>

<details class="faq-item">
<summary>¿De verdad es gratis este generador de códigos QR?</summary>
<p>Sí. No hay cuenta, ni marca de agua, ni límite de códigos, ni plan de pago. Los códigos son tuyos y puedes usarlos donde quieras, también en productos que vendes.</p>
</details>

<details class="faq-item">
<summary>¿Caducan los códigos QR?</summary>
<p>No. El código guarda tu enlace o tu texto directamente, sin ninguna redirección en medio, así que funciona mientras funcione el enlace al que apunta.</p>
</details>

<details class="faq-item">
<summary>¿Puedo cambiar el enlace después de imprimir el código?</summary>
<p>En el código no: un código estático guarda el enlace con el que se creó. Si crees que el destino puede cambiar, crea el código para una página de tu propia web y actualiza esa página cuando lo necesites.</p>
</details>

<details class="faq-item">
<summary>¿Qué nivel de corrección de errores elijo?</summary>
<p>Media sirve para casi cualquier impresión. Elige Alta o Máxima para códigos en superficies rugosas, en exteriores o con un logo impreso en el centro; a cambio, el código se vuelve más denso. Baja da el código más pequeño y basta en una pantalla.</p>
</details>

<details class="faq-item">
<summary>¿SVG o PNG?</summary>
<p>SVG para imprenta y programas de diseño, porque se mantiene nítido a cualquier tamaño. PNG para documentos, presentaciones, mensajes y cualquier sitio que pida una imagen; mide 1200 píxeles de ancho.</p>
</details>

<details class="faq-item">
<summary>¿Ves lo que pongo en el código?</summary>
<p>No. El código se crea en tu navegador, y nada de lo que escribes se sube, se guarda ni se cuenta.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"qrgen.empty": "Escribe un enlace o un texto.",
"qrgen.link": "Abre {url} al escanearlo.",
"qrgen.text": "Muestra este texto al escanearlo.",
"qrgen.dense": "Este código es denso. Imprímelo con al menos 3 cm de ancho, o usa un enlace más corto.",
"qrgen.low": "Estos dos colores se parecen demasiado: algunas cámaras no leerán el código. Oscurece el código o aclara el fondo.",
"qrgen.inverted": "Muchos móviles no escanean un código claro sobre fondo oscuro. Intercambia los dos colores.",
"qrgen.label": "Código QR: {text}",
"qr.size": "{b} bytes de datos, un código QR de {m} x {m}.",
"qr.tooLong": "Es demasiado para un solo código QR. Acórtalo, o ponlo en una página web y crea un código para su enlace."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
