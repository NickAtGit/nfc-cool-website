---
title: "Sécurité chez NFC.cool Business Card : comment nous protégeons vos données"
slug: "business-card/security"
description: "Comment NFC.cool Business Card protège vos cartes, vos contacts et les prospects de votre équipe : chiffrement, accès, ce que nous conservons et combien de temps, et comment signaler un problème."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# La sécurité chez NFC.cool Business Card

Votre carte, les contacts que vous collectez et les prospects de votre équipe vous appartiennent. Nous les protégeons pendant leur transfert, là où ils sont stockés et au sein de votre équipe, nous ne gardons que ce dont nous avons besoin, le temps qu'il le faut, et nous n'en vendons jamais rien. Cette page explique comment, et renvoie pour chaque point à l'endroit où nous nous y engageons.

<p class="landing-hero-trust">Dernière vérification le 8 décembre 2026</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="L'écran des réglages du profil sur un téléphone, à côté d'un cadenas qui s'ouvre et se referme" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## Pendant le transfert

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>HTTPS sur chaque connexion</h3><p>Les apps, les pages des cartes et le tableau de bord web ne communiquent avec nos serveurs qu'en HTTPS, et les navigateurs ont pour consigne de n'utiliser rien d'autre. <a href="/privacy/business-card/#security">Politique de confidentialité</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>Une connexion chiffrée à la base de données</h3><p>Notre serveur n'accède lui aussi à sa base de données que par une connexion chiffrée.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>Des webhooks signés</h3><p>Chaque webhook que nous envoyons à une équipe porte une signature et un horodatage, pour que le système qui le reçoit puisse vérifier qu'il vient bien de nous et qu'il n'a pas été rejoué. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Accord de traitement des données, annexe 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>Des certificats pour votre propre domaine</h3><p>Quand une équipe utilise son propre domaine pour ses cartes, nous obtenons et renouvelons le certificat de ce domaine, pour que ces liens soient chiffrés eux aussi.</p></article>
</div>

</section>

<section class="page-section">

## Là où les données sont stockées

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>Chiffré au repos</h3><p>Notre base de données tourne sur le service de bases de données managées de DigitalOcean, qui chiffre ses données au repos.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>Mots de passe et codes PIN</h3><p>Les mots de passe sont stockés sous forme de hachages salés, jamais en clair. Le code PIN d'une carte privée est stocké chiffré. <a href="/privacy/business-card/#security">Politique de confidentialité</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>Jetons</h3><p>Nous ne conservons qu'un hachage de chaque jeton d'accès à l'API d'équipe et aux assistants IA. Les jetons de HubSpot et de Salesforce sont stockés chiffrés.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>Les fichiers privés restent privés</h3><p>Un selfie laissé avec des coordonnées et vos exports de données sont stockés en privé. Ils ne s'ouvrent que par un lien signé qui expire au bout d'une heure pour un selfie et au bout de 60 secondes pour un export.</p></article>
</div>

</section>

<section class="page-section">

## Qui peut y accéder

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>Des rôles dans l'équipe</h3><p>Propriétaire, administrateur, responsable, facturation ou membre. Les membres ne voient que leurs propres cartes et contacts. Le rôle facturation ne voit aucun contact. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Accord de traitement des données, annexe 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>Se déconnecter partout</h3><p>Les apps se connectent avec des jetons d'accès valables 15 minutes. « Se déconnecter partout », un changement ou une réinitialisation du mot de passe met fin immédiatement à toutes les autres sessions.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>Des jetons pour les assistants IA</h3><p>Un jeton donne accès à une seule équipe, est en lecture seule sauf si vous autorisez les modifications, expire au bout de 90 jours sauf si vous en décidez autrement, et cesse de fonctionner quand son titulaire quitte l'équipe. Les administrateurs voient chacun de ses appels.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>Des limites contre les tentatives au hasard</h3><p>La connexion, la saisie du code PIN et les formulaires de contact sont limités en nombre de tentatives. Les compteurs sont conservés une journée au maximum.</p></article>
</div>

</section>

<section class="page-section">

## Notre façon de travailler

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>Des revues de sécurité internes régulières</h3><p>Nous examinons régulièrement le service à la recherche de problèmes de sécurité et corrigeons ce que nous trouvons. L'ensemble des tests tourne avant chaque version, et rien n'est publié en cas d'échec.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>Le moindre privilège sur le serveur</h3><p>Le service tourne sans droits d'administrateur, et notre propre accès d'administration exige une authentification à deux facteurs. Quand il lit un site web pour vous, par exemple pour créer une carte à partir de votre site, il n'accède qu'à des adresses publiques, jamais à notre réseau interne.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>Des journaux plus discrets</h3><p>Nos journaux de requêtes sont expurgés des codes PIN et des jetons de connexion, restent sur notre serveur et sont supprimés au bout de 14 jours. Les rapports d'erreurs arrivent chez Sentry sans adresses IP, coordonnées, adresses e-mail, codes PIN ni jetons. <a href="/privacy/business-card/#technical-data-errors-and-security">Politique de confidentialité</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>Des sauvegardes qui expirent</h3><p>Les données supprimées restent jusqu'à 7 jours dans les sauvegardes de notre base de données, le temps qu'elles soient écrasées. <a href="/privacy/business-card/#how-long-we-keep-data">Durée de conservation des données</a></p></article>
</div>

</section>

<section class="page-section">

## Vos données, votre choix

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>Tout exporter</h3><p>Téléchargez toutes vos données dans un fichier ZIP à tout moment, depuis le tableau de bord web ou l'app. <a href="/privacy/business-card/#download-your-data">Télécharger vos données</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>Supprimer votre compte</h3><p>Dans l'app, dans le tableau de bord web ou par e-mail. Votre compte, vos cartes et leurs contacts sont supprimés. <a href="/privacy/business-card/#delete-your-account">Supprimer votre compte</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>Jamais vendues</h3><p>Nous ne vendons ni vos données ni les contacts que vous collectez, et nous n'utilisons vos prospects à aucune fin qui nous serait propre. <a href="/privacy/business-card/">Politique de confidentialité</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>Vos droits au titre du RGPD</h3><p>Accès, rectification, effacement, limitation, portabilité et opposition. Nous répondons dans un délai d'un mois. <a href="/privacy/business-card/#your-rights">Vos droits</a></p></article>
</div>

</section>

<section class="page-section">

## Pour les équipes

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>Un accord de traitement des données pour chaque équipe</h3><p>Notre accord au titre de l'art. 28 du RGPD fait partie de nos conditions et s'applique à chaque équipe, sans rien à signer. <a href="/terms/business-card/dpa/">Accord de traitement des données</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>Chaque sous-traitant nommé</h3><p>Les services qui traitent les données de votre équipe sont listés, avec leur localisation et la garantie propre à chacun. Nous prévenons les propriétaires 30 jours avant d'en ajouter ou d'en remplacer un. <a href="/terms/business-card/dpa/#annex-3-subprocessors">Sous-traitants ultérieurs</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>Prévenus sous 48 heures</h3><p>Si une violation touche les données de votre équipe, nous envoyons un e-mail à ses propriétaires dans les meilleurs délais, et si possible sous 48 heures. <a href="/terms/business-card/dpa/#11-personal-data-breaches">Violations de données personnelles</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>Les prospects restent dans l'équipe</h3><p>Quand quelqu'un part, les cartes et les contacts restent dans votre équipe. Quand vous supprimez l'équipe, vous choisissez ce qu'ils deviennent. <a href="/terms/business-card/dpa/#13-return-and-deletion">Restitution et suppression</a></p></article>
</div>

Notre serveur, notre base de données et nos fichiers sont hébergés par DigitalOcean dans ses centres de données de la région de New York, aux États-Unis. La [politique de confidentialité](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu) explique comment chaque transfert hors de l'UE est protégé. Les questionnaires de sécurité sont les bienvenus : [envoyez-nous le vôtre](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## Vous avez trouvé un problème de sécurité ?

Merci de nous [écrire](mailto:info@nfc.cool?subject=Security) d'abord, en indiquant ce que vous avez trouvé et comment le reproduire. Nous répondons rapidement, corrigeons le problème et vous prévenons une fois qu'il est corrigé. Pendant vos recherches, n'accédez pas aux données d'autres personnes et ne perturbez pas le service.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">Prêt à créer votre équipe ?</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
