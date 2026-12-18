---
title: "Gerador de código de barras grátis: 90 tipos, do EAN-13 ao Data Matrix"
slug: "tools/barcode-generator"
description: "Crie um código de barras grátis em qualquer um de 90 tipos: EAN-13, UPC-A, Code 128, Code 39, ITF-14, GS1-128, ISBN, Data Matrix, PDF417, Aztec, códigos postais e muito mais. Descarregue-o em SVG ou PNG. Sem registo e sem nada enviado."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Gerador de códigos de barras

Escolha um de 90 tipos de código de barras, escreva o número ou o texto e descarregue um código de barras que se lê: códigos de produto, etiquetas de envio, etiquetas de stock, códigos 2D e códigos postais. Nos números de produto, a ferramenta acrescenta o dígito de controlo automaticamente. Grátis, sem conta, e nada do que escreve sai do seu navegador.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">Tipo de código de barras</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="Produtos de retalho">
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
<optgroup label="Envios e logística">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="Etiquetas, stock e indústria">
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
<optgroup label="Saúde">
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
<optgroup label="Códigos 2D">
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
<optgroup label="Correios">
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
<label class="tool-label tool-label-spaced" for="bg-value">Número ou texto</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> Mostrar o texto por baixo das barras</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>Escreva o número ou o texto do seu código de barras, por exemplo 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>Descarregar SVG</button>
<button type="button" class="landing-cta-button" data-bc-png>Descarregar PNG</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## De que código de barras preciso?

<div class="table-scroll">

| Tipo | Guarda | Usado em |
| --- | --- | --- |
| EAN-13 | 12 dígitos e um dígito de controlo | Produtos vendidos em lojas em todo o mundo |
| UPC-A | 11 dígitos e um dígito de controlo | Produtos vendidos em lojas nos EUA e no Canadá |
| EAN-8, UPC-E | 7 ou 6 dígitos e um dígito de controlo | Embalagens pequenas sem espaço para um código de tamanho normal |
| ISBN, ISSN, ISMN | O número de um livro, de uma revista ou de uma partitura | Livros, revistas e música impressa |
| GS1-128, ITF-14, SSCC-18 | Números de produto, lotes, datas, números de envio | Caixas, paletes e etiquetas de envio |
| Code 128 | Letras, dígitos e símbolos | Etiquetas de stock e de prateleira, números de série, tudo o que é de uso interno |
| Code 39 | Maiúsculas, dígitos e alguns símbolos | Sistemas mais antigos, crachás, etiquetas de inventário |
| QR Code, Data Matrix | Até alguns milhares de caracteres | Ligações, bilhetes e códigos minúsculos em peças e embalagens |
| PDF417, Aztec | Até cerca de mil caracteres | Cartões de embarque, documentos de identificação, bilhetes de comboio |

</div>

O menu tem ainda o GS1 DataBar para produtos frescos, o Codabar para bibliotecas e bancos de sangue, os códigos de farmácia (Pharmacode, PZN, Code 32), os códigos HIBC para dispositivos médicos e os códigos que os serviços postais imprimem nas cartas, como o USPS Intelligent Mail, o Royal Mail e o Japan Post. Quando escolhe um tipo, ele mostra um exemplo do que aceita.

Para vender um produto em lojas, o número EAN ou UPC tem de vir da GS1, a organização que atribui os números de produto, através de um prefixo de empresa registado em seu nome. Um número inventado pode pertencer ao produto de outra pessoa, e os retalhistas verificam. Para o seu próprio stock, prateleiras, equipamentos e eventos, qualquer número ou texto em Code 128 serve: só tem de significar algo para o seu próprio sistema.

</section>

<section class="page-section">

## Imprima-o para que se leia

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>Deixe a margem branca</h3>
<p>O espaço em branco à volta do código faz parte dele. Os leitores precisam dele para encontrar o início do código, por isso nunca o corte nem imprima texto encostado às barras.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>Redimensione, não estique</h3>
<p>Redimensione o código de barras de forma proporcional. Esticar só a largura altera a proporção entre barras finas e grossas, e o código deixa de ser lido. No tamanho padrão, um EAN-13 tem 37 mm de largura.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>Teste antes de imprimir a tiragem</h3>
<p>Imprima uma cópia e leia-a com o telemóvel antes de encomendar mil. Preto sobre branco é o mais seguro; barras vermelhas são invisíveis para muitos leitores laser.</p>
</article>

</div>

</section>

<section class="page-section">

## Leia códigos de barras com o telemóvel

A app NFC.cool gratuita tem um [leitor de códigos de barras](/pt/features/barcode-scanner/) que lê EAN, UPC, Code 128, Code 39, ITF, Codabar, PDF417, Aztec, Data Matrix e muito mais, uns atrás dos outros no modo de lote para inventários, e pode pesquisar um número de produto por si. Precisa de um código que guarde uma ligação? Use o [gerador de códigos QR](/pt/tools/qr-code-generator/): foi feito para isso, e deixa-o escolher as cores.

</section>

<section class="page-hero nfc-reader-cta">

## Leia todos os códigos de barras

Leia códigos de barras e códigos QR, um de cada vez ou uma prateleira inteira de seguida, na app NFC.cool gratuita.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-pt&mt=8" class="landing-store-button is-apple" aria-label="Descarregar na App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descarregar a NFC.cool na App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-pt" class="landing-store-button is-google" aria-label="Obter no Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Obter a NFC.cool no Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Perguntas frequentes sobre o gerador de códigos de barras</h2>

<details class="faq-item">
<summary>Que tipos de código de barras posso criar?</summary>
<p>90 tipos: os códigos de retalho (EAN, UPC, ISBN, GS1 DataBar), os códigos de envio (GS1-128, ITF-14, SSCC-18), os de uso geral (Code 128, Code 39, Code 93, Codabar, 2 of 5 e outros), códigos de saúde, códigos 2D (QR Code, Data Matrix, PDF417, Aztec, MaxiCode, DotCode, Han Xin) e os códigos postais dos EUA, do Reino Unido, dos Países Baixos, do Japão e da Austrália.</p>
</details>

<details class="faq-item">
<summary>O que é um dígito de controlo?</summary>
<p>O último dígito de um número EAN, UPC ou ITF-14. É calculado a partir dos outros dígitos, para que o leitor perceba quando leu mal um deles. Escreva o número sem ele e a ferramenta acrescenta-o; escreva-o com ele e a ferramenta verifica-o.</p>
</details>

<details class="faq-item">
<summary>Posso usar estes códigos de barras em produtos que vendo?</summary>
<p>A imagem do código de barras é sua para usar onde quiser. O que conta é o número: lojas e marketplaces esperam um EAN ou UPC registado na GS1 em nome da sua empresa. Quando tiver esse número, esta ferramenta desenha o respetivo código de barras.</p>
</details>

<details class="faq-item">
<summary>Como escrevo dados GS1?</summary>
<p>Coloque cada identificador de aplicação entre parênteses, seguido do seu valor: (01) para o número de produto, (10) para o lote, (17) para a data de validade, por exemplo (01)09521234543213(10)ABC123. Os tipos GS1 mostram este formato no exemplo.</p>
</details>

<details class="faq-item">
<summary>Devo usar Code 128 ou Code 39?</summary>
<p>Code 128 para tudo o que for novo: aceita minúsculas e símbolos, e é mais compacto. Escolha Code 39 só quando um sistema ou leitor mais antigo o exigir.</p>
</details>

<details class="faq-item">
<summary>É grátis, e os meus dados são enviados para algum lado?</summary>
<p>É grátis, sem conta e sem limite. O código de barras é desenhado no seu navegador, e nada do que escreve é enviado ou guardado.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bc.empty": "Escreva o número ou o texto do seu código de barras, por exemplo {example}",
"bc.ok": "Leia-o uma vez com o telemóvel antes de imprimir um lote.",
"bc.err.check": "O dígito de controlo não bate certo. Deixe de fora o último dígito e o correto é acrescentado automaticamente.",
"bc.err.tooLong": "É demasiado longo para {format}. Encurte-o, ou escolha um tipo que guarde mais.",
"bc.err.gs1": "{format} aceita dados GS1 com cada identificador de aplicação entre parênteses, por exemplo {example}",
"bc.err.format": "{format} não aceita isto. O formato é assim: {example}",
"bc.label": "{format}: {value}"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
