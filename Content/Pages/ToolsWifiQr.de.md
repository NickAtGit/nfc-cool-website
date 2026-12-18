---
title: "Kostenloser WLAN-QR-Code-Generator: WLAN teilen ohne Passwort"
slug: "tools/wifi-qr-code-generator"
description: "Erstelle kostenlos einen QR-Code, mit dem man sich mit einem Scan in dein WLAN einwählt, auf iPhone und Android. Kein Abtippen des Passworts. Lade ihn als SVG oder PNG herunter und druck ihn für dein Zuhause, dein Café oder dein Büro aus."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# WLAN-QR-Code-Generator

Gib den Namen deines Netzwerks und das Passwort ein und erhalte einen QR-Code, den deine Gäste mit der Kamera scannen, um sich zu verbinden: kein Abtippen, kein Buchstabieren des Passworts. Er ist kostenlos, und das Passwort verlässt nie deinen Browser.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">Netzwerkname (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MeinWLAN" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">Passwort</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="Passwort" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">Verschlüsselung</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA, WPA2 oder WPA3 (die meisten Netzwerke)</option>
<option value="wep">WEP (alte Router)</option>
<option value="open">Keine (offenes Netzwerk)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> Das Netzwerk ist versteckt</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Gib den Namen deines WLAN-Netzwerks ein.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVG herunterladen</button>
<button type="button" class="landing-cta-button" data-qr-png>PNG herunterladen</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## So kommen deine Gäste ins WLAN

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>Kamera draufhalten</h3>
<p>Auf dem iPhone und auf Android erkennt die eingebaute Kamera-App einen WLAN-Code. Eine zusätzliche App braucht es nicht.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>Auf „Verbinden“ tippen</h3>
<p>Das Handy zeigt den Netzwerknamen und einen Button zum Verbinden. Ein Tippen, und sie sind online, ohne das Passwort je zu sehen oder einzutippen.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>Druck ihn dort aus, wo gefragt wird</h3>
<p>Neben dem Router, am Kühlschrank, auf einem Cafétisch oder im Besprechungsraum. Nimm für den Druck das SVG: Es bleibt in jeder Größe scharf.</p>
</article>

</div>

</section>

<section class="page-section">

## Noch schneller: ein WLAN-NFC-Tag

Ein QR-Code braucht die Kamera. Bei einem NFC-Tag reicht es, das Handy dranzuhalten: Android-Handys bieten an, dem Netzwerk beizutreten, sobald sie ihn berühren. Klebe einen Sticker neben den QR-Code, und jeder Gast kann den Weg wählen, der auf seinem Handy funktioniert. Ein typisches Heimnetz braucht etwa 100 Bytes, der kleine NTAG213 reicht also; wie es bei deinem aussieht, sagt dir der [NFC-Tag-Größenrechner](/de/tools/nfc-tag-size-calculator/).

Die kostenlose NFC.cool App [schreibt WLAN-Netzwerke auf NFC-Tags](/de/features/nfc-reader-writer/), auf iPhone und Android, und ihr [QR Code Studio](/de/features/qr-scanner/) macht aus diesem Code einen in deinen Farben, mit deinem Logo in der Mitte. Auf Android kannst du einen WLAN-Tag auch direkt in Chrome beschreiben, mit meinem [Online NFC Reader](/de/online-nfc-reader/).

</section>

<section class="page-hero nfc-reader-cta">

## WLAN per NFC oder per Scan

Schreib dein WLAN auf einen NFC-Tag oder gestalte einen QR-Code mit deinem Logo und deinen Farben, in der kostenlosen NFC.cool App.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-de&mt=8" class="landing-store-button is-apple" aria-label="Im App Store laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool im App Store laden" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-de" class="landing-store-button is-google" aria-label="Bei Google Play laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool bei Google Play laden" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Häufige Fragen zum WLAN-QR-Code</h2>

<details class="faq-item">
<summary>Funktionieren WLAN-QR-Codes auf dem iPhone?</summary>
<p>Ja. Die iPhone-Kamera liest WLAN-QR-Codes seit iOS 11, und Android-Handys lesen sie in der Kamera oder mit Google Lens. Gäste halten die Kamera drauf und tippen auf „Verbinden“.</p>
</details>

<details class="faq-item">
<summary>Ist es sicher, mein WLAN-Passwort in einen QR-Code zu packen?</summary>
<p>Der Code enthält das Passwort als Klartext, wer ihn scannt, kommt also ins Netz, genau wie jeder, der ein Passwort auf einem Zettel liest. Häng ihn dorthin, wo du auch den Zettel hinhängen würdest, und nutze für Besucher ein Gastnetz, falls dein Router eins hat.</p>
</details>

<details class="faq-item">
<summary>Was passiert, wenn ich mein WLAN-Passwort ändere?</summary>
<p>Der alte Code funktioniert nicht mehr, weil das Passwort darin steckt. Erstelle hier einen neuen Code und druck ihn noch einmal aus. Einen <a href="/de/blog/nfc-tags-beginners-guide/">NFC-Tag</a> beschreibst du dagegen einfach neu, nachdrucken musst du nichts.</p>
</details>

<details class="faq-item">
<summary>Wird mein Passwort irgendwohin geschickt?</summary>
<p>Nein. Der Code entsteht in deinem Browser, und nichts, was du eingibst, wird hochgeladen oder gespeichert.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"wifi.empty":"Gib den Namen deines WLAN-Netzwerks ein.","wifi.label":"QR-Code, mit dem man sich ins WLAN-Netzwerk {ssid} einwählt","qr.size":"{b} Bytes Daten, ein QR-Code mit {m} x {m} Modulen.","qr.dense":"Dieser Code ist sehr dicht. Druck ihn mindestens 3 cm breit, oder lass die Adresse und die Notiz weg.","qr.tooLong":"Das ist zu viel für einen QR-Code. Kürze den Text, oder stell ihn auf eine Webseite und erstelle einen Code für deren Link."}</script>
<script type="module" src="/tools/tools.mjs"></script>
