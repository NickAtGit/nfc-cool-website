---
id: "nfc-app-blocker-2026-12"
title: "Bloqueei as minhas redes sociais com uma tag NFC que está na garagem"
date: "2026-12-06"
tags: ["iphone", "nfc-tags", "announcements"]
summary: "O Bloqueador de apps NFC da NFC.cool Tools tranca as aplicações que escolher atrás do ecrã de bloqueio do Tempo de ecrã da Apple, e só a leitura da sua tag NFC as desbloqueia. A minha está na garagem. Explico como funciona e como o configurar no iPhone."
image: "/assets/images/Blog/nfc-app-blocker-iphone.webp"
imageAlt: "Um iPhone com o ecrã de bloqueio de uma aplicação de redes sociais trancada, ao lado de uma tag NFC numa prateleira da garagem"
author: "Nicolo Stanciu"
metaTitle: "Bloqueador de apps NFC para iPhone: tranque apps com uma tag"
metaDescription: "Bloqueie as redes sociais e outras aplicações que o distraem no iPhone até ler uma tag NFC. Serve qualquer tag, configura-se num minuto e a NFC.cool nunca vê as suas apps."
ogTitle: "A única chave das minhas redes sociais está na garagem"
ogDescription: "O Bloqueador de apps NFC tranca as aplicações que o distraem até ler uma tag NFC. Ponha a tag num sítio onde tenha de ir a pé."
---
Neste momento, as minhas aplicações de redes sociais estão bloqueadas. Quando abro uma, o iPhone mostra um ecrã de bloqueio em vez do feed, e a única coisa que o faz desaparecer é uma tag NFC lá em baixo, na garagem.

Por isso, sempre que o polegar se desvia para um desses ícones, tenho de escolher: descer à garagem e ler a tag, ou pousar o telemóvel. Na maior parte das vezes, pouso o telemóvel. É exatamente essa a ideia.

Fui vendo bloqueadores de aplicações que usam NFC precisamente para isto, e a ideia não me saiu da cabeça. Pegar numa tag que custa uns cêntimos e transformá-la em algo útil no mundo real é o que mais gosto em construir a NFC.cool, por isso fiz a minha própria versão. Chama-se **Bloqueador de apps NFC** e está na nova versão da [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-pt&mt=8) para iPhone.

---

## Porque é que uma tag funciona melhor do que um temporizador

O iPhone já tem limites no Tempo de ecrã. Eu já os configurei, e provavelmente o leitor também. O problema é que o limite traz consigo uma forma de o ignorar, ali mesmo no ecrã. Quando passar o limite custa um toque, o limite perde precisamente no momento em que mais faz falta.

Uma tag muda o preço do desbloqueio. Deixa de ser um toque e passa a ser uma caminhada. E algures pelo caminho costuma dar por si a pensar que, afinal, nem tinha assim tanta vontade de andar a fazer scroll.

É o mesmo truque de guardar as bolachas na prateleira mais alta. Continuam lá. Só que agora tem de as querer mesmo.

Há bloqueadores de aplicações que obrigam a comprar o seu próprio disco NFC. O Bloqueador de apps NFC não precisa de hardware especial: serve qualquer tag NFC, seja um [autocolante, um porta-chaves ou um cartão](/pt/blog/ultimate-nfc-tag-guide/#formatos-e-alcance-de-leitura). A aplicação reconhece a tag pelo [ID do chip](/pt/blog/ultimate-nfc-tag-guide/#o-uid), por isso não é preciso gravar nada nela. Se ainda não tem tags, o meu [guia de tags NFC para principiantes](/pt/blog/nfc-tags-beginners-guide/) explica quais deve comprar.

---

## Configurado num minuto

Abra a [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-pt&mt=8), vá ao separador NFC e encontra o **Bloqueador de apps NFC** em Aplicações NFC, mesmo ao lado do [Alarme NFC](/pt/blog/nfc-alarm-clock/).

1. **Permita o acesso ao Tempo de ecrã.** O Bloqueador de apps NFC assenta na [API do Tempo de ecrã da Apple](https://developer.apple.com/documentation/familycontrols), por isso o iOS pergunta uma única vez e basta confirmar.
2. **Crie um perfil.** Dê-lhe um nome (o meu chama-se "Redes sociais") e escolha, no seletor da própria Apple, o que vai ficar bloqueado: aplicações soltas, categorias inteiras ou sites.
3. **Associe uma tag.** Aproxime o iPhone da tag e dê-lhe um nome. A minha chama-se Garagem. Um perfil pode ter até quatro tags. Qualquer uma delas o desbloqueia, a menos que ative "Exigir todas as etiquetas para desbloquear".
4. **Bloqueie.** Leia a tag e as aplicações ficam bloqueadas.

Há ainda um extra opcional: a aplicação pode gravar uma ligação de desbloqueio na tag. O iPhone XS e os modelos mais recentes [leem tags em segundo plano](/pt/blog/nfc-on-iphones-insider-look/), por isso, com a ligação gravada, basta aproximar o telemóvel da tag para o ecrã de desbloqueio abrir logo, sem ter de abrir a aplicação primeiro.

<figure class="phone-figure" data-layout="stage">
<figcaption>Um perfil, uma tag</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/1-home-440w.webp" alt="O NFC App Blocker na aplicação NFC.cool Tools com o perfil Social media, a tag Garage, Off, a linha Add profile e This week ainda sem nenhuma vez em que resistiu"><p><strong>Crie um perfil.</strong> Um perfil para cada grupo de aplicações que quer bloquear.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/2-profile-440w.webp" alt="O seletor do Tempo de ecrã da Apple para o perfil Social media, com 4 aplicações escolhidas na categoria Social"><p><strong>Escolha as aplicações.</strong> É o seletor da Apple que as mostra; a NFC.cool nunca sabe quais escolheu.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/3-tag-440w.webp" alt="As tags-chave do novo perfil, com a tag Garage associada pelo ID do chip, as opções Locks itself e o Strict mode ativado"><p><strong>Associe a tag.</strong> Qualquer tag NFC serve, reconhecida pelo ID do chip.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/4-locked-440w.webp" alt="Social media está bloqueado: leia a sua tag Garage para o desbloquear, por cima das aplicações que bloqueia, Threads, Instagram, Facebook e TikTok, e do botão Scan tag"><p><strong>Bloqueado.</strong> A partir daqui, só a tag Garagem volta a abrir as aplicações.</p></li>
</ol>
</figure>

---

## O que acontece quando abre uma aplicação bloqueada

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/5-block-screen-440w.webp" alt="O ecrã de bloqueio sobre o Instagram: o Instagram está bloqueado, faz parte de Social media e a sua tag Garage desbloqueia-o, com Scan tag e More options e o temporizador do bloqueio na Dynamic Island"><p><strong>O ecrã de bloqueio.</strong> Indica o perfil e a tag, para saber até onde tem de ir.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/6-more-options-440w.webp" alt="O menu More options no ecrã de bloqueio: 5 minute break, Emergency unlock, Not now e Cancel"><p><strong>Mais opções.</strong> Uma pausa ou o desbloqueio de emergência, nos perfis que não são rígidos.</p></li>
</ol>
</figure>

É aqui que a coisa fica séria. Toque numa aplicação bloqueada e o iOS mostra, em vez dela, o ecrã de bloqueio: o nome da aplicação, o perfil a que pertence e a tag que a desbloqueia. Tem três botões.

- **Ler etiqueta** leva-o para a NFC.cool, pronta a ler. Depois, é ir a pé até à tag.
- **Agora não** fecha a aplicação.
- **Mais opções** oferece uma pausa curta ou o desbloqueio de emergência, exceto se o perfil for rígido. Já lá vamos.

Sempre que abre uma aplicação bloqueada e a deixa bloqueada, a aplicação regista que **resistiu**. Gosto deste número mais do que esperava. É o único número no meu telemóvel que sobe quando uso *menos* o telemóvel.

---

## Bloquear sem ler a tag

Ler a tag é a forma mais óbvia de bloquear um perfil, mas nem sempre se vai lembrar de o fazer. Por isso, um perfil também se pode bloquear sozinho:

- **Com horário.** Escolha os dias e um intervalo de horas, por exemplo nos dias úteis das 9:00 às 17:00. O bloqueio termina quando o intervalo termina.
- **Com um Foco.** Nas Definições do iOS, adicione a NFC.cool como filtro de Foco e escolha o perfil. Fica bloqueado enquanto esse Foco estiver ativo.
- **Durante a noite, até o Alarme NFC ser parado.** O perfil bloqueia a uma hora que define à noite e desbloqueia quando lê, de manhã, a última tag do seu Alarme NFC. Sair da cama passa a ser a chave.
- **A partir do resto do iPhone.** O Centro de controlo, o botão Ação, um widget, a Siri ou a app Atalhos podem bloquear um perfil, e a Siri sabe dizer-lhe se está bloqueado e há quanto tempo.

Há uma regra que segura tudo isto: terminar um bloqueio antes do tempo exige sempre a tag. Um horário acaba quando acaba o intervalo e um bloqueio por Foco acaba quando o Foco é desativado, mas, se quiser sair antes disso, tem de ir a pé. Enquanto um perfil está bloqueado, uma Atividade em direto no ecrã bloqueado mostra há quanto tempo está assim.

---

## O modo rígido e as portas de saída

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/7-emergency-440w.webp" alt="Emergency unlock com a frase I am unlocking Social media without my tag meio escrita, por cima do botão Unlock Social media"><p><strong>Desbloqueio de emergência.</strong> Escreva a frase para entrar sem a tag, uma vez por dia.</p></li>
</ol>
</figure>

Os perfis novos começam em **modo rígido**, porque é a versão que funciona mesmo. Enquanto um perfil rígido está bloqueado, não há pausas nem desbloqueio de emergência, e não é possível apagar nenhuma aplicação do telemóvel, nem sequer a NFC.cool. A tag é a única chave.

Se preferir um perfil mais brando, desative o modo rígido e passa a ter duas portas de saída:

- **Pausas** de 5, 10 ou 15 minutos, num número fixo por dia. Inicia-se uma a partir do ecrã de bloqueio, e o bloqueio volta sozinho quando a pausa termina.
- **Desbloqueio de emergência**, para quando a tag se perdeu ou há coisas que não podem mesmo esperar. Tem de escrever, letra a letra, uma frase como "Estou a desbloquear Redes sociais sem a minha etiqueta.", e o desbloqueio de emergência seguinte só fica disponível 24 horas depois.

É a mesma lógica da paragem de emergência do Alarme NFC: sair deve dar mais ou menos o mesmo trabalho que ir buscar a tag.

Ainda assim, um bloqueio sem saída nenhuma seria má ideia, por isso a aplicação di-lo com todas as letras, e eu também: as Definições do iOS podem sempre desativar o acesso da NFC.cool ao Tempo de ecrã, e isso termina todos os bloqueios. É uma regra da Apple, e acho que é a certa. O modo rígido torna o bloqueio forte o suficiente para ganhar a um momento de preguiça, não mais forte do que o seu próprio telemóvel.

---

## O que a NFC.cool nunca vê

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/8-week-440w.webp" alt="This week no NFC App Blocker: resistiu 2 vezes, um gráfico das vezes em que resistiu e dos desbloqueios, e os números do Tempo de ecrã das aplicações bloqueadas"><p><strong>Esta semana.</strong> As vezes em que resistiu, ao lado dos números do Tempo de ecrã que o iOS guarda só para si.</p></li>
</ol>
</figure>

Uma aplicação que sabe a que aplicações não consegue resistir fica a saber muito sobre si. Por isso, construí esta para saber o mínimo possível. As aplicações escolhem-se no seletor da Apple, e é o iOS que mostra os nomes delas. A NFC.cool nunca fica a saber quais escolheu.

O resumo semanal funciona da mesma forma. Em **Esta semana** vê quanto tempo passou nas aplicações bloqueadas e quantas vezes pegou nelas, mas é o iOS que desenha esses números, em privado, dentro da aplicação, e eles nunca chegam à NFC.cool. Ao lado aparecem as contas do próprio Bloqueador de apps NFC: bloqueios, desbloqueios com a tag, pausas, desbloqueios de emergência e as vezes em que resistiu.

---

## Onde pôr a tag

No fundo, a força do bloqueio é só a distância até à tag. Em cima da secretária, ao seu lado, é um pequeno contratempo. Na garagem, obriga a tomar uma decisão. Escolha um sítio que dê algum trabalho a alcançar, mas não tanto que acabe por descolar a tag e andar com ela no bolso.

O Bloqueador de apps NFC está na [NFC.cool Tools, na App Store](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-pt&mt=8). A minha tag está na garagem. Onde vai ficar a sua?
