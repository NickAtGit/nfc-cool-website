---
title: "NFC-Geschenk erstellen: ein 3D-Geschenk auf einem NFC-Tag"
slug: "tools/nfc-gift-maker"
description: "Schreib eine Nachricht, wähle aus 18 Verpackungen und erhalte kostenlos einen Link, der sich als 3D-Geschenk öffnet. Schreib ihn auf einen NFC-Tag, und wer den Tag antippt, packt dein Geschenk aus. Ohne Anmeldung."
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# NFC-Geschenk erstellen

Schreib eine Nachricht, such dir eine Verpackung aus und erhalte einen Link, der sich als 3D-Geschenk öffnet. Kommt er auf einen NFC-Tag, zieht jeder, der den Tag antippt, an der Schleife und packt dein Geschenk aus. Es ist kostenlos und privat.

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">Verpackung</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Jeder Anlass</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Geburtstag</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Hochzeit</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Geburt</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Abschluss</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Danke</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Weihnachten</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Chanukka</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Mondneujahr</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Valentinstag</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ramadan</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Fest des Fastenbrechens</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ostern</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Muttertag</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Opferfest</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Vatertag</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Mawlid</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Diwali</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">Für (optional)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">Von (optional)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">Deine Nachricht</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="Alles Gute zum Geburtstag! Das Abendessen geht auf mich."></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">Link (optional)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">Ein Gutschein, ein Lied, ein Video oder ein Fotoalbum. Öffnet sich über einen Button unter deiner Nachricht.</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">Schreib eine Nachricht, um deinen Link zu erhalten.</p>
<div data-gift-ready hidden>
<div class="tool-label">Dein Geschenk-Link</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="Geschenk-Link kopieren">Kopieren</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>Vorschau</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## Jetzt ab auf den Tag

Lade die kostenlose NFC.cool App, füge deinen Link ein und schreib ihn auf einen NFC-Tag. Das dauert keine Minute.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-de&mt=8" class="landing-store-button is-apple" aria-label="Im App Store laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool im App Store laden" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-de" class="landing-store-button is-google" aria-label="Bei Google Play laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool bei Google Play laden" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>Du sitzt am Computer? Scanne den Code mit deinem Handy und mach dort mit demselben Geschenk weiter.</p>
</div>
-->

</section>

<section class="page-section">

## So kommt dein Geschenk auf einen NFC-Tag

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>NFC.cool App laden</h3>
<p>Lade sie auf das Handy, mit dem du den Tag beschreibst. Sie ist kostenlos für iPhone und Android.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>Link als Web Link einfügen</h3>
<p>Tippe in der App auf <strong>NFC schreiben</strong>, wähle <strong>Web Link</strong> und füge deinen Geschenk-Link ein.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>Handy an den Tag halten</h3>
<p>Starte das Schreiben und berühre den Tag mit dem Handy: beim iPhone mit der Oberkante, bei den meisten Android-Handys mit der Mitte der Rückseite. Tippe ihn danach einmal an und pack dein Geschenk selbst aus.</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Häufige Fragen zum NFC-Geschenk</h2>

<details class="faq-item">
<summary>Braucht die andere Person die App?</summary>
<p>Nein. Sie hält ihr Handy an den Tag, und das Geschenk öffnet sich im Browser. iPhones ab XS und XR lesen Tags von allein, ebenso Android-Handys mit eingeschaltetem NFC.</p>
</details>

<details class="faq-item">
<summary>Welchen NFC-Tag soll ich kaufen?</summary>
<p>Jeden leeren Sticker oder jede leere Karte mit NTAG213, NTAG215 oder NTAG216. Eine kurze Nachricht passt auf den kleinen NTAG213. Für eine lange Nachricht oder einen langen Link nimm einen NTAG215 oder NTAG216. Das Tool zeigt dir, auf welche dein Geschenk passt.</p>
</details>

<details class="faq-item">
<summary>Wer kann mein Geschenk lesen?</summary>
<p>Jeder, der den Tag antippt oder den Link hat. Das ganze Geschenk steckt im Link und liegt auf keinem Server, und nichts, was du hier eingibst, wird an mich gesendet. Passwörter und andere Geheimnisse gehören nicht hinein.</p>
</details>

<details class="faq-item">
<summary>Läuft das Geschenk ab?</summary>
<p>Nein. Das Geschenk ist auf dem Tag gespeichert und lässt sich beliebig oft öffnen. Zum Ändern erstellst du einen neuen Link und schreibst ihn auf denselben Tag, solange der nicht gesperrt ist.</p>
</details>

<details class="faq-item">
<summary>Kann ich ein Geschenk auch ohne Tag verschicken?</summary>
<p>Ja. Schick den Link in einer Nachricht, und er öffnet dasselbe 3D-Geschenk.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "Schreib eine Nachricht, um deinen Link zu erhalten.", "gift.fits": "Passt auf {tags}.", "gift.tooLong": "Zu lang für einen Tag. Kürze die Nachricht oder den Link.", "gift.insecure": "Geschenke öffnen nur sichere Links. Verwende eine Adresse, die mit https beginnt.", "gift.invalid": "Dieser Link sieht nicht richtig aus. Prüfe die Adresse.", "gift.copyFailed": "Dein Browser hat das Kopieren blockiert. Markiere den Link und kopiere ihn von Hand.", "gift.qr": "QR-Code, der dieses Geschenk auf deinem Handy öffnet"}</script>
<script type="module" src="/tools/tools.mjs"></script>
