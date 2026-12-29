---
title: "Créateur de cadeaux NFC : un cadeau 3D sur un tag NFC"
slug: "tools/nfc-gift-maker"
description: "Écrivez un message, choisissez parmi 18 emballages et obtenez gratuitement un lien qui s'ouvre comme un cadeau en 3D. Écrivez-le sur un tag NFC : la personne qui touche le tag déballe votre cadeau. Sans inscription."
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# Créateur de cadeaux NFC

Écrivez un message, choisissez un emballage et obtenez un lien qui s'ouvre comme un cadeau en 3D. Placez-le sur un tag NFC : la personne qui touche le tag tire sur le nœud et déballe votre cadeau. C'est gratuit et privé.

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">Emballage</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Toute occasion</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Anniversaire</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Mariage</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Naissance</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Remise de diplôme</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Merci</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Noël</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Hanoukka</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Nouvel An lunaire</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Saint-Valentin</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ramadan</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Aïd al-Fitr</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Pâques</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Fête des mères</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Aïd al-Adha</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Fête des pères</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Mawlid</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Diwali</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">Pour (facultatif)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">De la part de (facultatif)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">Votre message</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="Joyeux anniversaire ! Le dîner est pour moi."></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">Lien (facultatif)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">Un bon, une chanson, une vidéo ou un album photo. Il s'ouvre avec un bouton sous votre message.</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">Écrivez un message pour obtenir votre lien.</p>
<div data-gift-ready hidden>
<div class="tool-label">Le lien de votre cadeau</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="Copier le lien du cadeau">Copier</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>Aperçu</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## Et maintenant, sur un tag

Téléchargez l'app NFC.cool gratuite, collez votre lien et écrivez-le sur un tag NFC. Cela prend moins d'une minute.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-fr&mt=8" class="landing-store-button is-apple" aria-label="Télécharger dans l'App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Télécharger NFC.cool dans l'App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-fr" class="landing-store-button is-google" aria-label="Disponible sur Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="NFC.cool sur Google Play" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>Vous êtes sur un ordinateur ? Scannez ce code avec votre téléphone pour y continuer avec le même cadeau.</p>
</div>
-->

</section>

<section class="page-section">

## Comment écrire votre cadeau sur un tag NFC

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>Installez l'app NFC.cool</h3>
<p>Téléchargez-la sur le téléphone avec lequel vous écrirez le tag. Elle est gratuite sur iPhone et Android.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>Collez le lien comme lien web</h3>
<p>Dans l'app, touchez <strong>Écriture NFC</strong>, choisissez <strong>Lien web</strong> et collez le lien de votre cadeau.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>Approchez le téléphone du tag</h3>
<p>Lancez l'écriture et touchez le tag avec le téléphone : avec le bord supérieur sur un iPhone, avec le milieu du dos sur la plupart des téléphones Android. Touchez-le ensuite une fois pour déballer le cadeau vous-même.</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">FAQ des cadeaux NFC</h2>

<details class="faq-item">
<summary>L'autre personne a-t-elle besoin de l'app ?</summary>
<p>Non. Elle approche son téléphone du tag, et le cadeau s'ouvre dans son navigateur. Les iPhone à partir des XS et XR lisent les tags tout seuls, comme les téléphones Android dont le NFC est activé.</p>
</details>

<details class="faq-item">
<summary>Quel tag NFC acheter ?</summary>
<p>N'importe quel autocollant ou carte vierge NTAG213, NTAG215 ou NTAG216. Un message court tient sur le petit NTAG213. Pour un message ou un lien long, prenez un NTAG215 ou un NTAG216. L'outil indique sur lesquels votre cadeau tient.</p>
</details>

<details class="faq-item">
<summary>Qui peut lire mon cadeau ?</summary>
<p>Toute personne qui touche le tag ou possède le lien. Le cadeau se trouve entièrement dans le lien, pas sur un serveur, et rien de ce que vous tapez ici ne m'est envoyé. N'y mettez ni mot de passe ni autre secret.</p>
</details>

<details class="faq-item">
<summary>Le cadeau expire-t-il ?</summary>
<p>Non. Le cadeau est enregistré sur le tag et s'ouvre aussi souvent que vous le souhaitez. Pour le modifier, créez un nouveau lien et écrivez-le sur le même tag, tant qu'il n'est pas verrouillé.</p>
</details>

<details class="faq-item">
<summary>Puis-je envoyer un cadeau sans tag ?</summary>
<p>Oui. Envoyez le lien dans un message, et il ouvre le même cadeau en 3D.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "Écrivez un message pour obtenir votre lien.", "gift.fits": "Tient sur {tags}.", "gift.tooLong": "Trop long pour un tag. Raccourcissez le message ou le lien.", "gift.insecure": "Les cadeaux n'ouvrent que des liens sécurisés. Utilisez une adresse qui commence par https.", "gift.invalid": "Ce lien semble incorrect. Vérifiez l'adresse.", "gift.copyFailed": "Votre navigateur a bloqué la copie. Sélectionnez le lien et copiez-le à la main.", "gift.qr": "QR code qui ouvre ce cadeau sur votre téléphone"}</script>
<script type="module" src="/tools/tools.mjs"></script>
