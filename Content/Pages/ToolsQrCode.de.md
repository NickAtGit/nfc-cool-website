---
title: "Kostenloser QR-Code-Generator: ohne Anmeldung, läuft nie ab"
slug: "tools/qr-code-generator"
description: "Erstelle kostenlos einen QR-Code für jeden Link oder Text, in deinen Farben, und lade ihn als SVG oder PNG herunter. Ohne Anmeldung, ohne Tracking, und der Code läuft nie ab, weil er direkt auf deinen Link zeigt."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# QR-Code-Generator

Füge einen Link ein oder tipp einen Text, und du bekommst sofort einen QR-Code zum Drucken oder Teilen. Er ist kostenlos, braucht kein Konto und funktioniert für immer: Er enthält deinen Link selbst, keine Weiterleitung über den Server von jemand anderem.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">Link oder Text</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">Fehlerkorrektur</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">Niedrig: der kleinste Code, für Bildschirme</option>
<option value="M" selected>Mittel: passt für die meisten Drucke</option>
<option value="Q">Hoch: für raue Oberflächen und draußen</option>
<option value="H">Sehr hoch: übersteht Kratzer und Schmutz</option>
</select>
<p class="tool-fieldset-title">Farbe des Codes</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="Farbe des Codes"/></div>
<p class="tool-fieldset-title">Hintergrundfarbe</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="Hintergrundfarbe"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Gib einen Link oder einen Text ein.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVG herunterladen</button>
<button type="button" class="landing-cta-button" data-qr-png>PNG herunterladen</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## So scannt dein Code jedes Mal

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>Halte den Link kurz</h3>
<p>Jedes Zeichen macht den Code dichter. Ein kurzer Link ergibt einen Code mit großen Modulen, den ein Handy auch aus größerem Abstand und bei schlechtem Licht liest.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>Dunkel auf hell</h3>
<p>Jede Farbe geht, solange der Code deutlich dunkler ist als sein Hintergrund. Ein heller Code auf dunklem Grund bringt viele Scanner durcheinander, deshalb warnt dich das Tool.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Druck ihn groß genug</h3>
<p>Etwa 2 cm sind das Minimum für einen Code, den man auf Armlänge scannt; rechne für je 10 cm Leseabstand 1 cm dazu. Das SVG bleibt in jeder Größe scharf.</p>
</article>

</div>

</section>

<section class="page-section">

## Warum dieser Code nie abläuft

Viele QR-Code-Seiten erstellen einen „dynamischen“ Code: Der Code enthält ihren Kurzlink, der auf deinen weiterleitet. So können sie Scans zählen, und so können sie deinen Code auch abschalten, wenn eine Testphase endet oder ein Abo ausläuft. Genau so haben schon gedruckte Speisekarten, Flyer und Verpackungen plötzlich nicht mehr funktioniert.

Der Code, den du hier erstellst, ist statisch. Er enthält deinen Link oder Text selbst und funktioniert deshalb ohne diese Website, ohne Konto und ohne mich. Die Kehrseite: Wenn er woanders hinführen soll, erstellst du einen neuen Code. Willst du das Ziel eines gedruckten Codes später ändern können, lass ihn auf eine Seite zeigen, die du selbst verwaltest, und ändere diese Seite.

Du willst den Code in deinen Markenfarben, mit deinem Logo in der Mitte? Das kann das [QR Code Studio](/de/features/qr-scanner/) der kostenlosen NFC.cool App, und die App scannt außerdem jede Art von QR-Code und auch [Barcodes](/de/tools/barcode-generator/). Für WLAN und Kontaktdaten gibt es eigene Tools: den [WLAN-QR-Code-Generator](/de/tools/wifi-qr-code-generator/) und den [QR-Code-Generator für Visitenkarten](/de/tools/business-card-qr-code-generator/). Oder du lässt die Kamera ganz weg: Ein [NFC-Tag](/de/blog/nfc-tags-beginners-guide/) öffnet denselben Link, wenn man das Handy dranhält.

</section>

<section class="page-hero nfc-reader-cta">

## QR-Codes scannen und gestalten

Scanne jeden QR-Code und jeden Barcode, und gestalte Codes mit deinem Logo und deinen Farben, in der kostenlosen NFC.cool App.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-de&mt=8" class="landing-store-button is-apple" aria-label="Im App Store laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool im App Store laden" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-de" class="landing-store-button is-google" aria-label="Bei Google Play laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool bei Google Play laden" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Häufige Fragen zum QR-Code-Generator</h2>

<details class="faq-item">
<summary>Ist dieser QR-Code-Generator wirklich kostenlos?</summary>
<p>Ja. Es gibt kein Konto, kein Wasserzeichen, keine Grenze, wie viele Codes du erstellst, und keine kostenpflichtige Stufe. Du darfst die Codes überall verwenden, auch auf Produkten, die du verkaufst.</p>
</details>

<details class="faq-item">
<summary>Laufen die QR-Codes ab?</summary>
<p>Nein. Der Code enthält deinen Link oder Text direkt, ohne Weiterleitung dazwischen, und funktioniert deshalb so lange wie der Link, auf den er zeigt.</p>
</details>

<details class="faq-item">
<summary>Kann ich den Link ändern, nachdem der Code gedruckt ist?</summary>
<p>Im Code selbst nicht: Ein statischer Code enthält den Link, mit dem er erstellt wurde. Wenn sich das Ziel ändern könnte, erstelle den Code für eine Seite auf deiner eigenen Website und aktualisiere diese Seite, wann immer es nötig ist.</p>
</details>

<details class="faq-item">
<summary>Welche Fehlerkorrektur soll ich wählen?</summary>
<p>Mittel passt für die meisten Drucke. Nimm Hoch oder Sehr hoch für Codes auf rauen Oberflächen, draußen oder mit einem Logo in der Mitte; dafür wird der Code dichter. Niedrig ergibt den kleinsten Code und reicht auf einem Bildschirm.</p>
</details>

<details class="faq-item">
<summary>SVG oder PNG?</summary>
<p>SVG für den Druck und für Grafikprogramme, weil es in jeder Größe scharf bleibt. PNG für Dokumente, Folien, Nachrichten und überall, wo ein Bild gefragt ist; es ist 1200 Pixel breit.</p>
</details>

<details class="faq-item">
<summary>Siehst du, was ich in den Code schreibe?</summary>
<p>Nein. Der Code entsteht in deinem Browser, und nichts, was du eingibst, wird hochgeladen, gespeichert oder gezählt.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qrgen.empty":"Gib einen Link oder einen Text ein.","qrgen.link":"Öffnet beim Scannen {url}.","qrgen.text":"Zeigt beim Scannen diesen Text.","qrgen.dense":"Dieser Code ist sehr dicht. Druck ihn mindestens 3 cm breit, oder nimm einen kürzeren Link.","qrgen.low":"Diese beiden Farben liegen zu nah beieinander: Manche Kameras lesen den Code nicht. Mach den Code dunkler oder den Hintergrund heller.","qrgen.inverted":"Ein heller Code auf dunklem Hintergrund lässt sich auf vielen Handys nicht scannen. Tausch die beiden Farben.","qrgen.label":"QR-Code: {text}","qr.size":"{b} Bytes Daten, ein QR-Code mit {m} x {m} Modulen.","qr.tooLong":"Das ist zu viel für einen QR-Code. Kürze den Text, oder stell ihn auf eine Webseite und erstelle einen Code für deren Link."}</script>
<script type="module" src="/tools/tools.mjs"></script>
