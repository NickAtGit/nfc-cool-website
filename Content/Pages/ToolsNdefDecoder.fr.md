---
title: "Décodeur NDEF : décoder en ligne les octets d'un tag NFC"
slug: "tools/ndef-decoder"
description: "Décodeur et analyseur NDEF gratuit en ligne. Collez l'hexadécimal d'un tag NFC, d'un dump mémoire ou d'un bloc TLV et voyez chaque enregistrement : liens, texte, vCards, Wi-Fi, smart posters, flags et préfixes."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Décodeur NDEF

Collez les octets bruts d'un tag NFC et je démonte le message NDEF pour vous : chaque enregistrement, son type, ses flags et ce qu'il contient. Il accepte un message brut, un bloc TLV, un dump mémoire NTAG à partir de la page 0, un dump ICODE ou un fichier NDEF de Type 4.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">Octets de votre tag, en hexadécimal</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">Essayer un exemple</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## Ce que comprend le décodeur

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>Tous les types d'enregistrements</h3>
<p>Les liens avec leur préfixe d'URI développé, le texte avec sa langue, les contacts vCard, les identifiants Wi-Fi, les smart posters avec leurs enregistrements internes, les enregistrements d'app Android, les types MIME et les types externes.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Tout ce que vous avez copié</h3>
<p>Les espaces, les deux-points, les virgules, les retours à la ligne et les préfixes <code>0x</code> ne posent aucun problème. Je trouve le message tout seul : au début, dans un TLV, après le capability container d'un NTAG à l'octet 12, ou derrière la longueur d'un fichier de Type 4.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Les bits de l'en-tête</h3>
<p>Chaque enregistrement affiche son octet de flags avec MB, ME, CF, SR et IL détaillés, son type name format, la longueur de sa charge utile et ses octets bruts, pour que vous puissiez vérifier un encodeur octet par octet.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Le tag qu'il lui faut</h3>
<p>Après le décodage, je vous indique la plus petite puce courante sur laquelle le message tient. Le <a href="/fr/tools/nfc-tag-size-calculator/">calculateur de taille de tag</a> fait le chemin inverse : il construit les octets pour vous.</p>
</article>

</div>

</section>

<section class="page-section">

## Lire un enregistrement NDEF à la main

Prenons l'exemple que NXP donne dans sa propre fiche technique, `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63` :

<div class="table-scroll">

| Octets | Champ | Signification |
| --- | --- | --- |
| D1 | flags | 1101 0001 : début de message, fin de message, enregistrement court, type name format 1 (well-known) |
| 01 | longueur du type | le type fait 1 octet |
| 0C | longueur de la charge utile | 12 octets de charge utile suivent le type |
| 55 | type | « U », un enregistrement URI |
| 01 | préfixe d'URI | le code 01 correspond à http://www. |
| 6E 78 70 ... 66 63 | reste de l'URI | nxp.com/nfc |

</div>

Une fois tout assemblé, le tag ouvre `http://www.nxp.com/nfc`. La liste complète des codes de préfixe et des autres types d'enregistrements se trouve dans mon [guide ultime des tags NFC](/fr/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-hero nfc-reader-cta">

## Récupérez les octets d'un tag

L'<a href="/fr/features/nfc-reader-writer/">app NFC.cool</a> gratuite lit n'importe quel tag et affiche ses enregistrements, et sur iPhone et Android elle peut extraire la mémoire brute de la puce pour que vous la colliez ici. Sur Android, mon <a href="/fr/online-nfc-reader/">lecteur NFC en ligne</a> affiche les enregistrements d'un tag dans le navigateur.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-fr&mt=8" class="landing-store-button is-apple" aria-label="Télécharger dans l'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Télécharger NFC.cool dans l'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-fr" class="landing-store-button is-google" aria-label="Disponible sur Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool sur Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ du décodeur NDEF</h2>

<details class="faq-item">
<summary>Qu'est-ce que le NDEF ?</summary>
<p>Le NDEF, ou NFC Data Exchange Format, est l'enveloppe qu'utilisent les téléphones pour stocker des données sur les <a href="/fr/blog/nfc-tags-beginners-guide/">tags NFC</a>. Un message contient un ou plusieurs enregistrements, et chaque enregistrement a un type (un lien, du texte, un contact) et une charge utile.</p>
</details>

<details class="faq-item">
<summary>Puis-je coller un dump mémoire complet ?</summary>
<p>Oui. Pour les tags NTAG et Ultralight, collez le dump à partir de la page 0 : je trouve le capability container à l'octet 12 et je lis les TLV qui le suivent. Les dumps ICODE qui commencent par le capability container fonctionnent aussi.</p>
</details>

<details class="faq-item">
<summary>Pourquoi indique-t-il qu'aucun message NDEF n'a été trouvé ?</summary>
<p>Les octets viennent peut-être d'un tag qui n'a jamais été formaté pour le NDEF, d'un secteur MIFARE Classic avec ses clés, ou du milieu d'un message. Essayez de coller à partir du premier octet de la mémoire utilisateur, ou à partir de la page 0 du dump.</p>
</details>

<details class="faq-item">
<summary>Mes octets sont-ils envoyés en ligne ?</summary>
<p>Non. Le décodeur tourne dans votre navigateur. Ce que vous collez ne quitte jamais votre appareil.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "octets", "common": "courant", "decode.source.message": "Lu comme un message NDEF brut.", "decode.source.tlv": "Message NDEF trouvé dans un bloc TLV (03 ...).", "decode.source.type2Dump": "Lu comme un dump mémoire de Type 2 (NTAG, Ultralight) à partir de la page 0.", "decode.source.type5Dump": "Lu comme un dump mémoire de Type 5 (ICODE, ST25DV) à partir du capability container.", "decode.source.type4File": "Lu comme un fichier NDEF de Type 4 avec sa longueur sur deux octets.", "decode.err.empty": "Collez les octets de votre tag en hexadécimal.", "decode.err.notHex": "Ce n'est pas de l'hexadécimal. Utilisez seulement 0-9 et A-F ; les espaces, les deux-points et 0x sont acceptés.", "decode.err.odd": "Il manque un chiffre : l'hexadécimal va par paires.", "decode.err.noNdef": "Je n'ai pas trouvé de message NDEF dans ces octets.", "decode.err.truncated": "Le message s'arrête trop tôt : son en-tête annonce plus d'octets que vous n'en avez collé.", "decode.err.invalid": "Ces octets ne forment pas un message NDEF valide.", "decode.empty": "Le tag est formaté pour le NDEF mais ne contient aucun enregistrement.", "decode.records": "{n} enregistrements, {b} octets au total.", "decode.record1": "1 enregistrement, {b} octets au total.", "decode.fit": "Ce message tient sur un {chip}, le plus petit des tags courants assez grand pour lui.", "decode.fitRare": "Ce message est trop grand pour les tags courants ; la plus petite puce assez grande pour lui : {chip}.", "decode.record": "Enregistrement {n}", "kind.uri": "Lien", "kind.phone": "Téléphone", "kind.email": "E-mail", "kind.sms": "SMS", "kind.location": "Position", "kind.text": "Texte", "kind.vcard": "Carte de contact", "kind.wifi": "Réseau Wi-Fi", "kind.smartPoster": "Smart Poster", "kind.androidApp": "App Android", "kind.mime": "Données MIME", "kind.external": "Type externe", "kind.empty": "Enregistrement vide", "kind.chunk": "Enregistrement fragmenté", "kind.unknown": "Enregistrement inconnu", "field.tnf": "Type name format", "field.type": "Type", "field.id": "ID de l'enregistrement", "field.payload": "Charge utile", "field.flags": "Flags", "field.lang": "Langue", "field.encoding": "Encodage", "field.prefix": "Préfixe d'URI", "field.ssid": "Réseau", "field.auth": "Sécurité", "field.key": "Mot de passe", "field.name": "Nom", "field.raw": "Octets bruts", "field.offset": "Décalage", "value.binary": "(données binaires, voir les octets bruts)", "value.none": "(aucun)"}</script>
<script type="module" src="/tools/tools.mjs"></script>
