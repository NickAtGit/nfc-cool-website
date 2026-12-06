---
title: "Decodificatore NDEF: decodifica online i byte dei tag NFC"
slug: "tools/ndef-decoder"
description: "Decodificatore e parser NDEF online gratuito. Incolla in esadecimale i byte di un tag NFC, di un dump della memoria o di un blocco TLV e vedi ogni record: link, testo, vCard, Wi-Fi, smart poster, flag e prefissi."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Decodificatore NDEF

Incolla i byte grezzi di un tag NFC e smonto per te il messaggio NDEF: ogni record, il suo tipo, i suoi flag e cosa dice. Accetta un messaggio semplice, un blocco TLV, un dump della memoria NTAG dalla pagina 0, un dump ICODE o un file NDEF Type 4.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">I byte del tag, in esadecimale</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">Prova un esempio</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## Cosa capisce il decodificatore

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>Tutti i tipi di record</h3>
<p>Link con il prefisso URI espanso, testo con la sua lingua, contatti vCard, credenziali Wi-Fi, smart poster con i record che contengono, record di app Android, tipi MIME ed esterni.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Qualsiasi cosa tu abbia copiato</h3>
<p>Spazi, due punti, virgole, a capo e prefissi <code>0x</code> vanno tutti bene. Il messaggio lo trovo da solo: all'inizio, dentro un TLV, dopo il capability container di un NTAG al byte 12 o dietro la lunghezza di un file Type 4.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>I bit dell'intestazione</h3>
<p>Ogni record mostra il byte dei flag con MB, ME, CF, SR e IL spiegati per esteso, il type name format, la lunghezza del payload e i byte grezzi, così puoi controllare un encoder byte per byte.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Quale tag serve</h3>
<p>Dopo la decodifica ti dico qual è il chip comune più piccolo su cui ci sta il messaggio. Il <a href="/it/tools/nfc-tag-size-calculator/">calcolatore della memoria dei tag</a> fa il percorso inverso: costruisce i byte per te.</p>
</article>

</div>

</section>

<section class="page-section">

## Leggere un record NDEF a mano

Prendi l'esempio che NXP riporta nel proprio datasheet, `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`:

<div class="table-scroll">

| Byte | Campo | Significato |
| --- | --- | --- |
| D1 | flag | 1101 0001: inizio del messaggio, fine del messaggio, record breve, type name format 1 (well-known) |
| 01 | lunghezza del tipo | il tipo è lungo 1 byte |
| 0C | lunghezza del payload | dopo il tipo seguono 12 byte di payload |
| 55 | tipo | "U", un record URI |
| 01 | prefisso URI | il codice 01 sta per http://www. |
| 6E 78 70 ... 66 63 | resto dell'URI | nxp.com/nfc |

</div>

Messo tutto insieme, il tag apre `http://www.nxp.com/nfc`. L'elenco completo dei codici di prefisso e degli altri tipi di record è nella mia [guida definitiva ai tag NFC](/it/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-hero nfc-reader-cta">

## Estrai i byte da un tag

L'<a href="/it/features/nfc-reader-writer/">app NFC.cool</a>, gratuita, legge qualsiasi tag e ne mostra i record, e su iPhone e Android può esportare la memoria grezza del chip da incollare qui. Su Android il mio <a href="/it/online-nfc-reader/">lettore NFC online</a> mostra i record di un tag direttamente nel browser.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-it&mt=8" class="landing-store-button is-apple" aria-label="Scarica dall'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Scarica NFC.cool dall'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-it" class="landing-store-button is-google" aria-label="Scarica su Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Scarica NFC.cool su Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Domande frequenti sul decodificatore NDEF</h2>

<details class="faq-item">
<summary>Cos'è l'NDEF?</summary>
<p>L'NDEF, NFC Data Exchange Format, è la busta che i telefoni usano per memorizzare i dati sui <a href="/it/blog/nfc-tags-beginners-guide/">tag NFC</a>. Un messaggio contiene uno o più record, e ogni record ha un tipo (un link, un testo, un contatto) e un payload.</p>
</details>

<details class="faq-item">
<summary>Posso incollare un dump completo della memoria?</summary>
<p>Sì. Per i tag NTAG e Ultralight, incolla il dump dalla pagina 0: trovo il capability container al byte 12 e leggo i TLV che lo seguono. Funzionano anche i dump ICODE che iniziano con il capability container.</p>
</details>

<details class="faq-item">
<summary>Perché dice che non ha trovato nessun messaggio NDEF?</summary>
<p>I byte potrebbero venire da un tag mai formattato per NDEF, da un settore MIFARE Classic con le sue chiavi o dal mezzo di un messaggio. Prova a incollarli dal primo byte della memoria utente, oppure dalla pagina 0 del dump.</p>
</details>

<details class="faq-item">
<summary>I miei byte vengono caricati online?</summary>
<p>No. Il decodificatore funziona nel browser. Quello che incolli non esce mai dal tuo dispositivo.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "byte", "common": "comune", "decode.source.message": "Letto come messaggio NDEF semplice.", "decode.source.tlv": "Ho trovato il messaggio NDEF dentro un blocco TLV (03 ...).", "decode.source.type2Dump": "Letto come dump della memoria Type 2 (NTAG, Ultralight) dalla pagina 0.", "decode.source.type5Dump": "Letto come dump della memoria Type 5 (ICODE, ST25DV) dal capability container.", "decode.source.type4File": "Letto come file NDEF Type 4 con i suoi due byte di lunghezza.", "decode.err.empty": "Incolla in esadecimale i byte del tag.", "decode.err.notHex": "Questo non è esadecimale. Usa solo 0-9 e A-F; spazi, due punti e 0x vanno bene.", "decode.err.odd": "Manca una cifra: in esadecimale le cifre vanno a coppie.", "decode.err.noNdef": "Non ho trovato un messaggio NDEF in questi byte.", "decode.err.truncated": "Il messaggio si interrompe troppo presto: la sua intestazione promette più byte di quelli che hai incollato.", "decode.err.invalid": "Questi byte non formano un messaggio NDEF valido.", "decode.empty": "Il tag è formattato per NDEF ma non contiene nessun record.", "decode.records": "{n} record, {b} byte in totale.", "decode.record1": "1 record, {b} byte in totale.", "decode.fit": "Questo messaggio ci sta su un {chip}, il più piccolo dei tag comuni che lo contiene.", "decode.fitRare": "Questo messaggio è troppo grande per i tag comuni; il chip più piccolo che lo contiene è il {chip}.", "decode.record": "Record {n}", "kind.uri": "Link", "kind.phone": "Telefono", "kind.email": "Email", "kind.sms": "SMS", "kind.location": "Posizione", "kind.text": "Testo", "kind.vcard": "Scheda contatto", "kind.wifi": "Rete Wi-Fi", "kind.smartPoster": "Smart Poster", "kind.androidApp": "App Android", "kind.mime": "Dati MIME", "kind.external": "Tipo esterno", "kind.empty": "Record vuoto", "kind.chunk": "Record frammentato", "kind.unknown": "Record sconosciuto", "field.tnf": "Type name format", "field.type": "Tipo", "field.id": "ID del record", "field.payload": "Payload", "field.flags": "Flag", "field.lang": "Lingua", "field.encoding": "Codifica", "field.prefix": "Prefisso URI", "field.ssid": "Rete", "field.auth": "Sicurezza", "field.key": "Password", "field.name": "Nome", "field.raw": "Byte grezzi", "field.offset": "Offset", "value.binary": "(dati binari, vedi i byte grezzi)", "value.none": "(nessuno)"}</script>
<script type="module" src="/tools/tools.mjs"></script>
