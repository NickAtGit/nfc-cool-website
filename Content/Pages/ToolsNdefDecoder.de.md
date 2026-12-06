---
title: "NDEF-Decoder: Bytes von NFC-Tags online decodieren"
slug: "tools/ndef-decoder"
description: "Kostenloser Online-Decoder und Parser für NDEF. Füge Hex von einem NFC-Tag, aus einem Speicherabbild oder einem TLV-Block ein und sieh jeden Datensatz: Links, Text, vCards, WLAN, Smart Poster, Flags und Präfixe."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NDEF-Decoder

Füge die rohen Bytes von einem NFC-Tag ein, und ich nehme die NDEF-Nachricht für dich auseinander: jeden Datensatz, seinen Typ, seine Flags und was darin steht. Das geht mit einer reinen Nachricht, einem TLV-Block, einem NTAG-Speicherabbild ab Seite 0, einem ICODE-Abbild oder einer Type-4-NDEF-Datei.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">Bytes von deinem Tag, als Hex</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">Beispiel ausprobieren</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## Was der Decoder versteht

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>Jeden Datensatztyp</h3>
<p>Links mit ausgeschriebenem URI-Präfix, Text mit seiner Sprache, vCard-Kontakte, WLAN-Zugangsdaten, Smart Poster mit ihren inneren Datensätzen, Android-App-Datensätze, MIME- und externe Typen.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Alles, was du kopiert hast</h3>
<p>Leerzeichen, Doppelpunkte, Kommas, Zeilenumbrüche und <code>0x</code>-Präfixe sind kein Problem. Die Nachricht finde ich selbst: am Anfang, in einem TLV, nach dem Capability Container eines NTAG bei Byte 12 oder hinter der Dateilänge eines Type-4-Tags.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Die Bits im Header</h3>
<p>Jeder Datensatz zeigt sein Flag-Byte mit MB, ME, CF, SR und IL im Klartext, sein Typnamenformat, seine Nutzdatenlänge und seine rohen Bytes, so kannst du einen Encoder Byte für Byte prüfen.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Welchen Tag er braucht</h3>
<p>Nach dem Decodieren sage ich dir, welcher der kleinste gängige Chip ist, auf den die Nachricht passt. Der <a href="/de/tools/nfc-tag-size-calculator/">NFC-Tag-Größenrechner</a> geht den umgekehrten Weg: Er baut die Bytes für dich.</p>
</article>

</div>

</section>

<section class="page-section">

## Einen NDEF-Datensatz von Hand lesen

Nimm das Beispiel aus NXPs eigenem Datenblatt, `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`:

<div class="table-scroll">

| Bytes | Feld | Bedeutung |
| --- | --- | --- |
| D1 | Flags | 1101 0001: Nachrichtenbeginn, Nachrichtenende, kurzer Datensatz, Typnamenformat 1 (Well-known) |
| 01 | Typlänge | der Typ ist 1 Byte lang |
| 0C | Nutzdatenlänge | nach dem Typ folgen 12 Bytes Nutzdaten |
| 55 | Typ | „U“, ein URI-Datensatz |
| 01 | URI-Präfix | Code 01 steht für http://www. |
| 6E 78 70 ... 66 63 | Rest der URI | nxp.com/nfc |

</div>

Zusammengesetzt öffnet der Tag `http://www.nxp.com/nfc`. Die vollständige Liste der Präfix-Codes und der anderen Datensatztypen steht in meinem [großen NFC-Tag-Guide](/de/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-hero nfc-reader-cta">

## Hol dir die Bytes von einem Tag

Die kostenlose <a href="/de/features/nfc-reader-writer/">NFC.cool App</a> liest jeden Tag und zeigt seine Datensätze, und auf iPhone und Android liest sie dir den rohen Speicher des Chips aus, damit du ihn hier einfügen kannst. Auf Android zeigt mein <a href="/de/online-nfc-reader/">Online NFC Reader</a> die Datensätze eines Tags im Browser.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-de&mt=8" class="landing-store-button is-apple" aria-label="Im App Store laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="NFC.cool im App Store laden" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-de" class="landing-store-button is-google" aria-label="Bei Google Play laden" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool bei Google Play laden" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Häufige Fragen zum NDEF-Decoder</h2>

<details class="faq-item">
<summary>Was ist NDEF?</summary>
<p>NDEF, das NFC Data Exchange Format, ist der Umschlag, in dem Handys Daten auf <a href="/de/blog/nfc-tags-beginners-guide/">NFC-Tags</a> speichern. Eine Nachricht enthält einen oder mehrere Datensätze, und jeder Datensatz hat einen Typ (ein Link, Text, ein Kontakt) und Nutzdaten.</p>
</details>

<details class="faq-item">
<summary>Kann ich ein komplettes Speicherabbild einfügen?</summary>
<p>Ja. Bei NTAG- und Ultralight-Tags fügst du das Abbild ab Seite 0 ein: Ich finde den Capability Container bei Byte 12 und lese die TLVs dahinter. ICODE-Abbilder, die mit dem Capability Container beginnen, funktionieren auch.</p>
</details>

<details class="faq-item">
<summary>Warum heißt es, dass keine NDEF-Nachricht gefunden wurde?</summary>
<p>Die Bytes stammen vielleicht von einem Tag, der nie für NDEF formatiert wurde, aus einem MIFARE-Classic-Sektor mit seinen Schlüsseln oder aus der Mitte einer Nachricht. Füge sie ab dem ersten Byte des Nutzerspeichers ein oder ab Seite 0 des Abbilds.</p>
</details>

<details class="faq-item">
<summary>Werden meine Bytes hochgeladen?</summary>
<p>Nein. Der Decoder läuft in deinem Browser. Was du einfügst, verlässt nie dein Gerät.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes":"Bytes","common":"gängig","decode.source.message":"Als reine NDEF-Nachricht gelesen.","decode.source.tlv":"NDEF-Nachricht in einem TLV-Block (03 ...) gefunden.","decode.source.type2Dump":"Als Type-2-Speicherabbild (NTAG, Ultralight) ab Seite 0 gelesen.","decode.source.type5Dump":"Als Type-5-Speicherabbild (ICODE, ST25DV) ab dem Capability Container gelesen.","decode.source.type4File":"Als Type-4-NDEF-Datei mit ihrer Länge aus zwei Bytes gelesen.","decode.err.empty":"Füge die Bytes von deinem Tag als Hex ein.","decode.err.notHex":"Das ist kein Hex. Verwende nur 0-9 und A-F; Leerzeichen, Doppelpunkte und 0x sind in Ordnung.","decode.err.odd":"Eine Ziffer fehlt: Hex kommt immer paarweise.","decode.err.noNdef":"Ich konnte in diesen Bytes keine NDEF-Nachricht finden.","decode.err.truncated":"Die Nachricht hört zu früh auf: Ihr Header verspricht mehr Bytes, als du eingefügt hast.","decode.err.invalid":"Diese Bytes ergeben keine gültige NDEF-Nachricht.","decode.empty":"Der Tag ist für NDEF formatiert, enthält aber keine Datensätze.","decode.records":"{n} Datensätze, insgesamt {b} Bytes.","decode.record1":"1 Datensatz, insgesamt {b} Bytes.","decode.fit":"Diese Nachricht passt auf einen {chip}, den kleinsten der gängigen Tags, auf den sie passt.","decode.fitRare":"Diese Nachricht ist zu groß für die gängigen Tags; der kleinste Chip, auf den sie passt, ist der {chip}.","decode.record":"Datensatz {n}","kind.uri":"Link","kind.phone":"Telefon","kind.email":"E-Mail","kind.sms":"SMS","kind.location":"Standort","kind.text":"Text","kind.vcard":"Kontaktkarte","kind.wifi":"WLAN-Netzwerk","kind.smartPoster":"Smart Poster","kind.androidApp":"Android-App","kind.mime":"MIME-Daten","kind.external":"Externer Typ","kind.empty":"Leerer Datensatz","kind.chunk":"Aufgeteilter Datensatz","kind.unknown":"Unbekannter Datensatz","field.tnf":"Typnamenformat","field.type":"Typ","field.id":"Datensatz-ID","field.payload":"Nutzdaten","field.flags":"Flags","field.lang":"Sprache","field.encoding":"Codierung","field.prefix":"URI-Präfix","field.ssid":"Netzwerk","field.auth":"Verschlüsselung","field.key":"Passwort","field.name":"Name","field.raw":"Rohe Bytes","field.offset":"Offset","value.binary":"(Binärdaten, siehe die rohen Bytes)","value.none":"(keine)"}</script>
<script type="module" src="/tools/tools.mjs"></script>
