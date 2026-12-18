---
title: "Generatore di codici QR gratis: senza registrazione e senza scadenza"
slug: "tools/qr-code-generator"
description: "Crea gratis un codice QR per qualsiasi link o testo, nei colori che vuoi, e scaricalo in SVG o PNG. Senza registrazione, senza tracciamento, e il codice non scade mai perché punta direttamente al tuo link."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Generatore di codici QR

Incolla un link o scrivi un testo e ottieni subito un codice QR da stampare o condividere. È gratis, non serve un account e il codice funziona per sempre: contiene il link stesso, non un reindirizzamento che passa dal server di qualcun altro.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">Link o testo</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">Correzione degli errori</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">Bassa: il codice più piccolo, per gli schermi</option>
<option value="M" selected>Media: va bene per quasi tutte le stampe</option>
<option value="Q">Alta: per superfici ruvide e all'aperto</option>
<option value="H">Massima: resiste a graffi e sporco</option>
</select>
<p class="tool-fieldset-title">Colore del codice</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="Colore del codice"/></div>
<p class="tool-fieldset-title">Colore di sfondo</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="Colore di sfondo"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Scrivi un link o un testo.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Scarica SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Scarica PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Un codice che si legge sempre

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>Usa un link corto</h3>
<p>Ogni carattere aggiunge punti. Un link corto dà un codice con moduli grandi, che il telefono legge da più lontano e con poca luce.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>Scuro su chiaro</h3>
<p>Va bene qualsiasi colore, purché il codice sia nettamente più scuro dello sfondo. Un codice chiaro su sfondo scuro manda in confusione molti lettori, per questo lo strumento ti avvisa.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Stampalo abbastanza grande</h3>
<p>Circa 2 cm è il minimo per un codice letto a un braccio di distanza; aggiungi 1 cm ogni 10 cm di distanza di lettura. L'SVG resta nitido a qualsiasi dimensione.</p>
</article>

</div>

</section>

<section class="page-section">

## Perché questo codice non scade mai

Molti siti di codici QR creano un codice "dinamico": il codice contiene un loro link breve, che rimanda al tuo. Così possono contare le scansioni, ma possono anche disattivare il codice quando finisce una prova o scade un abbonamento. È successo a menu, volantini e confezioni già stampati, che hanno smesso di funzionare.

Il codice creato qui è statico. Contiene direttamente il link o il testo, quindi funziona senza questo sito, senza account e senza di me. Il rovescio della medaglia: per cambiare la destinazione serve un codice nuovo. Se pensi di voler cambiare in futuro la destinazione di un codice stampato, fallo puntare a una pagina che gestisci tu e modifica quella pagina.

Vuoi il codice nei colori del tuo marchio, con il logo al centro? Ci pensa il [QR Code Studio](/it/features/qr-scanner/) dell'app gratuita NFC.cool, che scansiona anche ogni tipo di codice QR e di [codice a barre](/it/tools/barcode-generator/). Per il Wi-Fi e i contatti ci sono strumenti dedicati: il [generatore di codici QR per il Wi-Fi](/it/tools/wifi-qr-code-generator/) e il [generatore di codici QR per biglietti da visita](/it/tools/business-card-qr-code-generator/). Oppure fai a meno della fotocamera: un [tag NFC](/it/blog/nfc-tags-beginners-guide/) apre lo stesso link con un semplice avvicinamento.

</section>

<section class="page-hero nfc-reader-cta">

## Scansiona e crea codici QR

Scansiona qualsiasi codice QR o codice a barre, e crea codici con logo e colori personalizzati, nell'app gratuita NFC.cool.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-it&mt=8" class="landing-store-button is-apple" aria-label="Scarica dall'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Scarica NFC.cool dall'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-it" class="landing-store-button is-google" aria-label="Scarica su Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Scarica NFC.cool su Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Domande frequenti sul generatore di codici QR</h2>

<details class="faq-item">
<summary>Questo generatore di codici QR è davvero gratis?</summary>
<p>Sì. Niente account, niente filigrana, nessun limite al numero di codici e nessun piano a pagamento. I codici sono tuoi e puoi usarli ovunque, anche sui prodotti che vendi.</p>
</details>

<details class="faq-item">
<summary>I codici QR scadono?</summary>
<p>No. Il codice contiene direttamente il link o il testo, senza reindirizzamenti in mezzo, quindi funziona finché funziona il link a cui punta.</p>
</details>

<details class="faq-item">
<summary>Posso cambiare il link dopo aver stampato il codice?</summary>
<p>Non nel codice: un codice statico contiene il link con cui è stato creato. Se la destinazione potrebbe cambiare, crea il codice per una pagina del tuo sito e aggiorna quella pagina quando serve.</p>
</details>

<details class="faq-item">
<summary>Quale livello di correzione degli errori scelgo?</summary>
<p>Media va bene per quasi tutte le stampe. Scegli Alta o Massima per codici su superfici ruvide, all'aperto o con un logo stampato al centro; in cambio il codice diventa più fitto. Bassa dà il codice più piccolo e basta su uno schermo.</p>
</details>

<details class="faq-item">
<summary>SVG o PNG?</summary>
<p>SVG per la stampa e i programmi di grafica, perché resta nitido a qualsiasi dimensione. PNG per documenti, presentazioni, messaggi e ovunque serva un'immagine; è largo 1200 pixel.</p>
</details>

<details class="faq-item">
<summary>Vedi quello che scrivo nel codice?</summary>
<p>No. Il codice viene creato nel browser, e niente di quello che scrivi viene caricato online, salvato o contato.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qrgen.empty": "Scrivi un link o un testo.", "qrgen.link": "Apre {url} quando lo scansioni.", "qrgen.text": "Mostra questo testo quando lo scansioni.", "qrgen.dense": "Questo codice è molto fitto. Stampalo largo almeno 3 cm, oppure usa un link più corto.", "qrgen.low": "Questi due colori sono troppo simili: alcune fotocamere non leggeranno il codice. Scurisci il codice o schiarisci lo sfondo.", "qrgen.inverted": "Un codice chiaro su sfondo scuro non si legge su molti telefoni. Inverti i due colori.", "qrgen.label": "Codice QR: {text}", "qr.size": "{b} byte di dati, un codice QR da {m} x {m}.", "qr.tooLong": "È troppo per un solo codice QR. Accorcia il testo, oppure mettilo su una pagina web e crea un codice per il suo link."}</script>
<script type="module" src="/tools/tools.mjs"></script>
