---
title: "Gerador de código QR para cartão de visita grátis (QR vCard)"
slug: "tools/business-card-qr-code-generator"
description: "Crie um código QR vCard grátis para o seu cartão de visita. Quem o lê guarda o seu nome, telefone, e-mail e empresa nos contactos com um toque. Descarregue em SVG ou PNG, sem registo."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Gerador de código QR para cartão de visita

Escreva os seus dados e obtenha um código QR que o guarda como contacto: quem o lê toca uma vez e o seu nome, número e e-mail ficam no telemóvel dessa pessoa. É grátis, não pede registo e os seus dados nunca saem do seu navegador.

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="Nome próprio" aria-label="Nome próprio" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="Apelido" aria-label="Apelido" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="Cargo" aria-label="Cargo" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Empresa" aria-label="Empresa" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="Telemóvel" aria-label="Telemóvel" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="Telefone do trabalho" aria-label="Telefone do trabalho"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="E-mail" aria-label="E-mail" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="Site" aria-label="Site" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">Morada (opcional)</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="Rua" aria-label="Rua" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="Código postal" aria-label="Código postal" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="Localidade" aria-label="Localidade" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="País" aria-label="País" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Indique pelo menos um nome próprio ou um apelido.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Descarregar SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Descarregar PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Imprimi-lo no seu cartão de visita

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>Use o SVG para imprimir</h3>
<p>O SVG é vetorial, por isso fica nítido em qualquer tamanho. Envie-o à gráfica ou coloque-o no Canva, no Illustrator ou no InDesign. O PNG, com 1200 píxeis de largura, é para apresentações, e-mail e web.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>Imprima-o suficientemente grande</h3>
<p>Mantenha-o com pelo menos 2 cm de largura, e 3 cm quando preencher muitos campos, porque cada campo a mais torna o código mais denso. Deixe a margem branca à volta: os leitores precisam dessa zona de silêncio.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Leia-o antes de imprimir</h3>
<p>Aponte a câmara do telemóvel para o ecrã e confirme que lhe propõe adicionar um contacto com os dados certos. Um teste custa um segundo; uma caixa de cartões reimpressos custa muito mais.</p>
</article>

</div>

</section>

<section class="page-section">

## O senão de um código QR vCard

Um código QR vCard contém os seus próprios dados, por isso nunca pode mudar. Novo número de telefone, novo emprego, novo e-mail: todos os cartões impressos ficam desatualizados, e a única solução é reimprimir. A <a href="/pt/tools/business-card-cost-calculator/">calculadora de custos de cartões de visita</a> mostra quanto somam essas reimpressões numa equipa.

Foi por isso que criei um tipo de cartão diferente. Com a minha app **NFC.cool Business Card**, o seu código QR e o seu cartão NFC apontam para o seu cartão digital em vez de levarem uma cópia dele. Quando algo muda, edita o cartão uma vez, e todos os códigos QR e tags que já entregou passam a mostrar os dados novos. As pessoas continuam a guardá-lo nos contactos com um toque, e o plano grátis inclui isso.

<div class="tap-cta-buttons">
<a href="/pt/business-card/" class="landing-cta-button">Conheça a app Business Card</a>
<a href="/pt/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">NFC ou código QR?</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## Um código QR que nunca fica desatualizado

Crie o seu cartão de visita digital grátis no iPhone ou no Android. Partilhe-o com um código QR, um toque NFC ou uma ligação, e altere-o sempre que quiser.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-pt&mt=8" class="landing-store-button is-apple" aria-label="Descarregar na App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descarregar o NFC.cool Business Card na App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-pt" class="landing-store-button is-google" aria-label="Obter no Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Obter o NFC.cool Business Card no Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Perguntas frequentes sobre o código QR do cartão de visita</h2>

<details class="faq-item">
<summary>O que acontece quando alguém lê o código QR?</summary>
<p>A app da câmara do iPhone e do Android reconhece o cartão de contacto e propõe adicioná-lo. Um toque e o seu nome, números de telefone, e-mail, empresa e site ficam guardados nos contactos dessa pessoa. Não é preciso nenhuma app nem ligação à internet.</p>
</details>

<details class="faq-item">
<summary>O código QR expira?</summary>
<p>Não. Os seus dados estão dentro do próprio código, por isso funciona para sempre, sem conta e sem servidor por trás. O reverso é que não pode ser atualizado: se os seus dados mudarem, cria um novo.</p>
</details>

<details class="faq-item">
<summary>Que formato devo descarregar?</summary>
<p>SVG para tudo o que for impresso, porque é vetorial e fica nítido em qualquer tamanho. PNG para apresentações, e-mail e sites.</p>
</details>

<details class="faq-item">
<summary>Posso pôr o meu logótipo no código QR?</summary>
<p>Neste não: mantém o código simples para que se leia num cartão pequeno. Um <a href="/pt/business-card/">cartão de visita digital</a> mostra o seu logótipo e as suas cores quando alguém o abre, e o seu código QR mantém-se pequeno porque só contém uma ligação.</p>
</details>

<details class="faq-item">
<summary>É mesmo grátis?</summary>
<p>Sim, sem registo, sem marca de água e sem limite. O código é criado no seu navegador e os seus dados nunca são enviados.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"qr.empty": "Indique pelo menos um nome próprio ou um apelido.",
"qr.size": "{b} bytes de dados, um código QR de {m} x {m}.",
"qr.dense": "Este código é denso. Imprima-o com pelo menos 3 cm de largura, ou deixe de fora a morada e a nota.",
"qr.label": "Código QR que guarda {name} como contacto",
"qr.tooLong": "É demasiado para um só código QR. Encurte o texto, ou coloque-o numa página web e crie um código para a ligação dessa página."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
