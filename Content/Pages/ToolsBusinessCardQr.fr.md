---
title: "Générateur gratuit de QR code pour carte de visite (QR vCard)"
slug: "tools/business-card-qr-code-generator"
description: "Créez gratuitement un QR code vCard pour votre carte de visite. Quiconque le scanne enregistre votre nom, votre téléphone, votre e-mail et votre entreprise dans ses contacts d'un seul geste. Téléchargement en SVG ou PNG, sans inscription."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Générateur de QR code pour carte de visite

Saisissez vos coordonnées et obtenez un QR code qui vous enregistre comme contact : la personne qui le scanne appuie une fois, et votre nom, votre numéro et votre e-mail sont dans son téléphone. C'est gratuit, sans inscription, et vos coordonnées ne quittent jamais votre navigateur.

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="Prénom" aria-label="Prénom" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="Nom" aria-label="Nom" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="Poste" aria-label="Poste" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Entreprise" aria-label="Entreprise" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="Mobile" aria-label="Mobile" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="Téléphone professionnel" aria-label="Téléphone professionnel"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="E-mail" aria-label="E-mail" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="Site web" aria-label="Site web" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">Adresse (facultatif)</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="Rue" aria-label="Rue" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="Code postal" aria-label="Code postal" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="Ville" aria-label="Ville" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="Pays" aria-label="Pays" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Ajoutez au moins un prénom ou un nom.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Télécharger le SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Télécharger le PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## L'imprimer sur votre carte de visite

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>Utilisez le SVG pour l'impression</h3>
<p>Le SVG est un format vectoriel, il reste donc net à toutes les tailles. Envoyez-le à votre imprimeur ou glissez-le dans Canva, Illustrator ou InDesign. Le PNG, de 1200 pixels de large, sert pour les présentations, les e-mails et le web.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>Imprimez-le assez grand</h3>
<p>Gardez-le à au moins 2 cm de large, et 3 cm si vous remplissez beaucoup de champs, car chaque champ supplémentaire rend le code plus dense. Laissez la marge blanche autour : les scanners ont besoin de cette zone de silence.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Scannez-le avant d'imprimer</h3>
<p>Pointez l'appareil photo de votre téléphone vers l'écran et vérifiez qu'il propose d'ajouter un contact avec les bonnes coordonnées. Un test prend une seconde ; une boîte de cartes réimprimées coûte bien plus cher.</p>
</article>

</div>

</section>

<section class="page-section">

## Le piège du QR code vCard

Un QR code vCard contient vos coordonnées elles-mêmes, il ne peut donc jamais changer. Nouveau numéro, nouveau poste, nouvel e-mail : chaque carte imprimée est périmée, et la seule solution est de réimprimer. Le <a href="/fr/tools/business-card-cost-calculator/">calculateur du coût des cartes de visite</a> montre ce que ces réimpressions représentent pour une équipe.

C'est pour cela que j'ai créé un autre genre de carte. Avec mon app **NFC.cool Business Card**, votre QR code et votre carte NFC pointent vers votre carte numérique au lieu d'en contenir une copie. Quand quelque chose change, vous modifiez la carte une seule fois, et chaque QR code et chaque tag que vous avez distribué affiche les nouvelles coordonnées. On vous enregistre toujours dans ses contacts d'un seul geste, et c'est inclus dans le forfait Free.

<div class="tap-cta-buttons">
<a href="/fr/business-card/" class="landing-cta-button">Découvrir l'app Business Card</a>
<a href="/fr/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">NFC ou QR code ?</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## Un QR code qui ne se périme jamais

Créez gratuitement votre carte de visite numérique sur iPhone ou Android. Partagez-la par QR code, d'un simple contact NFC ou par lien, et modifiez-la quand vous voulez.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-fr&mt=8" class="landing-store-button is-apple" aria-label="Télécharger dans l'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Télécharger NFC.cool Business Card dans l'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-fr" class="landing-store-button is-google" aria-label="Disponible sur Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool Business Card sur Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ du QR code pour carte de visite</h2>

<details class="faq-item">
<summary>Que se passe-t-il quand quelqu'un scanne le QR code ?</summary>
<p>L'app Appareil photo de l'iPhone et d'Android reconnaît la carte de contact et propose de l'ajouter. Un appui, et votre nom, vos numéros de téléphone, votre e-mail, votre entreprise et votre site web sont enregistrés dans ses contacts. Aucune app ni aucune connexion internet ne sont nécessaires.</p>
</details>

<details class="faq-item">
<summary>Le QR code expire-t-il ?</summary>
<p>Non. Vos coordonnées sont dans le code lui-même, il fonctionne donc pour toujours, sans compte ni serveur derrière. Le revers de la médaille, c'est qu'il ne peut pas être mis à jour : si vos coordonnées changent, vous en créez un nouveau.</p>
</details>

<details class="faq-item">
<summary>Quel format dois-je télécharger ?</summary>
<p>Le SVG pour tout ce qui s'imprime, car c'est un format vectoriel qui reste net à toutes les tailles. Le PNG pour les présentations, les e-mails et les sites web.</p>
</details>

<details class="faq-item">
<summary>Puis-je mettre mon logo dans le QR code ?</summary>
<p>Pas dans celui-ci : il garde un code sobre pour qu'il se scanne même sur une petite carte. Une <a href="/fr/business-card/">carte de visite numérique</a> affiche votre logo et vos couleurs quand on l'ouvre, et son QR code reste petit car il ne contient qu'un lien.</p>
</details>

<details class="faq-item">
<summary>C'est vraiment gratuit ?</summary>
<p>Oui, sans inscription, sans filigrane et sans limite. Le code est créé dans votre navigateur et vos coordonnées ne sont jamais envoyées en ligne.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qr.empty": "Ajoutez au moins un prénom ou un nom.", "qr.size": "{b} octets de données, un QR code de {m} x {m}.", "qr.dense": "Ce code est dense. Imprimez-le sur au moins 3 cm de large, ou laissez de côté l'adresse et la note.", "qr.label": "QR code qui enregistre {name} comme contact", "qr.tooLong": "C'est trop pour un seul QR code. Raccourcissez le texte, ou mettez-le sur une page web et créez un code pour son lien."}</script>
<script type="module" src="/tools/tools.mjs"></script>
