---
title: "Calculadora de custos de cartões de visita: papel vs digital para equipas"
slug: "tools/business-card-cost-calculator"
description: "Quanto custam por ano à sua equipa os cartões de visita em papel, e quanto custariam os cartões digitais? Indique o tamanho da equipa e os preços de impressão para uma comparação honesta, reimpressões incluídas."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Calculadora de custos de cartões de visita

Quanto custam à sua equipa os cartões de visita em papel num ano, reimpressões incluídas, e quanto custariam os cartões digitais? Introduza os seus próprios números. Mostro-lhe o resultado honesto, mesmo quando o papel sai mais barato.

</section>

<section class="page-section tool-stage">

<div id="tool-card-cost" class="partner-calc tool-cost">
<div class="partner-calc-inputs">
<div class="partner-slider"><label for="cc-people"><span>Pessoas na equipa</span><output for="cc-people" data-out="people" aria-live="polite">10</output></label><input id="cc-people" type="range" min="2" max="200" step="1" data-k="people" value="10"/></div>
<div class="partner-slider"><label for="cc-boxes"><span>Caixas por pessoa e por ano</span><output for="cc-boxes" data-out="boxes" aria-live="polite">1</output></label><input id="cc-boxes" type="range" min="0" max="10" step="0.5" data-k="boxes" value="1"/></div>
<div class="partner-slider"><label for="cc-reprints"><span>Caixas deitadas fora por ano</span><output for="cc-reprints" data-out="reprints" aria-live="polite">2</output></label><input id="cc-reprints" type="range" min="0" max="50" step="1" data-k="reprints" value="2"/><p class="partner-fine">Quando muda um cargo, um número ou um logótipo, os cartões antigos vão para o lixo.</p></div>
<div class="partner-slider"><label for="cc-box-price"><span>Preço por caixa, portes incluídos</span><output for="cc-box-price" data-out="boxPrice" aria-live="polite">$80</output></label>
<div class="choice-chips" role="group" aria-label="Qualidade dos cartões">
<button type="button" class="choice-chip" data-quality="basic" data-note="Papel normal, impresso numa só face." aria-pressed="false">Básica</button>
<button type="button" class="choice-chip" data-quality="mid" data-note="Papel mate mais grosso, impresso nas duas faces." aria-pressed="false">Intermédia</button>
<button type="button" class="choice-chip" data-quality="high" data-note="Cartão premium extragrosso." aria-pressed="true">Alta qualidade</button>
</div>
<input id="cc-box-price" type="range" min="5" max="200" step="5" data-k="boxPrice" value="80"/><p class="partner-fine" data-out="quality">Cartão premium extragrosso.</p></div>
<div class="segmented" role="group" aria-label="Como a equipa paga">
<button type="button" data-interval="year" aria-pressed="true">Pagamento anual</button>
<button type="button" data-interval="month" aria-pressed="false">Pagamento mensal</button>
</div>
</div>
<div class="partner-calc-results">
<div class="partner-result" aria-live="polite" aria-atomic="true"><p>Cartões em papel</p><p class="partner-big"><span data-out="paper">$960</span> por ano</p><p class="partner-fine" data-out="paper-how">12 caixas a $80</p></div>
<div class="partner-result is-highlight" aria-live="polite" aria-atomic="true"><p>NFC.cool Business Card for Teams</p><p class="partner-big"><span data-out="digital">$500</span> por ano</p><p class="partner-fine" data-out="digital-how">10 pessoas a $50 por ano</p></div>
<div class="partner-result partner-breakdown" aria-live="polite" aria-atomic="true"><p>Em três anos</p><dl><div><dt>Cartões em papel</dt><dd data-out="paper3">$2.880</dd></div><div><dt>Cartões digitais</dt><dd data-out="digital3">$1.500</dd></div><div class="is-total is-saving" data-out="total"><dt data-out="verdict">O digital poupa</dt><dd data-out="saving3">$1.380</dd></div></dl><p class="partner-fine" data-out="breakeven">Um lugar custa o mesmo que 0,6 caixas de cartões em papel por pessoa e por ano.</p></div>
<p class="partner-fine">Os preços para equipas são sem IVA ou imposto sobre vendas, como a maioria das compras empresariais, por isso compare-os também com preços de papel sem impostos. Uma caixa tem 200 a 250 cartões; as predefinições de qualidade são preços típicos de gráficas online.</p>
</div>
</div>

</section>

<section class="page-section">

## O que o preço não mostra

O dinheiro é a parte fácil de comparar. Estas são as partes que não aparecem numa fatura de impressão, num sentido ou no outro.

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-2.64-6.36L21 8"/><path d="M21 3v5h-5"/></svg></span>
<h3>Cartões que ficam desatualizados</h3>
<p>Um cartão impresso está certo até alguma coisa mudar. Um <a href="/pt/business-card/">cartão digital</a> edita-se uma vez, e todos os cartões NFC, códigos QR e ligações que alguém já recebeu passam a mostrar os dados novos.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span>
<h3>Saber quem conheceu</h3>
<p>O papel acaba no aperto de mão. <a href="/pt/business-card/teams/">Com um plano de equipa</a>, as pessoas que conhece podem enviar-lhe os dados delas, e os leads chegam a uma só caixa de entrada partilhada, ao HubSpot ou a qualquer lado por webhook.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 10h8M6 14h5"/></svg></span>
<h3>Onde o papel ainda ganha</h3>
<p>Se a sua equipa entrega poucos cartões e raramente muda de emprego ou de número, o papel pode ser a opção mais barata, e a calculadora vai dizê-lo. Algumas pessoas também simplesmente gostam de ter um cartão na mão. Numa feira movimentada, porém, <a href="/pt/blog/replace-paper-business-cards-conference/">uma caixa de cartões acaba depressa</a>.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## Experimente cartões digitais com a sua equipa

O NFC.cool Business Card for Teams começa nas duas pessoas, com 14 dias de teste grátis. Uma marca bloqueada para todos, uma caixa de entrada de leads partilhada e cartões que mudam quando a sua equipa muda.

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Perguntas frequentes sobre o custo dos cartões de visita</h2>

<details class="faq-item">
<summary>Quanto custam os cartões de visita em papel?</summary>
<p>Depende da gráfica, do papel e do acabamento. Uma caixa de 250 cartões normais custa pouco, mas papel grosso, acabamentos especiais, design e portes somam-se depressa. Introduza o que a sua equipa paga realmente, tudo incluído, e a calculadora faz o resto.</p>
</details>

<details class="faq-item">
<summary>Quanto custam os cartões de visita digitais para uma equipa?</summary>
<p>O NFC.cool Business Card for Teams custa {{PRICE:seat:year}} por pessoa e por ano, ou {{PRICE:seat:month}} por mês, sem IVA ou imposto sobre vendas, a partir de duas pessoas. Uma pessoa sozinha pode começar com <a href="/pt/business-card/">um cartão grátis na app</a>.</p>
</details>

<details class="faq-item">
<summary>Os cartões de visita digitais são mais baratos do que os de papel?</summary>
<p>Nem sempre. Saem mais baratos quando as suas pessoas entregam muitos cartões ou os dados delas mudam com frequência, porque cada mudança no papel significa uma caixa nova. Quando não é o caso, o papel pode custar menos, e o que paga a mais pelo digital compra leads, análises e cartões que nunca ficam desatualizados.</p>
</details>

<details class="faq-item">
<summary>Continuamos a precisar de cartões físicos com os digitais?</summary>
<p>Não. As pessoas podem <a href="/pt/blog/share-digital-business-card-without-app-download/">partilhar o seu cartão</a> com um código QR, uma ligação, a Apple Wallet ou a Google Wallet, e quem o recebe não precisa de nenhuma app. Um cartão ou uma tag NFC é opcional, e <a href="/pt/affiliate-links/">qualquer tag NFC</a> funciona com a app. Para o e-mail, o <a href="/pt/tools/email-signature-generator/">gerador de assinaturas</a> coloca a ligação do cartão por baixo de cada mensagem.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"cost.paperHow": "{n} caixas a {p}",
"cost.paperHow1": "1 caixa a {p}",
"cost.digitalYear": "{n} pessoas a {p} por ano",
"cost.digitalMonth": "{n} pessoas a {p} por mês",
"cost.digitalSaves": "O digital poupa",
"cost.paperSaves": "O papel poupa",
"cost.same": "Diferença",
"cost.ownPrice": "O seu próprio preço.",
"cost.breakeven": "Um lugar custa o mesmo que {n} caixas de cartões em papel por pessoa e por ano."
}</script>
<script type="module" src="/tools/tools.mjs"></script>
