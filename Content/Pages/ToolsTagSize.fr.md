---
title: "Calculateur de taille de tag NFC : quel tag NFC choisir ?"
slug: "tools/nfc-tag-size-calculator"
description: "Calculateur gratuit de mémoire de tag NFC. Saisissez un lien, du texte, un contact ou un réseau Wi-Fi et voyez sa taille NDEF exacte en octets, et s'il tient sur un NTAG213, un NTAG215, un NTAG216 ou une autre puce."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Calculateur de taille de tag NFC

Votre lien tiendra-t-il sur un NTAG213, ou vous faut-il un NTAG215 ? Saisissez ce que vous voulez mettre sur le tag : je compte les octets exacts qu'écrit un téléphone, enveloppe comprise, puis je vous montre tous les tags sur lesquels il tient.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">Ce qui va sur le tag</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">Lien</option>
<option value="text">Texte</option>
<option value="contact">Carte de contact (vCard)</option>
<option value="wifi">Réseau Wi-Fi</option>
<option value="phone">Numéro de téléphone</option>
<option value="email">E-mail</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="Lien"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="Votre texte ici" aria-label="Texte"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="Nom complet" aria-label="Nom du contact"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Téléphone (facultatif)" aria-label="Téléphone, facultatif"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="E-mail (facultatif)" aria-label="E-mail, facultatif"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Entreprise (facultatif)" aria-label="Entreprise, facultatif"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="Site web (facultatif)" aria-label="Site web, facultatif"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="Nom du réseau (SSID)" aria-label="Nom du réseau Wi-Fi"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="Mot de passe" aria-label="Mot de passe Wi-Fi"/>
<select class="nfc-reader-select" data-k="security" aria-label="Sécurité Wi-Fi">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">Ouvert (sans mot de passe)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Numéro de téléphone" aria-label="Numéro de téléphone"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Adresse e-mail" aria-label="Adresse e-mail"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="Objet (facultatif)" aria-label="Objet de l'e-mail, facultatif"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>octets</small></p>
<p class="tool-result-note" data-ts-summary>Le message NDEF de ce lien fait 20 octets. Il tient sur tous les tags du tableau ci-dessous.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>Octets à écrire (TLV de Type 2, en hexadécimal)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/fr/tools/ndef-decoder/" hidden>Ouvrir ces octets dans le décodeur NDEF</a></details>
</div>
</div>

</section>

<section class="page-section">

## Ce qui tient sur chaque tag NFC

Voici les chiffres qu'utilise le calculateur, pour un seul lien qui commence par `https://`. La zone NDEF est ce que propose le capability container de la puce ; l'enveloppe autour de votre message (l'en-tête TLV et son marqueur de fin, ou une longueur sur deux octets sur les puces de Type 4) est prise sur cette zone.

<div class="table-scroll">

| Tag | Zone NDEF | Caractères de lien après https:// | Fonctionne sur iPhone |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48 octets | 40 | oui |
| NTAG212 | 128 octets | 115 | oui |
| Ultralight EV1 128 B | 128 octets | 120 | oui |
| ICODE SLIX | 108 octets | 100 | oui |
| NTAG213 | 144 octets | 131 | oui |
| NTAG 424 DNA | fichier NDEF de 256 octets | 249 | oui |
| ICODE SLIX2 | 312 octets | 299 | oui |
| NTAG215 | 496 octets | 483 | oui |
| NTAG216 | 872 octets | 859 | oui |
| DESFire EV3 2K | jusqu'à 2048 octets | jusqu'à 2038 | oui |

</div>

Les trois que vous trouverez dans presque toutes les boutiques sont le NTAG213, le NTAG215 et le NTAG216. Ma version courte : un NTAG213 pour un lien, un NTAG215 pour une carte de contact, et un NTAG216 seulement quand une grosse vCard ou un long texte doit se trouver sur le tag lui-même. Ceux que j'achète sont sur ma page de [tags NFC recommandés](/fr/affiliate-links/), et si vous voulez aller plus loin, chaque puce est expliquée dans mon [guide ultime des tags NFC](/fr/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-section">

## Comment je compte les octets

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>L'enregistrement</h3>
<p>Votre contenu devient un enregistrement NDEF : un octet de flags, la longueur du type, la longueur de la charge utile et le type, puis la charge utile. Un lien est raccourci au passage : <code>https://</code> devient un seul octet de préfixe.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>L'enveloppe</h3>
<p>Sur les tags NTAG, Ultralight et ICODE, le message se trouve dans un TLV : un octet pour le type, un octet de longueur (trois à partir de 255 octets) et un marqueur de fin. Un NTAG213 ou un NTAG212 sorti d'usine conserve aussi un Lock Control TLV de 5 octets.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>Le verdict</h3>
<p>Si le message et son enveloppe tiennent dans la zone NDEF de la puce, c'est bon. Ce sont les mêmes règles que celles qu'utilise mon app NFC.cool quand elle écrit un tag, donc les chiffres correspondent à ce qui se passe sur un vrai tag.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Écrivez-le sur un tag

Vous avez trouvé le bon tag ? L'app NFC.cool gratuite <a href="/fr/features/nfc-reader-writer/">écrit plus de 25 types de données</a>, des liens et contacts aux réseaux Wi-Fi, sur iPhone et Android, et elle vous indique la puce exacte et la mémoire libre de n'importe quel tag que vous approchez de votre téléphone.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-fr&mt=8" class="landing-store-button is-apple" aria-label="Télécharger dans l'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Télécharger NFC.cool dans l'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-fr" class="landing-store-button is-google" aria-label="Disponible sur Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool sur Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ sur la taille des tags NFC</h2>

<details class="faq-item">
<summary>Combien de caractères tiennent sur un NTAG213 ?</summary>
<p>131 caractères de lien après https:// sur un NTAG213 sorti d'usine. La puce a 144 octets de mémoire utilisateur, et le Lock Control TLV d'usine, l'enveloppe NDEF, l'en-tête de l'enregistrement et l'octet de préfixe en prennent 13. Pour du texte brut, c'est un peu moins, car un enregistrement texte stocke aussi son code de langue.</p>
</details>

<details class="faq-item">
<summary>Une vCard tient-elle sur un NTAG213 ?</summary>
<p>En général, non. Un contact avec un nom, un téléphone, un e-mail et un site web représente environ 130 octets de vCard, et avec l'en-tête de l'enregistrement et l'enveloppe, il manque environ 9 octets sur un NTAG213 : il vous faudrait donc un NTAG215 ou un NTAG216. Une vCard brute reste très limitée même quand elle tient : un iPhone n'ouvre pas tout seul les données vCard d'un tag, seulement avec une app prête à les lire (<a href="/fr/blog/vcard-nfc-iphone-not-working/">j'explique pourquoi ici</a>), il n'y a pas de place pour une photo ou un logo, et chaque nouveau poste ou nouveau numéro oblige à réécrire le tag. C'est pour cela que j'ai créé <a href="/fr/business-card/">NFC.cool Business Card</a> : l'app place un lien court vers votre carte sur n'importe quel tag, NTAG213 compris. La carte s'ouvre sur iPhone et Android sans app, vous modifiez vos coordonnées à tout moment sans toucher au tag, et les personnes que vous rencontrez peuvent vous envoyer les leurs en retour.</p>
</details>

<details class="faq-item">
<summary>Pourquoi mon app affiche-t-elle moins de mémoire que la fiche technique de la puce ?</summary>
<p>Les fiches techniques indiquent la mémoire totale, qui comprend le numéro de série, les bits de verrouillage et les pages de configuration. Ce que vous pouvez utiliser, c'est la zone NDEF, et sur les NTAG215 et NTAG216, le capability container de NXP lui-même déclare 496 et 872 octets, un peu moins que leur mémoire utilisateur. Les apps qui affichent le chiffre le plus petit ont raison.</p>
</details>

<details class="faq-item">
<summary>Un lien plus court, c'est mieux ?</summary>
<p>Oui. Un lien court tient sur les tags les plus petits et les moins chers, et il se lit plus vite. Si votre lien est long, un raccourcisseur de liens ou une page sur votre propre domaine permet de rester sur un NTAG213.</p>
</details>

<details class="faq-item">
<summary>Ce calculateur est-il gratuit ?</summary>
<p>Entièrement gratuit, sans inscription. Il tourne dans votre navigateur, donc ce que vous tapez ne quitte jamais votre appareil.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "octets", "fits": "Tient, {n} octets libres", "fitsExact": "Tient tout juste", "tooBig": "{n} octets de trop", "smallest": "Prenez un {chip} : c'est le plus petit des tags courants sur lequel il tient.", "smallestRare": "Trop grand pour les NTAG213, 215 et 216 courants. La plus petite puce sur laquelle il tient : {chip}.", "noneFits": "C'est trop grand pour tous les tags de cette liste. Mettez le contenu sur une page web et écrivez plutôt son lien.", "empty": "Saisissez quelque chose pour voir sa taille.", "common": "courant"}</script>
<script type="module" src="/tools/tools.mjs"></script>
