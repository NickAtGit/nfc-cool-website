---
title: "Générateur de code-barres gratuit : 90 types, d'EAN-13 à Data Matrix"
slug: "tools/barcode-generator"
description: "Créez gratuitement un code-barres parmi 90 types : EAN-13, UPC-A, Code 128, Code 39, ITF-14, GS1-128, ISBN, Data Matrix, PDF417, Aztec, codes postaux et plus. Téléchargez-le en SVG ou PNG. Sans inscription, rien n'est envoyé en ligne."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Générateur de code-barres

Choisissez l'un des 90 types de codes-barres, saisissez le numéro ou le texte et téléchargez un code-barres qui se scanne : codes produits, étiquettes d'expédition, étiquettes de stock, codes 2D et codes postaux. Pour les numéros de produit, la clé de contrôle est ajoutée pour vous. Gratuit, sans compte, et rien de ce que vous tapez ne quitte votre navigateur.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">Type de code-barres</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="Produits en magasin">
<option value="ean13" data-kind="linear" data-example="400638133393" selected>EAN-13</option>
<option value="upca" data-kind="linear" data-example="03600029145">UPC-A</option>
<option value="ean8" data-kind="linear" data-example="9638507">EAN-8</option>
<option value="upce" data-kind="linear" data-example="0123456">UPC-E</option>
<option value="isbn" data-kind="linear" data-example="978-1-56581-231-4">ISBN</option>
<option value="issn" data-kind="linear" data-example="0311-175X 00">ISSN</option>
<option value="ismn" data-kind="linear" data-example="979-0-2605-3211-3">ISMN</option>
<option value="ean5" data-kind="linear" data-example="90200">EAN-5 (add-on)</option>
<option value="ean2" data-kind="linear" data-example="05">EAN-2 (add-on)</option>
<option value="databaromni" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Omnidirectional</option>
<option value="databarstacked" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked</option>
<option value="databarstackedomni" data-kind="postal" data-example="(01)09521234543213">GS1 DataBar Stacked Omnidirectional</option>
<option value="databartruncated" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Truncated</option>
<option value="databarlimited" data-kind="linear" data-example="(01)09521234543213">GS1 DataBar Limited</option>
<option value="databarexpanded" data-kind="linear" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded</option>
<option value="databarexpandedstacked" data-kind="postal" data-example="(01)09521234543213(3103)000123">GS1 DataBar Expanded Stacked</option>
</optgroup>
<optgroup label="Expédition et logistique">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="Étiquettes, stocks et industrie">
<option value="code128" data-kind="linear" data-example="SHELF-A12-0042">Code 128</option>
<option value="code39" data-kind="linear" data-example="ASSET-0042">Code 39</option>
<option value="code39ext" data-kind="linear" data-example="Asset-42">Code 39 Extended</option>
<option value="code93" data-kind="linear" data-example="TEST93" data-options="includecheck=true">Code 93</option>
<option value="code93ext" data-kind="linear" data-example="Test-93" data-options="includecheck=true">Code 93 Extended</option>
<option value="rationalizedCodabar" data-kind="linear" data-example="A0123456789B">Codabar</option>
<option value="code11" data-kind="linear" data-example="0123456789" data-options="includecheck=true">Code 11</option>
<option value="msi" data-kind="linear" data-example="0123456709" data-options="includecheck=true">MSI Plessey</option>
<option value="plessey" data-kind="linear" data-example="01234ABCD">Plessey</option>
<option value="telepen" data-kind="linear" data-example="Telepen">Telepen</option>
<option value="telepennumeric" data-kind="linear" data-example="01234567">Telepen Numeric</option>
<option value="code2of5" data-kind="linear" data-example="0123456789">Standard 2 of 5</option>
<option value="industrial2of5" data-kind="linear" data-example="0123456789">Industrial 2 of 5</option>
<option value="iata2of5" data-kind="linear" data-example="0123456789">IATA 2 of 5</option>
<option value="matrix2of5" data-kind="linear" data-example="0123456789">Matrix 2 of 5</option>
<option value="coop2of5" data-kind="linear" data-example="0123456789">COOP 2 of 5</option>
<option value="datalogic2of5" data-kind="linear" data-example="0123456789">Datalogic 2 of 5</option>
<option value="bc412" data-kind="linear" data-example="BC412SEMI">BC412</option>
<option value="channelcode" data-kind="linear" data-example="3493">Channel Code</option>
<option value="posicode" data-kind="linear" data-example="ABC123">PosiCode</option>
</optgroup>
<optgroup label="Santé">
<option value="pharmacode" data-kind="postal" data-example="117480">Pharmacode</option>
<option value="pharmacode2" data-kind="postal" data-example="117480">Two-track Pharmacode</option>
<option value="code32" data-kind="linear" data-example="01234567">Italian Pharmacode (Code 32)</option>
<option value="pzn" data-kind="linear" data-example="123456">PZN (Pharmazentralnummer)</option>
<option value="hibccode128" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 128</option>
<option value="hibccode39" data-kind="linear" data-example="A123BJC5D6E71">HIBC Code 39</option>
<option value="hibcdatamatrix" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix</option>
<option value="hibcdatamatrixrectangular" data-kind="2d" data-example="A123BJC5D6E71">HIBC Data Matrix Rectangular</option>
<option value="hibcqrcode" data-kind="2d" data-example="A123BJC5D6E71">HIBC QR Code</option>
<option value="hibcpdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC PDF417</option>
<option value="hibcmicropdf417" data-kind="2d" data-example="A123BJC5D6E71">HIBC MicroPDF417</option>
<option value="hibcazteccode" data-kind="2d" data-example="A123BJC5D6E71">HIBC Aztec Code</option>
<option value="hibccodablockf" data-kind="2d" data-example="A123BJC5D6E71">HIBC Codablock F</option>
</optgroup>
<optgroup label="Codes 2D">
<option value="qrcode" data-kind="2d" data-example="https://nfc.cool">QR Code</option>
<option value="microqrcode" data-kind="2d" data-example="1234">Micro QR Code</option>
<option value="rectangularmicroqrcode" data-kind="2d" data-example="1234" data-options="version=R13x77">rMQR (Rectangular Micro QR)</option>
<option value="datamatrix" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix</option>
<option value="datamatrixrectangular" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular</option>
<option value="datamatrixrectangularextension" data-kind="2d" data-example="Hello from NFC.cool">Data Matrix Rectangular Extension (DMRE)</option>
<option value="pdf417" data-kind="2d" data-example="Hello from NFC.cool">PDF417</option>
<option value="pdf417compact" data-kind="2d" data-example="Hello from NFC.cool">Compact PDF417</option>
<option value="micropdf417" data-kind="2d" data-example="Hello from NFC.cool">MicroPDF417</option>
<option value="azteccode" data-kind="2d" data-example="Hello from NFC.cool">Aztec Code</option>
<option value="azteccodecompact" data-kind="2d" data-example="1234">Compact Aztec Code</option>
<option value="aztecrune" data-kind="2d" data-example="25">Aztec Rune</option>
<option value="maxicode" data-kind="2d" data-example="Hello from NFC.cool">MaxiCode</option>
<option value="dotcode" data-kind="2d" data-example="Hello from NFC.cool">DotCode</option>
<option value="hanxin" data-kind="2d" data-example="Hello from NFC.cool">Han Xin</option>
<option value="codeone" data-kind="2d" data-example="Hello from NFC.cool">Code One</option>
<option value="ultracode" data-kind="2d" data-example="Hello from NFC.cool">Ultracode</option>
<option value="code16k" data-kind="2d" data-example="Hello from NFC.cool">Code 16K</option>
<option value="code49" data-kind="2d" data-example="HELLO 49">Code 49</option>
<option value="codablockf" data-kind="2d" data-example="Hello from NFC.cool">Codablock F</option>
<option value="gs1datamatrix" data-kind="2d" data-example="(01)09521234543213(17)280101(10)ABC123">GS1 DataMatrix</option>
<option value="gs1datamatrixrectangular" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DataMatrix Rectangular</option>
<option value="gs1qrcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 QR Code</option>
<option value="gs1dotcode" data-kind="2d" data-example="(01)09521234543213(10)ABC123">GS1 DotCode</option>
<option value="gs1dldatamatrix" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link Data Matrix</option>
<option value="gs1dlqrcode" data-kind="2d" data-example="https://id.gs1.org/01/09521234543213">GS1 Digital Link QR Code</option>
</optgroup>
<optgroup label="Courrier">
<option value="onecode" data-kind="postal" data-example="0123456709498765432101234567891">USPS Intelligent Mail</option>
<option value="postnet" data-kind="postal" data-example="01234">USPS POSTNET</option>
<option value="planet" data-kind="postal" data-example="01234567890">USPS PLANET</option>
<option value="royalmail" data-kind="postal" data-example="LE28HS9Z">Royal Mail 4-State (RM4SCC)</option>
<option value="kix" data-kind="postal" data-example="1231FZ13XHS">PostNL KIX</option>
<option value="japanpost" data-kind="postal" data-example="6540123789-A-K-Z">Japan Post</option>
<option value="auspost" data-kind="postal" data-example="5956439111ABA 9">Australia Post</option>
<option value="daft" data-kind="postal" data-example="FADT">DAFT</option>
</optgroup>
</select>
<label class="tool-label tool-label-spaced" for="bg-value">Numéro ou texte</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> Afficher le texte sous les barres</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>Saisissez le numéro ou le texte de votre code-barres, par exemple 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>Télécharger le SVG</button>
<button type="button" class="landing-cta-button" data-bc-png>Télécharger le PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Quel code-barres me faut-il ?

<div class="table-scroll">

| Type | Contenu | Usage |
| --- | --- | --- |
| EAN-13 | 12 chiffres et une clé de contrôle | Produits vendus en magasin partout dans le monde |
| UPC-A | 11 chiffres et une clé de contrôle | Produits vendus en magasin aux États-Unis et au Canada |
| EAN-8, UPC-E | 7 ou 6 chiffres et une clé de contrôle | Petits emballages sans place pour un code en taille normale |
| ISBN, ISSN, ISMN | Un numéro de livre, de revue ou de partition | Livres, magazines et partitions |
| GS1-128, ITF-14, SSCC-18 | Numéros de produit, lots, dates, numéros d'expédition | Cartons, palettes et étiquettes d'expédition |
| Code 128 | Lettres, chiffres et symboles | Étiquettes de stock et de rayon, numéros de série, tout usage interne |
| Code 39 | Majuscules, chiffres et quelques symboles | Anciens systèmes, badges, étiquettes d'inventaire |
| QR Code, Data Matrix | Jusqu'à quelques milliers de caractères | Liens, billets, et codes minuscules sur des pièces et des emballages |
| PDF417, Aztec | Jusqu'à environ mille caractères | Cartes d'embarquement, cartes d'identité, billets de train |

</div>

Le menu propose aussi GS1 DataBar pour les produits frais, Codabar pour les bibliothèques et les banques de sang, les codes pharmaceutiques (Pharmacode, PZN, Code 32), les codes HIBC pour les dispositifs médicaux, et les codes que les services postaux impriment sur le courrier, comme USPS Intelligent Mail, Royal Mail et Japan Post. Chaque type affiche un exemple de ce qu'il accepte quand vous le choisissez.

Pour vendre un produit en magasin, son numéro EAN ou UPC doit venir de GS1, l'organisme qui attribue les numéros de produit, via un préfixe d'entreprise enregistré à votre nom. Un numéro inventé peut appartenir au produit de quelqu'un d'autre, et les distributeurs vérifient. Pour votre propre stock, vos rayons, votre matériel et vos événements, n'importe quel numéro ou texte en Code 128 convient : il doit seulement avoir un sens pour votre propre système.

</section>

<section class="page-section">

## L'imprimer pour qu'il se scanne

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>Gardez la marge blanche</h3>
<p>L'espace vide autour du code en fait partie. Les lecteurs en ont besoin pour repérer où le code commence, alors ne le rognez jamais et n'imprimez pas de texte collé aux barres.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Redimensionnez, sans déformer</h3>
<p>Redimensionnez le code-barres de façon proportionnelle. Étirer seulement sa largeur change le rapport entre barres fines et barres épaisses, et le code devient illisible. Un EAN-13 mesure 37 mm de large à sa taille standard.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Testez-le avant le tirage</h3>
<p>Imprimez un exemplaire et scannez-le avec votre téléphone avant d'en commander mille. Le noir sur blanc est le plus sûr ; des barres rouges sont invisibles pour beaucoup de lecteurs laser.</p>
</article>

</div>

</section>

<section class="page-section">

## Scanner des codes-barres avec votre téléphone

L'app gratuite NFC.cool intègre un [scanner de codes-barres](/fr/features/barcode-scanner/) qui lit EAN, UPC, Code 128, Code 39, ITF, Codabar, PDF417, Aztec, Data Matrix et plus, l'un après l'autre en mode par lots pour les inventaires, et qui peut rechercher un numéro de produit pour vous. Besoin d'un code qui contient un lien ? Utilisez le [générateur de QR code](/fr/tools/qr-code-generator/) : il est fait pour ça, et vous choisissez les couleurs.

</section>

<section class="page-hero nfc-reader-cta">

## Scannez tous les codes-barres

Scannez codes-barres et QR codes, un par un ou tout un rayon d'affilée, dans l'app NFC.cool gratuite.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-fr&mt=8" class="landing-store-button is-apple" aria-label="Télécharger dans l'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Télécharger NFC.cool dans l'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-fr" class="landing-store-button is-google" aria-label="Disponible sur Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool sur Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ du générateur de code-barres</h2>

<details class="faq-item">
<summary>Quels types de codes-barres puis-je créer ?</summary>
<p>90 au total : les codes du commerce (EAN, UPC, ISBN, GS1 DataBar), les codes d'expédition (GS1-128, ITF-14, SSCC-18), les codes génériques (Code 128, Code 39, Code 93, Codabar, 2 of 5 et plus), des codes du secteur de la santé, des codes 2D (QR Code, Data Matrix, PDF417, Aztec, MaxiCode, DotCode, Han Xin) et les codes postaux des États-Unis, du Royaume-Uni, des Pays-Bas, du Japon et de l'Australie.</p>
</details>

<details class="faq-item">
<summary>Qu'est-ce qu'une clé de contrôle ?</summary>
<p>Le dernier chiffre d'un numéro EAN, UPC ou ITF-14. Il est calculé à partir des autres chiffres, ce qui permet au lecteur de savoir s'il en a mal lu un. Saisissez le numéro sans elle et l'outil l'ajoute ; saisissez-le avec et l'outil la vérifie.</p>
</details>

<details class="faq-item">
<summary>Puis-je utiliser ces codes-barres sur des produits que je vends ?</summary>
<p>L'image du code-barres est à vous, utilisez-la où vous voulez. Ce qui compte, c'est le numéro : les magasins et les places de marché attendent un EAN ou un UPC enregistré au nom de votre entreprise auprès de GS1. Une fois ce numéro obtenu, cet outil en dessine le code-barres.</p>
</details>

<details class="faq-item">
<summary>Comment écrire des données GS1 ?</summary>
<p>Mettez chaque identifiant d'application entre parenthèses, suivi de sa valeur : (01) pour le numéro de produit, (10) pour le lot, (17) pour la date de péremption, par exemple (01)09521234543213(10)ABC123. Les types GS1 affichent ce format en exemple.</p>
</details>

<details class="faq-item">
<summary>Code 128 ou Code 39 ?</summary>
<p>Code 128 pour tout nouveau projet : il accepte les minuscules et les symboles, et il est plus compact. Ne choisissez Code 39 que si un ancien système ou un ancien lecteur l'exige.</p>
</details>

<details class="faq-item">
<summary>Est-ce gratuit, et mes données sont-elles envoyées quelque part ?</summary>
<p>C'est gratuit, sans compte et sans limite. Le code-barres est dessiné dans votre navigateur, et rien de ce que vous tapez n'est envoyé en ligne ni stocké.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bc.empty": "Saisissez le numéro ou le texte de votre code-barres, par exemple {example}", "bc.ok": "Scannez-le une fois avec votre téléphone avant d'en imprimer toute une série.", "bc.err.check": "La clé de contrôle ne correspond pas. Omettez le dernier chiffre et la bonne clé est ajoutée pour vous.", "bc.err.tooLong": "C'est trop long pour {format}. Raccourcissez-le, ou choisissez un type qui contient plus.", "bc.err.gs1": "{format} attend des données GS1, chaque identifiant d'application entre parenthèses, par exemple {example}", "bc.err.format": "{format} n'accepte pas ce contenu. Voici à quoi il ressemble : {example}", "bc.label": "{format} : {value}"}</script>
<script type="module" src="/tools/tools.mjs"></script>
