---
title: "Générateur gratuit de QR code Wi-Fi : partagez votre Wi-Fi sans le mot de passe"
slug: "tools/wifi-qr-code-generator"
description: "Créez gratuitement un QR code qui connecte à votre réseau Wi-Fi en un scan, sur iPhone et Android. Plus besoin de taper le mot de passe. Téléchargez-le en SVG ou PNG pour l'imprimer chez vous, dans votre café ou au bureau."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Générateur de QR code Wi-Fi

Saisissez le nom de votre réseau et votre mot de passe, et obtenez un QR code que vos invités scannent avec l'appareil photo pour se connecter, sans rien taper ni épeler le mot de passe. C'est gratuit, et le mot de passe ne quitte jamais votre navigateur.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">Nom du réseau (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">Mot de passe</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="Mot de passe" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">Sécurité</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA, WPA2 ou WPA3 (la plupart des réseaux)</option>
<option value="wep">WEP (anciens routeurs)</option>
<option value="open">Aucune (réseau ouvert)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> Le réseau est masqué</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Saisissez le nom de votre réseau Wi-Fi.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Télécharger le SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Télécharger le PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Comment vos invités se connectent

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>Pointer l'appareil photo</h3>
<p>Sur iPhone comme sur Android, l'app Appareil photo intégrée reconnaît un code Wi-Fi. Aucune app supplémentaire n'est nécessaire.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>Appuyer sur Rejoindre</h3>
<p>Le téléphone affiche le nom du réseau et un bouton pour le rejoindre. Un appui et ils sont en ligne, sans jamais voir ni taper le mot de passe.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>L'imprimer là où l'on vous le demande</h3>
<p>Près du routeur, sur le frigo, sur une table de café ou dans une salle de réunion. Utilisez le SVG pour l'impression : il reste net à toutes les tailles.</p>
</article>

</div>

</section>

<section class="page-section">

## Encore plus rapide : un tag NFC Wi-Fi

Un QR code a besoin de l'appareil photo. Un tag NFC n'a besoin que d'un simple contact : les téléphones Android proposent de rejoindre le réseau dès qu'ils le touchent. Placez un autocollant à côté du QR code, et chaque invité peut choisir la méthode qui marche sur son téléphone. Un réseau domestique typique prend environ 100 octets, le petit NTAG213 suffit donc ; le [calculateur de taille de tag](/fr/tools/nfc-tag-size-calculator/) vous le dit pour le vôtre.

L'app NFC.cool gratuite [écrit des réseaux Wi-Fi sur des tags NFC](/fr/features/nfc-reader-writer/) sur iPhone et Android, et son [Studio de QR codes](/fr/features/qr-scanner/) transforme ce code en un code à vos couleurs, avec votre logo au centre. Sur Android, vous pouvez aussi écrire un tag Wi-Fi directement dans Chrome avec mon [lecteur NFC en ligne](/fr/online-nfc-reader/).

</section>

<section class="page-hero nfc-reader-cta">

## Le Wi-Fi d'un contact ou d'un scan

Écrivez votre Wi-Fi sur un tag NFC, ou créez un QR code avec votre logo et vos couleurs, dans l'app NFC.cool gratuite.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-fr&mt=8" class="landing-store-button is-apple" aria-label="Télécharger dans l'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Télécharger NFC.cool dans l'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-fr" class="landing-store-button is-google" aria-label="Disponible sur Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool sur Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ du QR code Wi-Fi</h2>

<details class="faq-item">
<summary>Les QR codes Wi-Fi fonctionnent-ils sur iPhone ?</summary>
<p>Oui. L'appareil photo de l'iPhone lit les QR codes Wi-Fi depuis iOS 11, et les téléphones Android les lisent avec l'appareil photo ou avec Google Lens. Vos invités pointent l'appareil photo et appuient pour rejoindre le réseau.</p>
</details>

<details class="faq-item">
<summary>Est-il sûr de mettre mon mot de passe Wi-Fi dans un QR code ?</summary>
<p>Le code contient le mot de passe en clair, donc quiconque le scanne peut se connecter, exactement comme quiconque lit un mot de passe sur un papier. Placez-le là où vous mettriez ce papier, et utilisez un réseau invité pour vos visiteurs si votre routeur en propose un.</p>
</details>

<details class="faq-item">
<summary>Que se passe-t-il si je change mon mot de passe Wi-Fi ?</summary>
<p>L'ancien code ne fonctionne plus, puisque le mot de passe est dedans. Créez un nouveau code ici et réimprimez-le. Un <a href="/fr/blog/nfc-tags-beginners-guide/">tag NFC</a>, lui, peut être réécrit au lieu d'être réimprimé.</p>
</details>

<details class="faq-item">
<summary>Mon mot de passe est-il envoyé quelque part ?</summary>
<p>Non. Le code est créé dans votre navigateur, et rien de ce que vous tapez n'est envoyé en ligne ni stocké.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"wifi.empty": "Saisissez le nom de votre réseau Wi-Fi.", "wifi.label": "QR code qui connecte au réseau Wi-Fi {ssid}", "qr.size": "{b} octets de données, un QR code de {m} x {m}.", "qr.dense": "Ce code est dense. Imprimez-le sur au moins 3 cm de large, ou laissez de côté l'adresse et la note.", "qr.tooLong": "C'est trop pour un seul QR code. Raccourcissez le texte, ou mettez-le sur une page web et créez un code pour son lien."}</script>
<script type="module" src="/tools/tools.mjs"></script>
