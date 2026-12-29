---
title: "Criador de presentes NFC: um presente 3D numa tag NFC"
slug: "tools/nfc-gift-maker"
description: "Escreva uma mensagem, escolha entre 18 embrulhos e obtenha uma ligação grátis que abre como um presente 3D. Grave-a numa tag NFC, e quem tocar na tag desembrulha o presente. Sem registo."
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# Criador de presentes NFC

Escreva uma mensagem, escolha um embrulho e obtenha uma ligação que abre como um presente 3D. Grave-a numa tag NFC, e quem tocar na tag puxa o laço e desembrulha o presente. É grátis e privado.

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">Embrulho</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Qualquer ocasião</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Aniversário</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Casamento</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Nascimento</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Formatura</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Obrigado</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Natal</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Hanucá</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ano Novo Lunar</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Dia dos Namorados</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Ramadão</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Eid al-Fitr</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Páscoa</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Dia da Mãe</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Eid al-Adha</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Dia do Pai</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Mawlid</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>Diwali</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">Para (opcional)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">De (opcional)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">A sua mensagem</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="Feliz aniversário! O jantar é por minha conta."></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">Ligação (opcional)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">Um vale, uma música, um vídeo ou um álbum de fotografias. Abre com um botão por baixo da mensagem.</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">Escreva uma mensagem para obter a ligação.</p>
<div data-gift-ready hidden>
<div class="tool-label">A ligação do seu presente</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="Copiar a ligação do presente">Copiar</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>Pré-visualização</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## Agora, grave-o numa tag

Descarregue a app NFC.cool gratuita, cole a ligação e grave-a numa tag NFC. Demora menos de um minuto.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-pt&mt=8" class="landing-store-button is-apple" aria-label="Descarregar na App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descarregar a NFC.cool na App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-pt" class="landing-store-button is-google" aria-label="Obter no Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Obter a NFC.cool no Google Play" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>Está no computador? Leia este código com o telemóvel e continue lá com o mesmo presente.</p>
</div>
-->

</section>

<section class="page-section">

## Como gravar o presente numa tag NFC

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>Obtenha a app NFC.cool</h3>
<p>Descarregue-a no telemóvel com que vai gravar a tag. É grátis no iPhone e no Android.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>Cole a ligação como ligação Web</h3>
<p>Na app, toque em <strong>Escreve NFC</strong>, escolha <strong>Ligação Web</strong> e cole a ligação do presente.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>Encoste o telemóvel à tag</h3>
<p>Comece a gravar e encoste o telemóvel à tag: o topo no iPhone, o centro da parte de trás na maioria dos Android. Depois toque-lhe uma vez para desembrulhar o presente.</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Perguntas frequentes sobre presentes NFC</h2>

<details class="faq-item">
<summary>A outra pessoa precisa da app?</summary>
<p>Não. Basta encostar o telemóvel à tag, e o presente abre no navegador. Os iPhones a partir do XS e do XR leem tags sozinhos, tal como os telemóveis Android com o NFC ligado.</p>
</details>

<details class="faq-item">
<summary>Que tag NFC devo comprar?</summary>
<p>Qualquer autocolante ou cartão vazio com NTAG213, NTAG215 ou NTAG216. Uma mensagem curta cabe na pequena NTAG213. Para uma mensagem ou ligação longa, escolha uma NTAG215 ou NTAG216. A ferramenta mostra em quais cabe o presente.</p>
</details>

<details class="faq-item">
<summary>Quem pode ler o meu presente?</summary>
<p>Qualquer pessoa que toque na tag ou tenha a ligação. O presente está todo dentro da ligação, não num servidor, e nada do que escreve aqui me é enviado. Não inclua palavras-passe nem outros segredos.</p>
</details>

<details class="faq-item">
<summary>O presente expira?</summary>
<p>Não. O presente fica guardado na tag e abre as vezes que quiser. Para o alterar, crie uma nova ligação e grave-a na mesma tag, desde que não esteja bloqueada.</p>
</details>

<details class="faq-item">
<summary>Posso enviar um presente sem tag?</summary>
<p>Sim. Envie a ligação numa mensagem, e ela abre o mesmo presente 3D.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "Escreva uma mensagem para obter a ligação.", "gift.fits": "Cabe em {tags}.", "gift.tooLong": "Demasiado longo para uma tag. Encurte a mensagem ou a ligação.", "gift.insecure": "Os presentes só abrem ligações seguras. Use um endereço que comece por https.", "gift.invalid": "Esta ligação não parece correta. Verifique o endereço.", "gift.copyFailed": "O navegador bloqueou a cópia. Selecione a ligação e copie-a manualmente.", "gift.qr": "Código QR que abre este presente no seu telemóvel"}</script>
<script type="module" src="/tools/tools.mjs"></script>
