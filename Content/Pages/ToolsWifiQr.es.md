---
title: "Generador de códigos QR de Wi-Fi gratis: comparte tu Wi-Fi sin dar la contraseña"
slug: "tools/wifi-qr-code-generator"
description: "Crea gratis un código QR que conecta a tu red Wi-Fi con un solo escaneo, en iPhone y Android. Sin escribir la contraseña. Descárgalo en SVG o PNG para imprimirlo para tu casa, tu cafetería o tu oficina."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Generador de códigos QR de Wi-Fi

Escribe el nombre de tu red y la contraseña y obtén un código QR que tus invitados escanean con la cámara para conectarse, sin escribir nada y sin tener que deletrear la contraseña. Es gratis, y la contraseña nunca sale de tu navegador.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">Nombre de la red (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">Contraseña</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="Contraseña" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">Seguridad</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA, WPA2 o WPA3 (la mayoría de las redes)</option>
<option value="wep">WEP (routers antiguos)</option>
<option value="open">Ninguna (red abierta)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> La red está oculta</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Escribe el nombre de tu red Wi-Fi.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Descargar SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Descargar PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Cómo se conectan tus invitados

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>Apuntan con la cámara</h3>
<p>En iPhone y en Android, la app de cámara integrada reconoce un código de Wi-Fi. No hace falta ninguna app más.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>Tocan para conectarse</h3>
<p>El móvil muestra el nombre de la red y un botón para conectarse. Un toque y ya están en línea, sin ver ni escribir nunca la contraseña.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>Imprímelo donde la gente pregunta</h3>
<p>Junto al router, en la nevera, en la mesa de una cafetería o en una sala de reuniones. Usa el SVG para imprimir: se ve nítido a cualquier tamaño.</p>
</article>

</div>

</section>

<section class="page-section">

## Aún más rápido: una etiqueta NFC de Wi-Fi

Un código QR necesita la cámara. Una etiqueta NFC solo necesita un toque: los móviles Android ofrecen conectarse a la red en cuanto la tocan. Pon una pegatina junto al código QR y cada invitado podrá elegir la forma que funcione en su móvil. Una red doméstica típica ocupa unos 100 bytes, así que basta con la pequeña NTAG213; la [calculadora de tamaño de etiquetas](/es/tools/nfc-tag-size-calculator/) te lo dice para la tuya.

La app NFC.cool gratis [graba redes Wi-Fi en etiquetas NFC](/es/features/nfc-reader-writer/) en iPhone y Android, y su [estudio de códigos QR](/es/features/qr-scanner/) convierte este código en uno con tus colores y tu logo en el centro. En Android también puedes grabar una etiqueta de Wi-Fi directamente en Chrome con mi [lector NFC online](/es/online-nfc-reader/).

</section>

<section class="page-hero nfc-reader-cta">

## Wi-Fi con un toque o con un escaneo

Graba tu Wi-Fi en una etiqueta NFC o diseña un código QR con tu logo y tus colores en la app NFC.cool gratis.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-es&mt=8" class="landing-store-button is-apple" aria-label="Descargar en la App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descargar NFC.cool en la App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-es" class="landing-store-button is-google" aria-label="Consíguelo en Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Consigue NFC.cool en Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Preguntas frecuentes sobre el código QR de Wi-Fi</h2>

<details class="faq-item">
<summary>¿Los códigos QR de Wi-Fi funcionan en iPhone?</summary>
<p>Sí. La cámara del iPhone lee códigos QR de Wi-Fi desde iOS 11, y los móviles Android los leen con la cámara o con Google Lens. Tus invitados apuntan con la cámara y tocan para conectarse.</p>
</details>

<details class="faq-item">
<summary>¿Es seguro poner mi contraseña de Wi-Fi en un código QR?</summary>
<p>El código guarda la contraseña como texto plano, así que cualquiera que lo escanee puede conectarse, igual que cualquiera que lea una contraseña apuntada en una nota. Ponlo donde pondrías la nota, y usa una red de invitados para las visitas si tu router la tiene.</p>
</details>

<details class="faq-item">
<summary>¿Qué pasa si cambio la contraseña de mi Wi-Fi?</summary>
<p>El código antiguo deja de funcionar, porque la contraseña está dentro. Crea aquí un código nuevo y vuelve a imprimirlo. Una <a href="/es/blog/nfc-tags-beginners-guide/">etiqueta NFC</a> se puede volver a grabar en lugar de reimprimirla.</p>
</details>

<details class="faq-item">
<summary>¿Se envía mi contraseña a algún sitio?</summary>
<p>No. El código se crea en tu navegador, y nada de lo que escribes se sube ni se guarda.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"wifi.empty": "Escribe el nombre de tu red Wi-Fi.",
"wifi.label": "Código QR que conecta a la red Wi-Fi {ssid}",
"qr.size": "{b} bytes de datos, un código QR de {m} x {m}.",
"qr.dense": "Este código es denso. Imprímelo con al menos 3 cm de ancho, o quita la dirección y la nota.",
"qr.tooLong": "Es demasiado para un solo código QR. Acórtalo, o ponlo en una página web y crea un código para su enlace."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
