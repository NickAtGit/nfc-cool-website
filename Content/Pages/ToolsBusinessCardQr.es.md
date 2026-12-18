---
title: "Generador de códigos QR para tarjetas de visita gratis (QR vCard)"
slug: "tools/business-card-qr-code-generator"
description: "Crea gratis un código QR vCard para tu tarjeta de visita. Quien lo escanea guarda tu nombre, teléfono, correo y empresa en sus contactos con un toque. Descárgalo en SVG o PNG, sin registro."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Generador de códigos QR para tarjetas de visita

Escribe tus datos y obtén un código QR que te guarda como contacto: quien lo escanea toca una vez y tu nombre, tu número y tu correo quedan en su móvil. Es gratis, no necesita registro y tus datos nunca salen de tu navegador.

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="Nombre" aria-label="Nombre" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="Apellidos" aria-label="Apellidos" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="Cargo" aria-label="Cargo" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Empresa" aria-label="Empresa" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="Móvil" aria-label="Teléfono móvil" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="Teléfono del trabajo" aria-label="Teléfono del trabajo"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="Correo electrónico" aria-label="Correo electrónico" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="Sitio web" aria-label="Sitio web" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">Dirección (opcional)</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="Calle" aria-label="Calle" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="Código postal" aria-label="Código postal" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="Ciudad" aria-label="Ciudad" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="País" aria-label="País" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Añade al menos un nombre o un apellido.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Descargar SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Descargar PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Cómo imprimirlo en tu tarjeta de visita

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>Usa el SVG para imprimir</h3>
<p>El SVG es un vector, así que se ve nítido a cualquier tamaño. Envíalo a tu imprenta o arrástralo a Canva, Illustrator o InDesign. El PNG, de 1200 píxeles de ancho, es para presentaciones, correos y la web.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>Imprímelo lo bastante grande</h3>
<p>Que mida al menos 2 cm de ancho, y 3 cm si rellenas muchos campos, porque cada campo extra hace el código más denso. Deja el borde blanco a su alrededor: los escáneres necesitan esa zona de silencio.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Escanéalo antes de imprimir</h3>
<p>Apunta la cámara del móvil a la pantalla y comprueba que te ofrece añadir un contacto con los datos correctos. Una prueba cuesta un segundo; una caja de tarjetas reimpresas cuesta mucho más.</p>
</article>

</div>

</section>

<section class="page-section">

## La pega de un código QR vCard

Un código QR vCard contiene tus datos en sí, así que nunca puede cambiar. Nuevo número, nuevo trabajo, nuevo correo: todas las tarjetas impresas se quedan desfasadas, y la única solución es reimprimir. La <a href="/es/tools/business-card-cost-calculator/">calculadora de costes de tarjetas de visita</a> muestra cuánto suman esas reimpresiones para un equipo.

Por eso creé otro tipo de tarjeta. Con mi app **NFC.cool Business Card**, tu código QR y tu tarjeta NFC apuntan a tu tarjeta digital en lugar de llevar una copia. Cuando algo cambia, editas la tarjeta una vez, y cada código QR y cada etiqueta que hayas repartido muestra los datos nuevos. La gente sigue guardándote en sus contactos con un toque, y el plan gratis lo incluye.

<div class="tap-cta-buttons">
<a href="/es/business-card/" class="landing-cta-button">Ver la app Business Card</a>
<a href="/es/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">¿NFC o código QR?</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## Un código QR que nunca se queda desfasado

Crea gratis tu tarjeta de visita digital en iPhone o Android. Compártela con un código QR, un toque NFC o un enlace, y cámbiala cuando quieras.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-es&mt=8" class="landing-store-button is-apple" aria-label="Descargar en la App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descargar NFC.cool Business Card en la App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-es" class="landing-store-button is-google" aria-label="Consíguelo en Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Consigue NFC.cool Business Card en Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Preguntas frecuentes sobre el código QR para tarjetas de visita</h2>

<details class="faq-item">
<summary>¿Qué pasa cuando alguien escanea el código QR?</summary>
<p>La app de cámara de iPhone y Android reconoce la tarjeta de contacto y ofrece añadirla. Un toque, y tu nombre, tus números de teléfono, tu correo, tu empresa y tu sitio web quedan guardados en sus contactos. No hace falta ninguna app ni conexión a internet.</p>
</details>

<details class="faq-item">
<summary>¿El código QR caduca?</summary>
<p>No. Tus datos están dentro del propio código, así que funciona para siempre, sin cuenta y sin ningún servidor detrás. La otra cara es que no se puede actualizar: si tus datos cambian, creas uno nuevo.</p>
</details>

<details class="faq-item">
<summary>¿Qué formato debo descargar?</summary>
<p>SVG para todo lo impreso, porque es un vector y se ve nítido a cualquier tamaño. PNG para presentaciones, correos y sitios web.</p>
</details>

<details class="faq-item">
<summary>¿Puedo poner mi logo en el código QR?</summary>
<p>En este no: mantiene el código sencillo para que se pueda escanear desde una tarjeta pequeña. Una <a href="/es/business-card/">tarjeta de visita digital</a> muestra tu logo y tus colores cuando alguien la abre, y su código QR sigue siendo pequeño porque solo contiene un enlace.</p>
</details>

<details class="faq-item">
<summary>¿De verdad es gratis?</summary>
<p>Sí, sin registro, sin marca de agua y sin límite. El código se crea en tu navegador y tus datos nunca se suben a ningún sitio.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"qr.empty": "Añade al menos un nombre o un apellido.",
"qr.size": "{b} bytes de datos, un código QR de {m} x {m}.",
"qr.dense": "Este código es denso. Imprímelo con al menos 3 cm de ancho, o quita la dirección y la nota.",
"qr.label": "Código QR que guarda a {name} como contacto",
"qr.tooLong": "Es demasiado para un solo código QR. Acórtalo, o ponlo en una página web y crea un código para su enlace."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
