---
title: "Gerador de QR code grátis: sem registo e sem prazo de validade"
slug: "tools/qr-code-generator"
description: "Crie um código QR grátis para qualquer ligação ou texto, nas suas cores, e descarregue-o em SVG ou PNG. Sem registo, sem rastreio, e o código nunca expira porque aponta diretamente para a sua ligação."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Gerador de códigos QR

Cole uma ligação ou escreva um texto e obtenha um código QR que pode imprimir ou partilhar de imediato. É grátis, não precisa de conta e o código funciona para sempre: guarda a própria ligação, e não um redirecionamento pelo servidor de outra pessoa.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">Ligação ou texto</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">Correção de erros</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">Baixa: o código mais pequeno, para ecrãs</option>
<option value="M" selected>Média: a certa para a maioria das impressões</option>
<option value="Q">Alta: para superfícies irregulares e exteriores</option>
<option value="H">Máxima: resiste a riscos e sujidade</option>
</select>
<p class="tool-fieldset-title">Cor do código</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="Cor do código"/></div>
<p class="tool-fieldset-title">Cor do fundo</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="Cor do fundo"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Escreva uma ligação ou um texto.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Descarregar SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Descarregar PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Crie um código que se lê sempre

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>Mantenha a ligação curta</h3>
<p>Cada carácter acrescenta pontos. Uma ligação curta dá um código com módulos grandes, que o telemóvel lê de mais longe e com pouca luz.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>Escuro sobre claro</h3>
<p>Qualquer cor serve, desde que o código seja claramente mais escuro do que o fundo. Um código claro sobre fundo escuro confunde muitos leitores, por isso a ferramenta avisa-o.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Imprima-o com tamanho suficiente</h3>
<p>Cerca de 2 cm é o mínimo para um código lido com o telemóvel na mão; acrescente 1 cm por cada 10 cm de distância de leitura. O SVG fica nítido em qualquer tamanho.</p>
</article>

</div>

</section>

<section class="page-section">

## Porque é que este código nunca expira

Muitos sites de códigos QR criam um código "dinâmico": o código guarda uma ligação curta deles, que reencaminha para a sua. Isso permite-lhes contar as leituras, mas também desativar o seu código quando termina um período experimental ou uma subscrição. Já houve menus, panfletos e embalagens impressos que deixaram de funcionar assim.

O código criado aqui é estático. Guarda a sua própria ligação ou texto, por isso funciona sem este site, sem conta e sem mim. Em contrapartida, para mudar o destino, tem de criar um código novo. Se quiser alterar mais tarde o destino de um código impresso, aponte-o para uma página que controla e altere essa página.

Quer o código nas cores da sua marca, com o seu logótipo ao centro? O [Estúdio de Códigos QR](/pt/features/qr-scanner/) da app NFC.cool gratuita faz isso, e a app também lê todo o tipo de códigos QR e de [códigos de barras](/pt/tools/barcode-generator/). Para Wi-Fi e dados de contacto há ferramentas próprias: o [gerador de código QR de Wi-Fi](/pt/tools/wifi-qr-code-generator/) e o [gerador de código QR para cartão de visita](/pt/tools/business-card-qr-code-generator/). Ou dispense a câmara: uma [tag NFC](/pt/blog/nfc-tags-beginners-guide/) abre a mesma ligação com um toque.

</section>

<section class="page-hero nfc-reader-cta">

## Leia e desenhe códigos QR

Leia qualquer código QR ou código de barras, e desenhe códigos com o seu logótipo e as suas cores, na app NFC.cool gratuita.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-pt&mt=8" class="landing-store-button is-apple" aria-label="Descarregar na App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descarregar a NFC.cool na App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-pt" class="landing-store-button is-google" aria-label="Obter no Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Obter a NFC.cool no Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Perguntas frequentes sobre o gerador de códigos QR</h2>

<details class="faq-item">
<summary>Este gerador de códigos QR é mesmo grátis?</summary>
<p>Sim. Não há conta, marca de água, limite de códigos nem versão paga. Os códigos são seus para usar onde quiser, incluindo em produtos que vende.</p>
</details>

<details class="faq-item">
<summary>Os códigos QR expiram?</summary>
<p>Não. O código guarda diretamente a sua ligação ou texto, sem nenhum redirecionamento pelo meio, por isso continua a funcionar enquanto a ligação para onde aponta funcionar.</p>
</details>

<details class="faq-item">
<summary>Posso mudar a ligação depois de imprimir o código?</summary>
<p>No próprio código, não: um código estático guarda a ligação com que foi criado. Se prevê que o destino mude, crie o código para uma página do seu próprio site e atualize essa página sempre que precisar.</p>
</details>

<details class="faq-item">
<summary>Que nível de correção de erros devo escolher?</summary>
<p>Média serve para a maioria das impressões. Escolha Alta ou Máxima para códigos em superfícies irregulares, no exterior ou com um logótipo impresso por cima do centro; em troca, o código fica mais denso. Baixa dá o código mais pequeno e chega para um ecrã.</p>
</details>

<details class="faq-item">
<summary>SVG ou PNG?</summary>
<p>SVG para impressão e ferramentas de design, porque fica nítido em qualquer tamanho. PNG para documentos, apresentações, mensagens e tudo o que peça uma imagem; tem 1200 píxeis de largura.</p>
</details>

<details class="faq-item">
<summary>Consegue ver o que ponho no código?</summary>
<p>Não. O código é criado no seu navegador, e nada do que escreve é enviado, guardado ou contado.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"qrgen.empty": "Escreva uma ligação ou um texto.",
"qrgen.link": "Abre {url} quando é lido.",
"qrgen.text": "Mostra este texto quando é lido.",
"qrgen.dense": "Este código é denso. Imprima-o com pelo menos 3 cm de largura, ou use uma ligação mais curta.",
"qrgen.low": "Estas duas cores são demasiado parecidas: algumas câmaras não vão conseguir ler o código. Escureça o código ou clareie o fundo.",
"qrgen.inverted": "Um código claro sobre fundo escuro não é lido em muitos telemóveis. Troque as duas cores.",
"qrgen.label": "Código QR: {text}",
"qr.size": "{b} bytes de dados, um código QR de {m} x {m}.",
"qr.tooLong": "É demasiado para um só código QR. Encurte o texto, ou coloque-o numa página web e crie um código para a ligação dessa página."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
