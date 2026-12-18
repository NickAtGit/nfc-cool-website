---
title: "Generatore gratuito di codici QR per biglietti da visita (QR vCard)"
slug: "tools/business-card-qr-code-generator"
description: "Crea gratis un codice QR vCard per il tuo biglietto da visita. Chi lo scansiona salva in rubrica nome, telefono, email e azienda con un tocco. Scaricalo in SVG o PNG, senza registrazione."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Generatore di codici QR per biglietti da visita

Inserisci i dati e ottieni un codice QR che ti salva come contatto: chi lo scansiona tocca una volta e nome, numero ed email sono nel suo telefono. È gratis, non chiede registrazione e i dati non escono mai dal browser.

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="Nome" aria-label="Nome" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="Cognome" aria-label="Cognome" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="Ruolo" aria-label="Ruolo" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Azienda" aria-label="Azienda" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="Cellulare" aria-label="Cellulare" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="Telefono di lavoro" aria-label="Telefono di lavoro"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="Email" aria-label="Email" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="Sito web" aria-label="Sito web" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">Indirizzo (facoltativo)</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="Via e numero civico" aria-label="Via e numero civico" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="CAP" aria-label="CAP" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="Città" aria-label="Città" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="Paese" aria-label="Paese" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Aggiungi almeno un nome o un cognome.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Scarica SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Scarica PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Stamparlo sul biglietto da visita

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>Per la stampa usa l'SVG</h3>
<p>L'SVG è vettoriale, quindi resta nitido a qualsiasi dimensione. Mandalo alla tipografia o trascinalo in Canva, Illustrator o InDesign. Il PNG, largo 1200 pixel, è per le presentazioni, le email e il web.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>Stampalo abbastanza grande</h3>
<p>Tienilo largo almeno 2 cm, e 3 cm se compili molti campi, perché ogni campo in più rende il codice più fitto. Lascia il bordo bianco intorno: agli scanner serve quella zona di rispetto.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Scansionalo prima di stampare</h3>
<p>Inquadra lo schermo con la fotocamera del telefono e controlla che ti proponga di aggiungere un contatto con i dati giusti. Una prova costa un secondo; una scatola di biglietti ristampati costa molto di più.</p>
</article>

</div>

</section>

<section class="page-section">

## Il limite di un codice QR vCard

Un codice QR vCard contiene direttamente i tuoi dati, quindi non può mai cambiare. Nuovo numero, nuovo lavoro, nuova email: ogni biglietto stampato è superato, e l'unico rimedio è ristamparlo. Il <a href="/it/tools/business-card-cost-calculator/">calcolatore del costo dei biglietti da visita</a> mostra quanto pesano queste ristampe per un team.

Per questo ho creato un biglietto diverso. Con la mia app **NFC.cool Business Card**, il codice QR e la card NFC rimandano al tuo biglietto digitale invece di portarne una copia. Quando qualcosa cambia, modifichi il biglietto una volta sola, e ogni codice QR e tag che hai consegnato mostra i dati aggiornati. Chi ti incontra ti salva comunque in rubrica con un tocco, e il piano gratuito lo include.

<div class="tap-cta-buttons">
<a href="/it/business-card/" class="landing-cta-button">Scopri l'app Business Card</a>
<a href="/it/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">NFC o codice QR?</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## Un codice QR che non invecchia mai

Crea gratis il tuo biglietto da visita digitale su iPhone o Android. Condividilo con un codice QR, via NFC o con un link, e modificalo quando vuoi.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-it&mt=8" class="landing-store-button is-apple" aria-label="Scarica dall'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Scarica NFC.cool Business Card dall'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-it" class="landing-store-button is-google" aria-label="Scarica su Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Scarica NFC.cool Business Card su Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Domande frequenti sui codici QR per biglietti da visita</h2>

<details class="faq-item">
<summary>Cosa succede quando qualcuno scansiona il codice QR?</summary>
<p>L'app Fotocamera di iPhone e Android riconosce la scheda contatto e propone di aggiungerla. Basta un tocco e il tuo nome, i numeri di telefono, l'email, l'azienda e il sito web finiscono in rubrica. Non servono app né connessione a internet.</p>
</details>

<details class="faq-item">
<summary>Il codice QR scade?</summary>
<p>No. I tuoi dati sono dentro il codice stesso, quindi funziona per sempre, senza account e senza server alle spalle. Il rovescio della medaglia è che non si può aggiornare: se i dati cambiano, ne crei uno nuovo.</p>
</details>

<details class="faq-item">
<summary>Quale formato devo scaricare?</summary>
<p>SVG per tutto quello che va in stampa, perché è vettoriale e resta nitido a qualsiasi dimensione. PNG per presentazioni, email e siti web.</p>
</details>

<details class="faq-item">
<summary>Posso mettere il mio logo nel codice QR?</summary>
<p>Non in questo: il codice resta semplice perché si scansioni anche da un biglietto piccolo. Un <a href="/it/business-card/">biglietto da visita digitale</a> mostra logo e colori quando qualcuno lo apre, e il suo codice QR resta piccolo perché contiene solo un link.</p>
</details>

<details class="faq-item">
<summary>È davvero gratis?</summary>
<p>Sì, senza registrazione, senza filigrana e senza limiti. Il codice viene creato nel browser e i dati non vengono mai caricati online.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qr.empty": "Aggiungi almeno un nome o un cognome.", "qr.size": "{b} byte di dati, un codice QR da {m} x {m}.", "qr.dense": "Questo codice è molto fitto. Stampalo largo almeno 3 cm, oppure togli l'indirizzo e la nota.", "qr.label": "Codice QR che salva {name} come contatto", "qr.tooLong": "È troppo per un solo codice QR. Accorcia il testo, oppure mettilo su una pagina web e crea un codice per il suo link."}</script>
<script type="module" src="/tools/tools.mjs"></script>
