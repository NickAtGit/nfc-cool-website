---
title: "Gerador de código QR de Wi-Fi grátis: partilhe o seu Wi-Fi sem dar a palavra-passe"
slug: "tools/wifi-qr-code-generator"
description: "Crie um código QR grátis que liga à sua rede Wi-Fi com uma leitura, no iPhone e no Android. Sem escrever a palavra-passe. Descarregue-o em SVG ou PNG e imprima-o para a sua casa, café ou escritório."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Gerador de código QR de Wi-Fi

Escreva o nome da sua rede e a palavra-passe e obtenha um código QR que os seus convidados leem com a câmara para se ligarem, sem escrever nada e sem soletrar a palavra-passe. É grátis, e a palavra-passe nunca sai do seu navegador.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">Nome da rede (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">Palavra-passe</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="Palavra-passe" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">Segurança</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA, WPA2 ou WPA3 (a maioria das redes)</option>
<option value="wep">WEP (routers antigos)</option>
<option value="open">Nenhuma (rede aberta)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> A rede está oculta</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Escreva o nome da sua rede Wi-Fi.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>Descarregar SVG</button>
<button type="button" class="landing-cta-button" data-qr-png>Descarregar PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## Como os seus convidados se ligam

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>Apontam a câmara</h3>
<p>No iPhone e no Android, a app da câmara integrada reconhece um código de Wi-Fi. Não é preciso nenhuma app extra.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>Tocam em Ligar</h3>
<p>O telemóvel mostra o nome da rede e um botão para se ligar. Um toque e ficam online, sem nunca verem nem escreverem a palavra-passe.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>Imprima-o onde as pessoas perguntam</h3>
<p>Junto ao router, no frigorífico, numa mesa de café ou numa sala de reuniões. Use o SVG para imprimir: fica nítido em qualquer tamanho.</p>
</article>

</div>

</section>

<section class="page-section">

## Ainda mais rápido: uma tag NFC de Wi-Fi

Um código QR precisa da câmara. Uma tag NFC só precisa de um toque: os telemóveis Android propõem ligar-se à rede assim que lhe tocam. Coloque um autocolante ao lado do código QR e cada convidado pode escolher o método que funciona no seu telemóvel. Uma rede doméstica típica ocupa cerca de 100 bytes, por isso o pequeno NTAG213 chega; a [calculadora de tamanho de tags](/pt/tools/nfc-tag-size-calculator/) diz-lhe o valor para a sua.

A app NFC.cool gratuita [grava redes Wi-Fi em tags NFC](/pt/features/nfc-reader-writer/) no iPhone e no Android, e o seu [Estúdio de Códigos QR](/pt/features/qr-scanner/) transforma este código num com as suas cores e o seu logótipo ao centro. No Android, também pode gravar uma tag de Wi-Fi diretamente no Chrome com o meu [leitor NFC online](/pt/online-nfc-reader/).

</section>

<section class="page-hero nfc-reader-cta">

## Wi-Fi com um toque ou com uma leitura

Grave o Wi-Fi numa tag NFC, ou desenhe um código QR com o seu logótipo e as suas cores, na app NFC.cool gratuita.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-pt&mt=8" class="landing-store-button is-apple" aria-label="Descarregar na App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descarregar a NFC.cool na App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-pt" class="landing-store-button is-google" aria-label="Obter no Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Obter a NFC.cool no Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Perguntas frequentes sobre o código QR de Wi-Fi</h2>

<details class="faq-item">
<summary>Os códigos QR de Wi-Fi funcionam no iPhone?</summary>
<p>Sim. A câmara do iPhone lê códigos QR de Wi-Fi desde o iOS 11, e os telemóveis Android leem-nos na câmara ou com o Google Lens. Os convidados apontam a câmara e tocam para se ligarem.</p>
</details>

<details class="faq-item">
<summary>É seguro pôr a palavra-passe do Wi-Fi num código QR?</summary>
<p>O código guarda a palavra-passe em texto simples, por isso qualquer pessoa que o leia pode ligar-se, tal como qualquer pessoa que leia uma palavra-passe escrita num papel. Coloque-o onde colocaria o papel e, se o seu router tiver uma rede de convidados, use-a para as visitas.</p>
</details>

<details class="faq-item">
<summary>O que acontece se mudar a palavra-passe do Wi-Fi?</summary>
<p>O código antigo deixa de funcionar, porque a palavra-passe está dentro dele. Crie aqui um código novo e volte a imprimi-lo. Uma <a href="/pt/blog/nfc-tags-beginners-guide/">tag NFC</a> pode ser regravada em vez de reimpressa.</p>
</details>

<details class="faq-item">
<summary>A minha palavra-passe é enviada para algum lado?</summary>
<p>Não. O código é criado no seu navegador, e nada do que escreve é enviado ou guardado.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"wifi.empty": "Escreva o nome da sua rede Wi-Fi.",
"wifi.label": "Código QR que liga à rede Wi-Fi {ssid}",
"qr.size": "{b} bytes de dados, um código QR de {m} x {m}.",
"qr.dense": "Este código é denso. Imprima-o com pelo menos 3 cm de largura.",
"qr.tooLong": "É demasiado para um só código QR. Encurte o texto, ou coloque-o numa página web e crie um código para a ligação dessa página."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
