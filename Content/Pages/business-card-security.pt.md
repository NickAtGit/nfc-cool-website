---
title: "Segurança no NFC.cool Business Card: como protegemos os seus dados"
slug: "business-card/security"
description: "Como o NFC.cool Business Card protege os seus cartões, os seus contactos e os leads da sua equipa: encriptação, acessos, o que guardamos e durante quanto tempo, e como comunicar um problema."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# Segurança no NFC.cool Business Card

O seu cartão, os contactos que recolhe e os leads da sua equipa são seus. Protegemo-los em trânsito, onde estão guardados e dentro da sua equipa, guardamos apenas o que precisamos durante o tempo de que precisamos, e nunca vendemos nada disso. Esta página explica como, e liga cada ponto ao sítio onde assumimos esse compromisso.

<p class="landing-hero-trust">Última revisão a 8 de dezembro de 2026</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="O ecrã das definições do perfil num telemóvel, ao lado de um cadeado que se abre e volta a fechar" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## Em trânsito

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>HTTPS em todas as ligações</h3><p>As apps, as páginas dos cartões e o painel web comunicam com os nossos servidores apenas por HTTPS, e os navegadores são instruídos a não usar mais nada. <a href="/privacy/business-card/#security">Política de privacidade</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>Uma ligação encriptada à base de dados</h3><p>O nosso servidor também só acede à base de dados através de uma ligação encriptada.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>Webhooks assinados</h3><p>Cada webhook que enviamos a uma equipa leva uma assinatura e um carimbo de data e hora, para que o sistema que o recebe possa confirmar que veio de nós e que não foi reenviado. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Acordo de tratamento de dados, Anexo 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>Certificados para o seu próprio domínio</h3><p>Quando uma equipa usa o seu próprio domínio para os cartões, obtemos e renovamos o certificado desse domínio, para que essas ligações também sejam encriptadas.</p></article>
</div>

</section>

<section class="page-section">

## Onde ficam guardados

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>Encriptados em repouso</h3><p>A nossa base de dados funciona no serviço de bases de dados geridas da DigitalOcean, que encripta os dados em repouso.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>Palavras-passe e PINs</h3><p>As palavras-passe são guardadas como hashes com salt, nunca em texto simples. O PIN de um cartão privado é guardado encriptado. <a href="/privacy/business-card/#security">Política de privacidade</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>Tokens</h3><p>De cada token de acesso à API da equipa e aos assistentes de IA, guardamos apenas um hash. Os tokens do HubSpot e do Salesforce são guardados encriptados.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>Os ficheiros privados continuam privados</h3><p>Uma selfie deixada juntamente com os dados de contacto e as suas exportações de dados são guardadas em privado. Só abrem através de uma ligação assinada que expira ao fim de uma hora, no caso de uma selfie, e ao fim de 60 segundos, no caso de uma exportação.</p></article>
</div>

</section>

<section class="page-section">

## Quem tem acesso

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>Funções numa equipa</h3><p>Proprietário, administrador, gestor, faturação ou membro. Os membros veem apenas os seus próprios cartões e contactos. A função de faturação não vê contacto nenhum. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">Acordo de tratamento de dados, Anexo 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>Terminar sessão em todo o lado</h3><p>As apps iniciam sessão com tokens de acesso que duram 15 minutos. "Terminar sessão em todo o lado", uma alteração ou uma reposição da palavra-passe terminam de imediato todas as outras sessões.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>Tokens para assistentes de IA</h3><p>Um token dá acesso a uma única equipa, só lê a menos que autorize alterações, expira ao fim de 90 dias, salvo se escolher outro prazo, e deixa de funcionar quando o seu titular sai da equipa. Os administradores veem todas as chamadas que faz.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>Limites contra tentativas ao acaso</h3><p>O início de sessão, a introdução do PIN e os formulários de contacto têm um limite de tentativas. Os contadores são guardados, no máximo, durante um dia.</p></article>
</div>

</section>

<section class="page-section">

## Como trabalhamos

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>Revisões de segurança internas regulares</h3><p>Revemos regularmente o serviço à procura de problemas de segurança e corrigimos o que encontramos. Todos os testes correm antes de cada versão, e nada é lançado se algum falhar.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>Privilégios mínimos no servidor</h3><p>O serviço funciona sem direitos de administrador, e o nosso próprio acesso de administração exige autenticação de dois fatores. Quando lê um site por si, por exemplo para criar um cartão a partir do seu site, só acede a endereços públicos, nunca à nossa rede interna.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>Registos com menos informação</h3><p>Os nossos registos de pedidos ficam sem PINs nem tokens de início de sessão, permanecem no nosso servidor e são apagados ao fim de 14 dias. Os relatórios de erros chegam ao Sentry sem endereços IP, dados de contacto, endereços de e-mail, PINs nem tokens. <a href="/privacy/business-card/#technical-data-errors-and-security">Política de privacidade</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>Cópias de segurança que expiram</h3><p>Os dados apagados permanecem nas cópias de segurança da nossa base de dados durante até 7 dias, até serem substituídos. <a href="/privacy/business-card/#how-long-we-keep-data">Durante quanto tempo guardamos os dados</a></p></article>
</div>

</section>

<section class="page-section">

## Os seus dados, a sua decisão

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>Exporte tudo</h3><p>Descarregue todos os seus dados num ficheiro ZIP a qualquer momento, no painel web ou na app. <a href="/privacy/business-card/#download-your-data">Descarregar os seus dados</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>Apague a sua conta</h3><p>Na app, no painel web ou por e-mail. A sua conta, os seus cartões e os respetivos contactos são apagados. <a href="/privacy/business-card/#delete-your-account">Apagar a sua conta</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>Nunca vendidos</h3><p>Não vendemos os seus dados nem os contactos que recolhe, e não usamos os seus leads para nenhum fim nosso. <a href="/privacy/business-card/">Política de privacidade</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>Os seus direitos ao abrigo do RGPD</h3><p>Acesso, retificação, apagamento, limitação, portabilidade e oposição. Respondemos no prazo de um mês. <a href="/privacy/business-card/#your-rights">Os seus direitos</a></p></article>
</div>

</section>

<section class="page-section">

## Para equipas

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>Um acordo de tratamento de dados para cada equipa</h3><p>O nosso acordo ao abrigo do art. 28.º do RGPD faz parte dos nossos termos e aplica-se a todas as equipas, sem nada para assinar. <a href="/terms/business-card/dpa/">Acordo de tratamento de dados</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>Todos os subcontratantes identificados</h3><p>Os serviços que tratam os dados da sua equipa estão listados, com a sua localização e a garantia que se aplica a cada um. Avisamos os proprietários 30 dias antes de acrescentarmos ou substituirmos algum. <a href="/terms/business-card/dpa/#annex-3-subprocessors">Subcontratantes</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>Avisados em 48 horas</h3><p>Se uma violação afetar os dados da sua equipa, enviamos um e-mail aos proprietários da equipa sem demora injustificada e, sempre que possível, no prazo de 48 horas. <a href="/terms/business-card/dpa/#11-personal-data-breaches">Violações de dados pessoais</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>Os leads ficam com a equipa</h3><p>Quando alguém sai, os cartões e os contactos ficam com a sua equipa. Quando apaga a equipa, escolhe o que lhes acontece. <a href="/terms/business-card/dpa/#13-return-and-deletion">Devolução e eliminação</a></p></article>
</div>

O nosso servidor, a base de dados e os ficheiros estão alojados na DigitalOcean, nos seus centros de dados da zona de Nova Iorque, nos EUA. A [política de privacidade](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu) explica como é protegida cada transferência para fora da UE. Os questionários de segurança são bem-vindos: [envie-nos o seu](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## Encontrou um problema de segurança?

Por favor, [envie-nos um e-mail](mailto:info@nfc.cool?subject=Security) antes de mais nada, a dizer o que encontrou e como reproduzi-lo. Respondemos depressa, corrigimos o problema e avisamos quando estiver corrigido. Enquanto procura, não aceda a dados de outras pessoas nem perturbe o serviço.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">Tudo pronto para criar a sua equipa?</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
