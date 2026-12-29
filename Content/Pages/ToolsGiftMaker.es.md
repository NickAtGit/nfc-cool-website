---
title: "Creador de regalos NFC: un regalo 3D en una etiqueta NFC"
slug: "tools/nfc-gift-maker"
description: "Escribe un mensaje, elige entre 18 envoltorios y consigue gratis un enlace que se abre como un regalo 3D. Grábalo en una etiqueta NFC y quien la toque desenvolverá tu regalo. Sin registro."
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# Creador de regalos NFC

Escribe un mensaje, elige un envoltorio y consigue un enlace que se abre como un regalo 3D. Grábalo en una etiqueta NFC y quien la toque tirará del lazo y desenvolverá tu regalo. Es gratis y privado.

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">Envoltorio</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Cualquier ocasión</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Cumpleaños</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Boda</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Nacimiento</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Graduación</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Gracias</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Navidad</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Janucá</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Año Nuevo Lunar</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>San Valentín</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ramadán</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Eid al-Fitr</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Pascua</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Día de la Madre</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Eid al-Adha</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Día del Padre</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Mawlid</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Diwali</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">Para (opcional)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">De (opcional)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">Tu mensaje</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="¡Feliz cumpleaños! La cena corre de mi cuenta."></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">Enlace (opcional)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">Un vale, una canción, un vídeo o un álbum de fotos. Se abre con un botón debajo de tu mensaje.</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">Escribe un mensaje para obtener tu enlace.</p>
<div data-gift-ready hidden>
<div class="tool-label">El enlace de tu regalo</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="Copiar el enlace del regalo">Copiar</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>Vista previa</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## Ahora, grábalo en una etiqueta

Descarga la app NFC.cool gratis, pega tu enlace y grábalo en una etiqueta NFC. Se tarda menos de un minuto.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-es&mt=8" class="landing-store-button is-apple" aria-label="Descargar en la App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descargar NFC.cool en la App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-es" class="landing-store-button is-google" aria-label="Consíguelo en Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Consigue NFC.cool en Google Play" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>¿Estás en un ordenador? Escanea este código con el móvil para seguir allí con el mismo regalo.</p>
</div>
-->

</section>

<section class="page-section">

## Cómo grabar tu regalo en una etiqueta NFC

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>Consigue la app NFC.cool</h3>
<p>Descárgala en el móvil con el que vas a grabar la etiqueta. Es gratis en iPhone y Android.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>Pega el enlace como enlace web</h3>
<p>En la app, toca <strong>Escribir NFC</strong>, elige <strong>Enlace web</strong> y pega el enlace de tu regalo.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>Acerca el móvil a la etiqueta</h3>
<p>Empieza a grabar y toca la etiqueta con el móvil: con el borde superior en el iPhone, con el centro de la parte trasera en la mayoría de los Android. Después tócala una vez para desenvolverlo tú.</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Preguntas frecuentes sobre regalos NFC</h2>

<details class="faq-item">
<summary>¿La otra persona necesita la app?</summary>
<p>No. Acerca su móvil a la etiqueta y el regalo se abre en el navegador. Los iPhone a partir del XS y el XR leen etiquetas por sí solos, igual que los móviles Android con el NFC activado.</p>
</details>

<details class="faq-item">
<summary>¿Qué etiqueta NFC debo comprar?</summary>
<p>Cualquier pegatina o tarjeta vacía NTAG213, NTAG215 o NTAG216. Un mensaje corto cabe en la pequeña NTAG213. Para un mensaje o un enlace largo, elige una NTAG215 o NTAG216. La herramienta te muestra en cuáles cabe tu regalo.</p>
</details>

<details class="faq-item">
<summary>¿Quién puede leer mi regalo?</summary>
<p>Cualquiera que toque la etiqueta o tenga el enlace. Todo el regalo está dentro del enlace, no en un servidor, y nada de lo que escribes aquí se me envía. No incluyas contraseñas ni otros secretos.</p>
</details>

<details class="faq-item">
<summary>¿El regalo caduca?</summary>
<p>No. El regalo se guarda en la etiqueta y se abre todas las veces que quieras. Para cambiarlo, crea un enlace nuevo y grábalo en la misma etiqueta, siempre que no esté bloqueada.</p>
</details>

<details class="faq-item">
<summary>¿Puedo enviar un regalo sin etiqueta?</summary>
<p>Sí. Envía el enlace en un mensaje y se abrirá el mismo regalo 3D.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "Escribe un mensaje para obtener tu enlace.", "gift.fits": "Cabe en {tags}.", "gift.tooLong": "Demasiado largo para una etiqueta. Acorta el mensaje o el enlace.", "gift.insecure": "Los regalos solo abren enlaces seguros. Usa una dirección que empiece por https.", "gift.invalid": "Este enlace no parece correcto. Revisa la dirección.", "gift.copyFailed": "Tu navegador ha bloqueado la copia. Selecciona el enlace y cópialo a mano.", "gift.qr": "Código QR que abre este regalo en tu móvil"}</script>
<script type="module" src="/tools/tools.mjs"></script>
