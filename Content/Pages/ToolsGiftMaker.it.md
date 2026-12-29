---
title: "Crea un regalo NFC: un regalo 3D su un tag NFC"
slug: "tools/nfc-gift-maker"
description: "Scrivi un messaggio, scegli tra 18 confezioni e ottieni gratis un link che si apre come un regalo 3D. Scrivilo su un tag NFC: chi avvicina il telefono scarta il tuo regalo. Senza registrazione."
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# Crea un regalo NFC

Scrivi un messaggio, scegli una confezione e ottieni un link che si apre come un regalo 3D. Mettilo su un tag NFC: chi avvicina il telefono tira il fiocco e scarta il tuo regalo. È gratis e privato.

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">Confezione</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ogni occasione</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Compleanno</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Matrimonio</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Nascita</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Laurea</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Grazie</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Natale</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Hanukkah</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Capodanno lunare</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>San Valentino</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ramadan</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Eid al-Fitr</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Pasqua</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Festa della mamma</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Eid al-Adha</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Festa del papà</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Mawlid</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Diwali</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">Per (facoltativo)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">Da (facoltativo)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">Il tuo messaggio</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="Buon compleanno! La cena la offro io."></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">Link (facoltativo)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">Un buono, una canzone, un video o un album di foto. Si apre con un pulsante sotto il messaggio.</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">Scrivi un messaggio per ottenere il link.</p>
<div data-gift-ready hidden>
<div class="tool-label">Il link del tuo regalo</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="Copia il link del regalo">Copia</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>Anteprima</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## E ora, su un tag

Scarica l'app gratuita NFC.cool, incolla il link e scrivilo su un tag NFC. Ci vuole meno di un minuto.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-it&mt=8" class="landing-store-button is-apple" aria-label="Scarica dall'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Scarica NFC.cool dall'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-it" class="landing-store-button is-google" aria-label="Scarica su Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Scarica NFC.cool su Google Play" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>Sei al computer? Scansiona questo codice con il telefono per continuare lì con lo stesso regalo.</p>
</div>
-->

</section>

<section class="page-section">

## Come scrivere il regalo su un tag NFC

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>Scarica l'app NFC.cool</h3>
<p>Installala sul telefono con cui scriverai il tag. È gratis su iPhone e Android.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>Incolla il link come collegamento web</h3>
<p>Nell'app tocca <strong>Scrivi NFC</strong>, scegli <strong>Collegamento web</strong> e incolla il link del regalo.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>Avvicina il telefono al tag</h3>
<p>Avvia la scrittura e tocca il tag con il telefono: con il bordo superiore su iPhone, con il centro del retro su quasi tutti i telefoni Android. Poi avvicinalo ancora una volta per scartare il regalo di persona.</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Domande frequenti sui regali NFC</h2>

<details class="faq-item">
<summary>Chi riceve il regalo ha bisogno dell'app?</summary>
<p>No. Avvicina il telefono al tag e il regalo si apre nel browser. Gli iPhone dagli XS e XR in poi leggono i tag da soli, e così i telefoni Android con l'NFC attivo.</p>
</details>

<details class="faq-item">
<summary>Quale tag NFC conviene comprare?</summary>
<p>Qualsiasi adesivo o tessera vuota NTAG213, NTAG215 o NTAG216. Un messaggio breve entra nel piccolo NTAG213. Per un messaggio o un link lungo, scegli un NTAG215 o NTAG216. Lo strumento mostra su quali entra il tuo regalo.</p>
</details>

<details class="faq-item">
<summary>Chi può leggere il mio regalo?</summary>
<p>Chiunque avvicini il telefono al tag o abbia il link. Il regalo è tutto dentro il link, non su un server, e niente di quello che scrivi qui mi viene inviato. Non inserire password o altri segreti.</p>
</details>

<details class="faq-item">
<summary>Il regalo scade?</summary>
<p>No. Il regalo è salvato sul tag e si apre tutte le volte che vuoi. Per cambiarlo, crea un nuovo link e scrivilo sullo stesso tag, se non è bloccato.</p>
</details>

<details class="faq-item">
<summary>Posso mandare un regalo senza tag?</summary>
<p>Sì. Manda il link in un messaggio: apre lo stesso regalo 3D.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "Scrivi un messaggio per ottenere il link.", "gift.fits": "Adatto a {tags}.", "gift.tooLong": "Troppo lungo per un tag. Accorcia il messaggio o il link.", "gift.insecure": "I regali aprono solo link sicuri. Usa un indirizzo che inizia con https.", "gift.invalid": "Questo link non sembra corretto. Controlla l'indirizzo.", "gift.copyFailed": "Il browser ha bloccato la copia. Seleziona il link e copialo a mano.", "gift.qr": "Codice QR che apre questo regalo sul telefono"}</script>
<script type="module" src="/tools/tools.mjs"></script>
