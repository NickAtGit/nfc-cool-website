---
title: "Calcolatore della memoria dei tag NFC: quale tag mi serve?"
slug: "tools/nfc-tag-size-calculator"
description: "Calcolatore gratuito della memoria dei tag NFC. Inserisci un link, un testo, un contatto o una rete Wi-Fi e scopri la dimensione NDEF esatta in byte, e se ci sta su un NTAG213, un NTAG215, un NTAG216 o un altro chip."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Calcolatore della memoria dei tag NFC

Il tuo link ci sta su un NTAG213 o ti serve un NTAG215? Scrivi quello che vuoi mettere sul tag: conto i byte esatti che un telefono scrive, busta compresa, e ti mostro tutti i tag su cui ci sta.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">Cosa va sul tag</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">Link</option>
<option value="text">Testo</option>
<option value="contact">Scheda contatto (vCard)</option>
<option value="wifi">Rete Wi-Fi</option>
<option value="phone">Numero di telefono</option>
<option value="email">Email</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="Link"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="Scrivi qui il testo" aria-label="Testo"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="Nome e cognome" aria-label="Nome del contatto"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Telefono (facoltativo)" aria-label="Telefono, facoltativo"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Email (facoltativa)" aria-label="Email, facoltativa"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Azienda (facoltativa)" aria-label="Azienda, facoltativa"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="Sito web (facoltativo)" aria-label="Sito web, facoltativo"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="Nome della rete (SSID)" aria-label="Nome della rete Wi-Fi"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="Password" aria-label="Password del Wi-Fi"/>
<select class="nfc-reader-select" data-k="security" aria-label="Sicurezza del Wi-Fi">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">Aperta (senza password)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Numero di telefono" aria-label="Numero di telefono"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Indirizzo email" aria-label="Indirizzo email"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="Oggetto (facoltativo)" aria-label="Oggetto dell'email, facoltativo"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>byte</small></p>
<p class="tool-result-note" data-ts-summary>Il messaggio NDEF di questo link occupa 20 byte. Ci sta su tutti i tag della tabella qui sotto.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>Byte da scrivere (TLV Type 2, esadecimale)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/it/tools/ndef-decoder/" hidden>Apri questi byte nel decodificatore NDEF</a></details>
</div>
</div>

</section>

<section class="page-section">

## Quanto ci sta su ogni tag NFC

Questi sono i valori che usa il calcolatore, per un singolo link che inizia con `https://`. L'area NDEF è lo spazio che mette a disposizione il capability container del chip; la busta intorno al messaggio (l'intestazione TLV con il suo marcatore di fine, o i due byte di lunghezza sui chip Type 4) si prende una parte di quello spazio.

<div class="table-scroll">

| Tag | Area NDEF | Caratteri del link dopo https:// | Funziona su iPhone |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48 byte | 40 | sì |
| NTAG212 | 128 byte | 115 | sì |
| Ultralight EV1 128 B | 128 byte | 120 | sì |
| ICODE SLIX | 108 byte | 100 | sì |
| NTAG213 | 144 byte | 131 | sì |
| NTAG 424 DNA | file NDEF da 256 byte | 249 | sì |
| ICODE SLIX2 | 312 byte | 299 | sì |
| NTAG215 | 496 byte | 483 | sì |
| NTAG216 | 872 byte | 859 | sì |
| DESFire EV3 2K | fino a 2048 byte | fino a 2038 | sì |

</div>

I tre che trovi in quasi tutti i negozi sono l'NTAG213, l'NTAG215 e l'NTAG216. In breve: un NTAG213 per un link, un NTAG215 per una scheda contatto e un NTAG216 solo quando una vCard grande o un testo lungo devono stare sul tag stesso. Quelli che compro io sono nella pagina dei [tag NFC che consiglio](/it/affiliate-links/), e se vuoi approfondire, ogni chip è spiegato nella mia [guida definitiva ai tag NFC](/it/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-section">

## Come conto i byte

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>Il record</h3>
<p>Il contenuto diventa un record NDEF: un byte di flag, la lunghezza del tipo, la lunghezza del payload e il tipo, poi il payload. Un link si accorcia per strada: <code>https://</code> diventa un solo byte di prefisso.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>La busta</h3>
<p>Sui tag NTAG, Ultralight e ICODE il messaggio sta dentro un TLV: un byte per il tipo, un byte di lunghezza (tre da 255 byte in su) e un marcatore di fine. Un NTAG213 o NTAG212 di fabbrica conserva anche un Lock Control TLV da 5 byte.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>Il verdetto</h3>
<p>Se il messaggio con la sua busta entra nell'area NDEF del chip, ci sta. Sono le stesse regole che usa la mia app NFC.cool quando scrive un tag, quindi i numeri corrispondono a quello che succede su un tag vero.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Scrivilo su un tag

Hai trovato il tag giusto? L'app gratuita NFC.cool <a href="/it/features/nfc-reader-writer/">scrive più di 25 tipi di dati</a>, dai link ai contatti alle reti Wi-Fi, su iPhone e Android, e ti dice il chip esatto e la memoria libera di qualsiasi tag avvicini al telefono.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-it&mt=8" class="landing-store-button is-apple" aria-label="Scarica dall'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Scarica NFC.cool dall'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-it" class="landing-store-button is-google" aria-label="Scarica su Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Scarica NFC.cool su Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Domande frequenti sulla memoria dei tag NFC</h2>

<details class="faq-item">
<summary>Quanti caratteri ci stanno su un NTAG213?</summary>
<p>131 caratteri di link dopo https:// su un NTAG213 di fabbrica. Il chip ha 144 byte di memoria utente, e il Lock Control TLV di fabbrica, la busta NDEF, l'intestazione del record e il byte di prefisso ne occupano 13. Per il testo semplice sono un po' meno, perché un record di testo memorizza anche il codice della lingua.</p>
</details>

<details class="faq-item">
<summary>Una vCard ci sta su un NTAG213?</summary>
<p>Di solito no. Un contatto con nome, telefono, email e sito web occupa circa 130 byte di vCard, e con l'intestazione del record e la busta supera un NTAG213 di circa 9 byte, quindi ti servirebbe un NTAG215 o un NTAG216. Anche quando ci sta, una vCard grezza è molto limitata: un iPhone non apre da solo i dati vCard di un tag, solo con un'app pronta a leggerli (<a href="/it/blog/vcard-nfc-iphone-not-working/">qui spiego perché</a>), non c'è spazio per una foto o un logo, e ogni nuovo ruolo o numero significa riscrivere il tag. Per questo ho creato <a href="/it/business-card/">NFC.cool Business Card</a>: mette su qualsiasi tag, anche su un NTAG213, un link breve al tuo biglietto. Si apre su iPhone e Android senza app, cambi i tuoi dati quando vuoi senza toccare il tag, e le persone che incontri possono mandarti i loro.</p>
</details>

<details class="faq-item">
<summary>Perché l'app mostra meno memoria di quella indicata nel datasheet del chip?</summary>
<p>I datasheet indicano la memoria totale, che comprende il numero di serie, i bit di blocco e le pagine di configurazione. Quella che puoi usare è l'area NDEF, e sull'NTAG215 e sull'NTAG216 il capability container di NXP dichiara 496 e 872 byte, un po' meno della loro memoria utente. Le app che riportano il numero più piccolo hanno ragione.</p>
</details>

<details class="faq-item">
<summary>Un link più corto è meglio?</summary>
<p>Sì. Un link corto ci sta sui tag più piccoli ed economici, e si legge più in fretta. Se il link è lungo, un servizio per accorciare i link o una pagina sul tuo dominio ti permettono di restare su un NTAG213.</p>
</details>

<details class="faq-item">
<summary>Il calcolatore è gratis?</summary>
<p>Del tutto gratis, senza registrazione. Funziona nel browser, quindi quello che scrivi non esce mai dal tuo dispositivo.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "byte", "fits": "Ci sta, restano {n} byte liberi", "fitsExact": "Ci sta esattamente", "tooBig": "Troppo grande di {n} byte", "smallest": "Scegli un {chip}: il più piccolo dei tag comuni che lo contiene.", "smallestRare": "Troppo grande per i comuni NTAG213, 215 e 216. Il chip più piccolo che lo contiene è il {chip}.", "noneFits": "È troppo grande per tutti i tag di questa pagina. Metti il contenuto su una pagina web e scrivi sul tag il suo link.", "empty": "Scrivi qualcosa per vederne la dimensione.", "common": "comune"}</script>
<script type="module" src="/tools/tools.mjs"></script>
