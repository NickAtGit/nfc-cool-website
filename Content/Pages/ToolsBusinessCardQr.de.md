---
title: "Kostenloser QR-Code-Generator für Visitenkarten (vCard-QR)"
slug: "tools/business-card-qr-code-generator"
description: "Erstelle kostenlos einen vCard-QR-Code für deine Visitenkarte. Wer ihn scannt, speichert deinen Namen, deine Telefonnummer, E-Mail und Firma mit einem Tippen in den Kontakten. Download als SVG oder PNG, ohne Anmeldung."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# QR-Code-Generator für Visitenkarten

Gib deine Daten ein und erhalte einen QR-Code, der dich als Kontakt speichert: Wer ihn scannt, tippt einmal, und dein Name, deine Nummer und deine E-Mail sind im Handy. Er ist kostenlos, braucht keine Anmeldung, und deine Daten verlassen nie deinen Browser.

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="Vorname" aria-label="Vorname" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="Nachname" aria-label="Nachname" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="Jobtitel" aria-label="Jobtitel" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Firma" aria-label="Firma" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="Mobilnummer" aria-label="Mobilnummer" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="Telefon geschäftlich" aria-label="Telefon geschäftlich"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="E-Mail" aria-label="E-Mail" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="Website" aria-label="Website" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">Adresse (optional)</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="Straße" aria-label="Straße" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="PLZ" aria-label="Postleitzahl" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="Ort" aria-label="Ort" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="Land" aria-label="Land" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Gib mindestens einen Vor- oder Nachnamen ein.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVG herunterladen</button>
<button type="button" class="landing-cta-button" data-qr-png>PNG herunterladen</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## So kommt er auf deine Visitenkarte

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>Nimm das SVG für den Druck</h3>
<p>Das SVG ist eine Vektorgrafik und bleibt deshalb in jeder Größe scharf. Schick es an deine Druckerei oder zieh es in Canva, Illustrator oder InDesign. Das PNG, 1200 Pixel breit, ist für Folien, E-Mails und das Web.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>Druck ihn groß genug</h3>
<p>Mach ihn mindestens 2 cm breit, und 3 cm, wenn du viele Felder ausfüllst, denn jedes weitere Feld macht den Code dichter. Lass den weißen Rand drumherum stehen: Scanner brauchen diese Ruhezone.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Scann ihn, bevor du druckst</h3>
<p>Richte die Kamera deines Handys auf den Bildschirm und prüfe, ob sie anbietet, einen Kontakt mit den richtigen Daten hinzuzufügen. Der Test kostet eine Sekunde; eine Schachtel nachgedruckter Karten kostet deutlich mehr.</p>
</article>

</div>

</section>

<section class="page-section">

## Der Haken an einem vCard-QR-Code

Ein vCard-QR-Code enthält deine Daten selbst, er kann sich also nie ändern. Neue Telefonnummer, neuer Job, neue E-Mail: Jede gedruckte Karte ist veraltet, und helfen kann nur ein Nachdruck. Der <a href="/de/tools/business-card-cost-calculator/">Visitenkarten-Kostenrechner</a> zeigt, was diese Nachdrucke für ein Team ausmachen.

Deshalb habe ich eine andere Art von Karte gebaut. Mit meiner **NFC.cool Business Card** App verweisen dein QR-Code und deine NFC-Karte auf deine digitale Karte, statt eine Kopie davon zu tragen. Ändert sich etwas, bearbeitest du die Karte einmal, und jeder QR-Code und jeder Tag, den du je weitergegeben hast, zeigt die neuen Daten. Man speichert dich trotzdem mit einem Tippen in den Kontakten, und das ist schon im Free-Plan dabei.

<div class="tap-cta-buttons">
<a href="/de/business-card/" class="landing-cta-button">Die Business Card App ansehen</a>
<a href="/de/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">NFC oder QR-Code?</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## Ein QR-Code, der nie veraltet

Erstelle deine kostenlose digitale Visitenkarte auf iPhone oder Android. Teile sie per QR-Code, NFC-Scan oder Link, und ändere sie, wann immer du willst.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-de&mt=8" class="landing-store-button is-apple" aria-label="Im App Store laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool Business Card im App Store laden" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-de" class="landing-store-button is-google" aria-label="Bei Google Play laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool Business Card bei Google Play laden" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Häufige Fragen zum Visitenkarten-QR-Code</h2>

<details class="faq-item">
<summary>Was passiert, wenn jemand den QR-Code scannt?</summary>
<p>Die Kamera-App auf iPhone und Android erkennt die Kontaktkarte und bietet an, sie hinzuzufügen. Ein Tippen, und dein Name, deine Telefonnummern, deine E-Mail, deine Firma und deine Website sind in den Kontakten gespeichert. Weder eine App noch eine Internetverbindung ist dafür nötig.</p>
</details>

<details class="faq-item">
<summary>Läuft der QR-Code ab?</summary>
<p>Nein. Deine Daten stecken im Code selbst, er funktioniert also für immer, ohne Konto und ohne Server dahinter. Die Kehrseite: Er lässt sich nicht aktualisieren. Ändern sich deine Daten, erstellst du einen neuen.</p>
</details>

<details class="faq-item">
<summary>Welches Format soll ich herunterladen?</summary>
<p>SVG für alles Gedruckte, weil es eine Vektorgrafik ist und in jeder Größe scharf bleibt. PNG für Präsentationen, E-Mails und Websites.</p>
</details>

<details class="faq-item">
<summary>Kann ich mein Logo in den QR-Code setzen?</summary>
<p>In diesen hier nicht: Er bleibt schlicht, damit er sich auch von einer kleinen Karte scannen lässt. Eine <a href="/de/business-card/">digitale Visitenkarte</a> zeigt dein Logo und deine Farben, sobald jemand sie öffnet, und ihr QR-Code bleibt klein, weil er nur einen Link enthält.</p>
</details>

<details class="faq-item">
<summary>Ist das wirklich kostenlos?</summary>
<p>Ja, ohne Anmeldung, ohne Wasserzeichen und ohne Limit. Der Code entsteht in deinem Browser, und deine Daten werden nie hochgeladen.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qr.empty":"Gib mindestens einen Vor- oder Nachnamen ein.","qr.size":"{b} Bytes Daten, ein QR-Code mit {m} x {m} Modulen.","qr.dense":"Dieser Code ist sehr dicht. Druck ihn mindestens 3 cm breit, oder lass die Adresse und die Notiz weg.","qr.label":"QR-Code, der {name} als Kontakt speichert","qr.tooLong":"Das ist zu viel für einen QR-Code. Kürze den Text, oder stell ihn auf eine Webseite und erstelle einen Code für deren Link."}</script>
<script type="module" src="/tools/tools.mjs"></script>
