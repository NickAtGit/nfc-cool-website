---
title: "Calculadora de tamanho de tags NFC: de que tag NFC preciso?"
slug: "tools/nfc-tag-size-calculator"
description: "Calculadora grátis da memória de tags NFC. Escreva uma ligação, um texto, um contacto ou uma rede Wi-Fi e veja o tamanho NDEF exato em bytes, e se cabe num NTAG213, NTAG215, NTAG216 ou noutro chip."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Calculadora de tamanho de tags NFC

A sua ligação cabe num NTAG213 ou precisa de um NTAG215? Escreva o que quer colocar na tag e eu conto os bytes exatos que um telemóvel grava, envelope incluído, e mostro-lhe todas as tags em que cabe.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">O que vai na tag</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">Ligação</option>
<option value="text">Texto</option>
<option value="contact">Cartão de contacto (vCard)</option>
<option value="wifi">Rede Wi-Fi</option>
<option value="phone">Número de telefone</option>
<option value="email">Email</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="Ligação"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="O seu texto aqui" aria-label="Texto"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="Nome completo" aria-label="Nome do contacto"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Telefone (opcional)" aria-label="Telefone, opcional"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Email (opcional)" aria-label="Email, opcional"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="Empresa (opcional)" aria-label="Empresa, opcional"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="Site (opcional)" aria-label="Site, opcional"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="Nome da rede (SSID)" aria-label="Nome da rede Wi-Fi"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="Palavra-passe" aria-label="Palavra-passe Wi-Fi"/>
<select class="nfc-reader-select" data-k="security" aria-label="Segurança Wi-Fi">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">Aberta (sem palavra-passe)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="Número de telefone" aria-label="Número de telefone"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="Endereço de email" aria-label="Endereço de email"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="Assunto (opcional)" aria-label="Assunto do email, opcional"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>bytes</small></p>
<p class="tool-result-note" data-ts-summary>A mensagem NDEF desta ligação tem 20 bytes. Cabe em todas as tags da tabela abaixo.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>Bytes a gravar (TLV Type 2, hex)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/pt/tools/ndef-decoder/" hidden>Abrir estes bytes no descodificador NDEF</a></details>
</div>
</div>

</section>

<section class="page-section">

## Quanto cabe em cada tag NFC

Estes são os valores que a calculadora usa, para uma única ligação que começa por `https://`. A área NDEF é o que o capability container do chip disponibiliza; o envelope à volta da sua mensagem (o cabeçalho TLV e o seu marcador de fim, ou um comprimento de dois bytes nos chips Type 4) sai dessa área.

<div class="table-scroll">

| Tag | Área NDEF | Caracteres da ligação depois de https:// | Funciona no iPhone |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48 bytes | 40 | sim |
| NTAG212 | 128 bytes | 115 | sim |
| Ultralight EV1 128 B | 128 bytes | 120 | sim |
| ICODE SLIX | 108 bytes | 100 | sim |
| NTAG213 | 144 bytes | 131 | sim |
| NTAG 424 DNA | ficheiro NDEF de 256 bytes | 249 | sim |
| ICODE SLIX2 | 312 bytes | 299 | sim |
| NTAG215 | 496 bytes | 483 | sim |
| NTAG216 | 872 bytes | 859 | sim |
| DESFire EV3 2K | até 2048 bytes | até 2038 | sim |

</div>

Os três que encontra em quase todas as lojas são o NTAG213, o NTAG215 e o NTAG216. A minha versão curta: um NTAG213 para uma ligação, um NTAG215 para um cartão de contacto e um NTAG216 só quando um vCard grande ou um texto longo tem de ficar na própria tag. As que eu compro estão na minha página de [tags NFC recomendadas](/pt/affiliate-links/) e, se quiser aprofundar, cada chip está explicado no meu [guia definitivo das tags NFC](/pt/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-section">

## Como conto os bytes

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>O registo</h3>
<p>O seu conteúdo torna-se um registo NDEF: um byte de flags, o comprimento do tipo, o comprimento do payload e o tipo, e depois o payload. Uma ligação é encurtada pelo caminho: <code>https://</code> passa a ser um único byte de prefixo.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>O envelope</h3>
<p>Nas tags NTAG, Ultralight e ICODE, a mensagem fica dentro de um TLV: um byte para o tipo, um byte de comprimento (três a partir de 255 bytes) e um marcador de fim. Um NTAG213 ou NTAG212 de fábrica guarda ainda um Lock Control TLV de 5 bytes.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>O veredicto</h3>
<p>Se a mensagem mais o seu envelope couberem na área NDEF do chip, cabe. São as mesmas regras que a minha app NFC.cool usa quando grava uma tag, por isso os números batem certo com o que acontece numa tag real.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Grave-o numa tag

Encontrou a tag certa? A app NFC.cool gratuita <a href="/pt/features/nfc-reader-writer/">grava mais de 25 tipos de dados</a>, de ligações e contactos a redes Wi-Fi, no iPhone e no Android, e diz-lhe o chip exato e a memória livre de qualquer tag que encoste ao telemóvel.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-pt&mt=8" class="landing-store-button is-apple" aria-label="Descarregar na App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descarregar a NFC.cool na App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-pt" class="landing-store-button is-google" aria-label="Obter no Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Obter a NFC.cool no Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Perguntas frequentes sobre o tamanho das tags NFC</h2>

<details class="faq-item">
<summary>Quantos caracteres cabem num NTAG213?</summary>
<p>131 caracteres de ligação depois de https:// num NTAG213 de fábrica. O chip tem 144 bytes de memória de utilizador, e o Lock Control TLV de fábrica, o envelope NDEF, o cabeçalho do registo e o byte de prefixo ocupam 13 deles. Em texto simples cabe um pouco menos, porque um registo de texto também guarda o código do idioma.</p>
</details>

<details class="faq-item">
<summary>Um vCard cabe num NTAG213?</summary>
<p>Normalmente não. Um contacto com nome, telefone, email e site tem cerca de 130 bytes de vCard e, com o cabeçalho do registo e o envelope, fica cerca de 9 bytes acima do que cabe num NTAG213, por isso precisaria de um NTAG215 ou NTAG216. Mesmo quando cabe, um vCard em bruto é muito limitado: um iPhone não abre sozinho os dados de um vCard numa tag, só com uma app preparada para os ler (<a href="/pt/blog/vcard-nfc-iphone-not-working/">explico aqui porquê</a>), não há espaço para uma foto ou um logótipo, e cada novo cargo ou número obriga a regravar a tag. Foi por isso que criei o <a href="/pt/business-card/">NFC.cool Business Card</a>: coloca uma ligação curta para o seu cartão em qualquer tag, incluindo um NTAG213. Abre no iPhone e no Android sem app, altera os seus dados quando quiser sem tocar na tag, e as pessoas que conhece podem enviar-lhe os dados delas.</p>
</details>

<details class="faq-item">
<summary>Porque é que a minha app mostra menos memória do que a ficha técnica do chip?</summary>
<p>As fichas técnicas indicam a memória total, que inclui o número de série, os bits de bloqueio e as páginas de configuração. O que pode usar é a área NDEF, no NTAG215 e no NTAG216 o próprio capability container da NXP declara 496 e 872 bytes, um pouco menos do que a memória de utilizador. As apps que indicam o número mais pequeno estão certas.</p>
</details>

<details class="faq-item">
<summary>Uma ligação mais curta é melhor?</summary>
<p>Sim. Uma ligação curta cabe nas tags mais pequenas e mais baratas, e lê-se mais depressa. Se a sua ligação for longa, um encurtador de ligações ou uma página no seu próprio domínio mantém-na num NTAG213.</p>
</details>

<details class="faq-item">
<summary>Esta calculadora é grátis?</summary>
<p>Totalmente grátis e sem registo. Funciona no seu navegador, por isso o que escreve nunca sai do seu dispositivo.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bytes": "bytes",
"fits": "Cabe, {n} bytes livres",
"fitsExact": "Cabe à justa",
"tooBig": "Excede em {n} bytes",
"smallest": "Escolha um {chip}: o mais pequeno dos chips comuns em que cabe.",
"smallestRare": "Demasiado grande para os comuns NTAG213, 215 e 216. O chip mais pequeno em que cabe é o {chip}.",
"noneFits": "Isto é demasiado grande para todas as tags desta tabela. Coloque o conteúdo numa página web e grave a ligação para ela.",
"empty": "Escreva algo para ver o tamanho.",
"common": "comum"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
