---
title: "Générateur de QR code gratuit : sans inscription, sans date d'expiration"
slug: "tools/qr-code-generator"
description: "Créez gratuitement un QR code pour n'importe quel lien ou texte, dans vos couleurs, et téléchargez-le en SVG ou PNG. Sans inscription, sans pistage, et le code n'expire jamais, car il pointe directement vers votre lien."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Générateur de QR code

Collez un lien ou tapez un texte, et obtenez tout de suite un QR code à imprimer ou à partager. C'est gratuit, il n'y a pas de compte à créer, et le code fonctionne pour toujours : il contient votre lien lui-même, pas une redirection par le serveur de quelqu'un d'autre.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">Lien ou texte</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">Correction d'erreurs</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">Faible : le plus petit code, pour les écrans</option>
<option value="M" selected>Moyenne : convient à la plupart des impressions</option>
<option value="Q">Élevée : surfaces rugueuses et extérieur</option>
<option value="H">Maximale : résiste aux rayures et à la saleté</option>
</select>
<p class="tool-fieldset-title">Couleur du code</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="Couleur du code"/></div>
<p class="tool-fieldset-title">Couleur de fond</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="Couleur de fond"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Saisissez un lien ou un texte.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Télécharger le SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Télécharger le PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Un code qui se scanne à tous les coups

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>Gardez le lien court</h3>
<p>Chaque caractère ajoute des points. Un lien court donne un code aux gros modules, qu'un téléphone lit de plus loin et sous un mauvais éclairage.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>Foncé sur clair</h3>
<p>Toutes les couleurs conviennent si le code est nettement plus foncé que son fond. Un code clair sur fond foncé perturbe beaucoup de lecteurs, l'outil vous prévient donc.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Imprimez-le assez grand</h3>
<p>Comptez environ 2 cm au minimum pour un code lu à bout de bras, et 1 cm de plus par tranche de 10 cm de distance de lecture. Le SVG reste net à toutes les tailles.</p>
</article>

</div>

</section>

<section class="page-section">

## Pourquoi ce code n'expire jamais

Beaucoup de sites de QR codes créent un code « dynamique » : le code contient leur lien court, qui redirige vers le vôtre. Cela leur permet de compter les scans, et aussi de désactiver votre code à la fin d'un essai ou quand un abonnement n'est pas renouvelé. Des menus, des flyers et des emballages imprimés ont cessé de fonctionner de cette façon.

Le code créé ici est statique. Il contient votre lien ou votre texte lui-même, il fonctionne donc sans ce site, sans compte et sans moi. La contrepartie : pour changer sa destination, vous créez un nouveau code. Si vous voulez pouvoir modifier plus tard la destination d'un code imprimé, faites-le pointer vers une page que vous gérez, et modifiez cette page.

Vous voulez le code aux couleurs de votre marque, avec votre logo au centre ? Le [QR Code Studio](/fr/features/qr-scanner/) de l'app gratuite NFC.cool le fait, et l'app scanne aussi tous les types de QR codes et de [codes-barres](/fr/tools/barcode-generator/). Pour le Wi-Fi et les coordonnées, il existe des outils dédiés : le [générateur de QR code Wi-Fi](/fr/tools/wifi-qr-code-generator/) et le [générateur de QR code pour carte de visite](/fr/tools/business-card-qr-code-generator/). Ou passez-vous complètement de l'appareil photo : un [tag NFC](/fr/blog/nfc-tags-beginners-guide/) ouvre le même lien d'un simple contact.

</section>

<section class="page-hero nfc-reader-cta">

## Scannez et créez des QR codes

Scannez n'importe quel QR code ou code-barres, et créez des codes avec votre logo et vos couleurs, dans l'app NFC.cool gratuite.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-fr&mt=8" class="landing-store-button is-apple" aria-label="Télécharger dans l'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Télécharger NFC.cool dans l'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-fr" class="landing-store-button is-google" aria-label="Disponible sur Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool sur Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ du générateur de QR code</h2>

<details class="faq-item">
<summary>Ce générateur de QR code est-il vraiment gratuit ?</summary>
<p>Oui. Pas de compte, pas de filigrane, pas de limite au nombre de codes et pas d'offre payante. Les codes sont à vous et vous pouvez les utiliser partout, y compris sur des produits que vous vendez.</p>
</details>

<details class="faq-item">
<summary>Les QR codes expirent-ils ?</summary>
<p>Non. Le code contient directement votre lien ou votre texte, sans redirection intermédiaire, il fonctionne donc aussi longtemps que le lien vers lequel il pointe.</p>
</details>

<details class="faq-item">
<summary>Puis-je changer le lien après avoir imprimé le code ?</summary>
<p>Pas dans le code lui-même : un code statique contient le lien avec lequel il a été créé. Si la destination risque de changer, créez le code pour une page de votre propre site, et mettez cette page à jour quand vous en avez besoin.</p>
</details>

<details class="faq-item">
<summary>Quel niveau de correction d'erreurs choisir ?</summary>
<p>Moyenne convient à la plupart des impressions. Choisissez Élevée ou Maximale pour des codes sur des surfaces rugueuses, en extérieur ou avec un logo imprimé au centre ; en échange, le code devient plus dense. Faible donne le plus petit code et suffit sur un écran.</p>
</details>

<details class="faq-item">
<summary>SVG ou PNG ?</summary>
<p>Le SVG pour l'impression et les logiciels de mise en page, car il reste net à toutes les tailles. Le PNG pour les documents, les présentations, les messages et partout où il faut une image ; il fait 1200 pixels de large.</p>
</details>

<details class="faq-item">
<summary>Voyez-vous ce que je mets dans le code ?</summary>
<p>Non. Le code est créé dans votre navigateur, et rien de ce que vous tapez n'est envoyé en ligne, stocké ni compté.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qrgen.empty": "Saisissez un lien ou un texte.", "qrgen.link": "Ouvre {url} quand on le scanne.", "qrgen.text": "Affiche ce texte quand on le scanne.", "qrgen.dense": "Ce code est dense. Imprimez-le sur au moins 3 cm de large, ou utilisez un lien plus court.", "qrgen.low": "Ces deux couleurs sont trop proches : certains appareils photo ne liront pas le code. Foncez le code ou éclaircissez le fond.", "qrgen.inverted": "Un code clair sur fond foncé ne se scanne pas sur beaucoup de téléphones. Inversez les deux couleurs.", "qrgen.label": "QR code : {text}", "qr.size": "{b} octets de données, un QR code de {m} x {m}.", "qr.tooLong": "C'est trop pour un seul QR code. Raccourcissez le texte, ou mettez-le sur une page web et créez un code pour son lien."}</script>
<script type="module" src="/tools/tools.mjs"></script>
