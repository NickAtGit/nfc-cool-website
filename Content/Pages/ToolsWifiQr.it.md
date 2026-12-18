---
title: "Generatore gratuito di codici QR per il Wi-Fi: condividi il Wi-Fi senza dire la password"
slug: "tools/wifi-qr-code-generator"
description: "Crea gratis un codice QR che collega alla tua rete Wi-Fi con una sola scansione, su iPhone e Android. Senza digitare la password. Scaricalo in SVG o PNG e stampalo per casa, bar o ufficio."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Generatore di codici QR per il Wi-Fi

Inserisci il nome della rete e la password e ottieni un codice QR che gli ospiti scansionano con la fotocamera per collegarsi, senza digitare niente e senza dover dettare la password lettera per lettera. È gratis, e la password non esce mai dal browser.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">Nome della rete (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">Password</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="Password" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">Sicurezza</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA, WPA2 o WPA3 (quasi tutte le reti)</option>
<option value="wep">WEP (router vecchi)</option>
<option value="open">Nessuna (rete aperta)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> La rete è nascosta</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Inserisci il nome della tua rete Wi-Fi.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Scarica SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Scarica PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Come si collegano gli ospiti

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>Inquadrano il codice</h3>
<p>Su iPhone e su Android l'app Fotocamera integrata riconosce un codice Wi-Fi. Non serve nessuna app in più.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>Si collegano con un tocco</h3>
<p>Il telefono mostra il nome della rete e un pulsante per collegarsi. Un tocco e sono online, senza mai vedere né digitare la password.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>Stampalo dove te lo chiedono</h3>
<p>Vicino al router, sul frigorifero, sul tavolino di un bar o in una sala riunioni. Per la stampa usa l'SVG: resta nitido a qualsiasi dimensione.</p>
</article>

</div>

</section>

<section class="page-section">

## Ancora più veloce: un tag NFC per il Wi-Fi

Un codice QR ha bisogno della fotocamera. A un tag NFC basta un avvicinamento: i telefoni Android propongono di collegarsi alla rete appena lo toccano. Metti un adesivo accanto al codice QR e ogni ospite sceglie il modo che funziona sul suo telefono. Una tipica rete di casa occupa circa 100 byte, quindi basta il piccolo NTAG213; per la tua te lo dice il [calcolatore della memoria dei tag](/it/tools/nfc-tag-size-calculator/).

L'app gratuita NFC.cool [scrive le reti Wi-Fi sui tag NFC](/it/features/nfc-reader-writer/) su iPhone e Android, e il suo [Studio QR](/it/features/qr-scanner/) trasforma questo codice in uno con i tuoi colori e il tuo logo al centro. Su Android puoi anche scrivere un tag Wi-Fi direttamente in Chrome con il mio [lettore NFC online](/it/online-nfc-reader/).

</section>

<section class="page-hero nfc-reader-cta">

## Il Wi-Fi con un avvicinamento o una scansione

Scrivi il Wi-Fi su un tag NFC, oppure crea un codice QR con logo e colori personalizzati, nell'app gratuita NFC.cool.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-it&mt=8" class="landing-store-button is-apple" aria-label="Scarica dall'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Scarica NFC.cool dall'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-it" class="landing-store-button is-google" aria-label="Scarica su Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Scarica NFC.cool su Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Domande frequenti sui codici QR per il Wi-Fi</h2>

<details class="faq-item">
<summary>I codici QR per il Wi-Fi funzionano su iPhone?</summary>
<p>Sì. La fotocamera dell'iPhone legge i codici QR per il Wi-Fi da iOS 11, e i telefoni Android li leggono con la fotocamera o con Google Lens. Gli ospiti inquadrano il codice e toccano il pulsante per collegarsi.</p>
</details>

<details class="faq-item">
<summary>È sicuro mettere la password del Wi-Fi in un codice QR?</summary>
<p>Il codice contiene la password in chiaro, quindi chiunque lo scansioni può collegarsi, proprio come chiunque legga una password scritta su un foglietto. Mettilo dove metteresti il foglietto, e per i visitatori usa una rete ospiti, se il router ne ha una.</p>
</details>

<details class="faq-item">
<summary>Cosa succede se cambio la password del Wi-Fi?</summary>
<p>Il vecchio codice smette di funzionare, perché la password è dentro il codice. Creane uno nuovo qui e ristampalo. Un <a href="/it/blog/nfc-tags-beginners-guide/">tag NFC</a>, invece di ristamparlo, lo riscrivi.</p>
</details>

<details class="faq-item">
<summary>La password viene inviata da qualche parte?</summary>
<p>No. Il codice viene creato nel browser, e niente di quello che scrivi viene caricato online o salvato.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"wifi.empty": "Inserisci il nome della tua rete Wi-Fi.", "wifi.label": "Codice QR per collegarsi alla rete Wi-Fi {ssid}", "qr.size": "{b} byte di dati, un codice QR da {m} x {m}.", "qr.dense": "Questo codice è molto fitto. Stampalo largo almeno 3 cm.", "qr.tooLong": "È troppo per un solo codice QR. Accorcia il testo, oppure mettilo su una pagina web e crea un codice per il suo link."}</script>
<script type="module" src="/tools/tools.mjs"></script>
