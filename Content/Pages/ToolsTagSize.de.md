---
title: "NFC-Tag-Größenrechner: Welchen NFC-Tag brauche ich?"
slug: "tools/nfc-tag-size-calculator"
description: "Kostenloser Rechner für den Speicher von NFC-Tags. Gib einen Link, Text, Kontakt oder ein WLAN-Netzwerk ein und sieh die genaue NDEF-Größe in Bytes und ob sie auf einen NTAG213, NTAG215, NTAG216 oder einen anderen Chip passt."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NFC-Tag-Größenrechner

Passt dein Link auf einen NTAG213, oder brauchst du einen NTAG215? Gib ein, was auf den Tag soll, und ich zähle die genauen Bytes, die ein Handy schreibt, samt Umschlag, und zeige dir jeden Tag, auf den es passt.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">Was auf den Tag soll</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">Link</option>
<option value="text">Text</option>
<option value="contact">Kontaktkarte (vCard)</option>
<option value="wifi">WLAN-Netzwerk</option>
<option value="phone">Telefonnummer</option>
<option value="email">E-Mail</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="Link"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="Dein Text" aria-label="Text"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="Vollständiger Name" aria-label="Name des Kontakts"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Telefon (optional)" aria-label="Telefon (optional)"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="E-Mail (optional)" aria-label="E-Mail (optional)"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Firma (optional)" aria-label="Firma (optional)"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="Website (optional)" aria-label="Website (optional)"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="Netzwerkname (SSID)" aria-label="Name des WLAN-Netzwerks"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="Passwort" aria-label="WLAN-Passwort"/>
<select class="nfc-reader-select" data-k="security" aria-label="WLAN-Verschlüsselung">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">Offen (kein Passwort)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Telefonnummer" aria-label="Telefonnummer"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="E-Mail-Adresse" aria-label="E-Mail-Adresse"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="Betreff (optional)" aria-label="E-Mail-Betreff (optional)"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>Bytes</small></p>
<p class="tool-result-note" data-ts-summary>Die NDEF-Nachricht für diesen Link ist 20 Bytes groß. Sie passt auf jeden Tag in der Tabelle unten.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>Zu schreibende Bytes (Type-2-TLV, hex)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/de/tools/ndef-decoder/" hidden>Diese Bytes im NDEF-Decoder öffnen</a></details>
</div>
</div>

</section>

<section class="page-section">

## Wie viel auf jeden NFC-Tag passt

Mit diesen Werten rechnet der Rechner, für einen einzelnen Link, der mit `https://` beginnt. Der NDEF-Bereich ist das, was der Capability Container des Chips anbietet; der Umschlag um deine Nachricht (der TLV-Header und seine Endmarke oder, bei Type-4-Chips, eine Länge aus zwei Bytes) geht davon ab.

<div class="table-scroll">

| Tag | NDEF-Bereich | Zeichen im Link nach https:// | Funktioniert mit dem iPhone |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48 Bytes | 40 | ja |
| NTAG212 | 128 Bytes | 115 | ja |
| Ultralight EV1 128 B | 128 Bytes | 120 | ja |
| ICODE SLIX | 108 Bytes | 100 | ja |
| NTAG213 | 144 Bytes | 131 | ja |
| NTAG 424 DNA | NDEF-Datei mit 256 Bytes | 249 | ja |
| ICODE SLIX2 | 312 Bytes | 299 | ja |
| NTAG215 | 496 Bytes | 483 | ja |
| NTAG216 | 872 Bytes | 859 | ja |
| DESFire EV3 2K | bis zu 2048 Bytes | bis zu 2038 | ja |

</div>

Die drei, die du in fast jedem Shop findest, sind NTAG213, NTAG215 und NTAG216. Meine Kurzfassung: ein NTAG213 für einen Link, ein NTAG215 für eine Kontaktkarte und ein NTAG216 nur dann, wenn eine große vCard oder ein langer Text direkt auf dem Tag liegen muss. Die Tags, die ich selbst kaufe, stehen auf meiner Seite mit [empfohlenen NFC-Tags](/de/affiliate-links/), und wenn du tiefer einsteigen willst, erkläre ich jeden Chip in meinem [großen NFC-Tag-Guide](/de/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-section">

## So zähle ich die Bytes

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>Der Datensatz</h3>
<p>Dein Inhalt wird zu einem NDEF-Datensatz: ein Flag-Byte, die Typlänge, die Nutzdatenlänge und der Typ, danach die Nutzdaten. Ein Link wird dabei gekürzt: Aus <code>https://</code> wird ein einziges Präfix-Byte.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>Der Umschlag</h3>
<p>Auf NTAG-, Ultralight- und ICODE-Tags steckt die Nachricht in einem TLV: ein Byte für den Typ, ein Längenbyte (ab 255 Bytes drei) und eine Endmarke. Ein NTAG213 oder NTAG212 ab Werk hat außerdem einen Lock Control TLV mit 5 Bytes.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>Das Ergebnis</h3>
<p>Passen Nachricht und Umschlag zusammen in den NDEF-Bereich des Chips, passt es. Das sind dieselben Regeln, nach denen meine NFC.cool App einen Tag beschreibt, die Zahlen stimmen also mit dem überein, was auf einem echten Tag passiert.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Schreib es auf einen Tag

Den passenden Tag gefunden? Die kostenlose NFC.cool App <a href="/de/features/nfc-reader-writer/">schreibt über 25 Datenarten</a>, von Links und Kontakten bis zu WLAN-Netzwerken, auf iPhone und Android, und sie zeigt dir den genauen Chip und den freien Speicher jedes Tags, den du an dein Handy hältst.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-de&mt=8" class="landing-store-button is-apple" aria-label="Im App Store laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool im App Store laden" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-de" class="landing-store-button is-google" aria-label="Bei Google Play laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool bei Google Play laden" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Häufige Fragen zur Größe von NFC-Tags</h2>

<details class="faq-item">
<summary>Wie viele Zeichen passen auf einen NTAG213?</summary>
<p>131 Zeichen Link nach https:// auf einem NTAG213 im Werkszustand. Der Chip hat 144 Bytes Nutzerspeicher, und davon belegen der Lock Control TLV ab Werk, der NDEF-Umschlag, der Datensatz-Header und das Präfix-Byte 13. Bei reinem Text ist es etwas weniger, weil ein Text-Datensatz auch seinen Sprachcode speichert.</p>
</details>

<details class="faq-item">
<summary>Passt eine vCard auf einen NTAG213?</summary>
<p>Meistens nicht. Ein Kontakt mit Name, Telefon, E-Mail und Website ergibt rund 130 Bytes vCard, und mit Datensatz-Header und Umschlag verfehlt er einen NTAG213 um etwa 9 Bytes. Du bräuchtest also einen NTAG215 oder NTAG216. Und selbst wenn sie passt, kann eine reine vCard sehr wenig: Ein iPhone öffnet vCard-Daten von einem Tag nicht von selbst, sondern nur mit einer App, die sie lesen kann (<a href="/de/blog/vcard-nfc-iphone-not-working/">warum, erkläre ich hier</a>), für ein Foto oder Logo ist kein Platz, und jeder neue Jobtitel und jede neue Nummer heißt, den Tag neu zu beschreiben. Genau deshalb habe ich <a href="/de/business-card/">NFC.cool Business Card</a> gebaut: Die App legt einen kurzen Link zu deiner Karte auf jeden Tag, auch auf einen NTAG213. Der Link öffnet sich auf iPhone und Android ohne App, du änderst deine Daten jederzeit, ohne den Tag anzufassen, und die Leute, die du triffst, können dir ihre Kontaktdaten zurückschicken.</p>
</details>

<details class="faq-item">
<summary>Warum zeigt meine App weniger Speicher an als das Datenblatt des Chips?</summary>
<p>Datenblätter nennen den Gesamtspeicher, und dazu gehören die Seriennummer, die Lock-Bits und die Konfigurationsseiten. Nutzen kannst du den NDEF-Bereich, und beim NTAG215 und NTAG216 gibt NXPs eigener Capability Container 496 und 872 Bytes an, etwas weniger als ihr Nutzerspeicher. Apps, die die kleinere Zahl anzeigen, liegen richtig.</p>
</details>

<details class="faq-item">
<summary>Ist ein kürzerer Link besser?</summary>
<p>Ja. Ein kurzer Link passt auf die kleinsten, günstigsten Tags, und er wird schneller gelesen. Ist dein Link lang, hält ihn ein Linkverkürzer oder eine Seite auf deiner eigenen Domain auf einem NTAG213.</p>
</details>

<details class="faq-item">
<summary>Ist dieser Rechner kostenlos?</summary>
<p>Komplett kostenlos und ohne Anmeldung. Er läuft in deinem Browser, was du eingibst, verlässt also nie dein Gerät.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes":"Bytes","fits":"Passt, {n} Bytes frei","fitsExact":"Passt genau","tooBig":"{n} Bytes zu groß","smallest":"Nimm einen {chip}: Das ist der kleinste der gängigen Tags, auf den es passt.","smallestRare":"Zu groß für die gängigen NTAG213, 215 und 216. Der kleinste Chip, auf den es passt, ist der {chip}.","noneFits":"Das ist für jeden Tag hier zu groß. Leg den Inhalt auf eine Webseite und schreib stattdessen deren Link auf den Tag.","empty":"Gib etwas ein, um seine Größe zu sehen.","common":"gängig"}</script>
<script type="module" src="/tools/tools.mjs"></script>
