---
title: "Descodificador NDEF: descodifique online os bytes de uma tag NFC"
slug: "tools/ndef-decoder"
description: "Descodificador e analisador NDEF online e grátis. Cole o hex de uma tag NFC, de um dump de memória ou de um bloco TLV e veja cada registo: ligações, texto, vCards, Wi-Fi, smart posters, flags e prefixos."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Descodificador NDEF

Cole os bytes em bruto de uma tag NFC e eu desmonto a mensagem NDEF por si: cada registo, o seu tipo, as suas flags e o que diz. Aceita uma mensagem simples, um bloco TLV, um dump de memória NTAG a partir da página 0, um dump ICODE ou um ficheiro NDEF Type 4.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">Bytes da sua tag, em hex</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">Experimentar um exemplo</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## O que o descodificador entende

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>Todos os tipos de registo</h3>
<p>Ligações com o prefixo URI expandido, texto com o seu idioma, contactos vCard, credenciais de Wi-Fi, smart posters com os seus registos internos, registos de apps Android, tipos MIME e tipos externos.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Seja o que for que copiou</h3>
<p>Espaços, dois pontos, vírgulas, quebras de linha e prefixos <code>0x</code> não são problema. Encontro a mensagem sozinho: no início, dentro de um TLV, depois do capability container de um NTAG no byte 12, ou a seguir ao comprimento de um ficheiro Type 4.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>Os bits do cabeçalho</h3>
<p>Cada registo mostra o seu byte de flags com MB, ME, CF, SR e IL explicados, o formato do nome do tipo, o comprimento do payload e os bytes em bruto, para que possa verificar um codificador byte a byte.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>De que tag precisa</h3>
<p>Depois de descodificar, digo-lhe o chip comum mais pequeno em que a mensagem cabe. A <a href="/pt/tools/nfc-tag-size-calculator/">calculadora de tamanho de tags</a> faz o caminho inverso: constrói os bytes por si.</p>
</article>

</div>

</section>

<section class="page-section">

## Ler um registo NDEF à mão

Pegue no exemplo da própria ficha técnica da NXP, `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`:

<div class="table-scroll">

| Bytes | Campo | Significado |
| --- | --- | --- |
| D1 | flags | 1101 0001: início da mensagem, fim da mensagem, registo curto, formato do nome do tipo 1 (well-known) |
| 01 | comprimento do tipo | o tipo tem 1 byte |
| 0C | comprimento do payload | seguem-se 12 bytes de payload depois do tipo |
| 55 | tipo | "U", um registo URI |
| 01 | prefixo URI | o código 01 corresponde a http://www. |
| 6E 78 70 ... 66 63 | resto do URI | nxp.com/nfc |

</div>

No conjunto, a tag abre `http://www.nxp.com/nfc`. A lista completa dos códigos de prefixo e dos outros tipos de registo está no meu [guia definitivo das tags NFC](/pt/blog/ultimate-nfc-tag-guide/).

</section>

<section class="page-hero nfc-reader-cta">

## Tire os bytes de uma tag

A <a href="/pt/features/nfc-reader-writer/">app NFC.cool</a> gratuita lê qualquer tag e mostra os seus registos e, no iPhone e no Android, consegue fazer um dump da memória em bruto do chip para colar aqui. No Android, o meu <a href="/pt/online-nfc-reader/">leitor NFC online</a> mostra os registos de uma tag no navegador.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-pt&mt=8" class="landing-store-button is-apple" aria-label="Descarregar na App Store" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="Descarregar a NFC.cool na App Store" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-pt" class="landing-store-button is-google" aria-label="Obter no Google Play" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Obter a NFC.cool no Google Play" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Perguntas frequentes sobre o descodificador NDEF</h2>

<details class="faq-item">
<summary>O que é o NDEF?</summary>
<p>O NDEF, NFC Data Exchange Format, é o envelope que os telemóveis usam para guardar dados em <a href="/pt/blog/nfc-tags-beginners-guide/">tags NFC</a>. Uma mensagem contém um ou mais registos, e cada registo tem um tipo (uma ligação, um texto, um contacto) e um payload.</p>
</details>

<details class="faq-item">
<summary>Posso colar um dump de memória completo?</summary>
<p>Sim. Para tags NTAG e Ultralight, cole o dump a partir da página 0: encontro o capability container no byte 12 e leio os TLV que vêm a seguir. Os dumps ICODE que começam pelo capability container também funcionam.</p>
</details>

<details class="faq-item">
<summary>Porque diz que não foi encontrada nenhuma mensagem NDEF?</summary>
<p>Os bytes podem vir de uma tag que nunca foi formatada para NDEF, de um setor MIFARE Classic com as suas chaves, ou do meio de uma mensagem. Experimente colar a partir do primeiro byte da memória de utilizador, ou a partir da página 0 do dump.</p>
</details>

<details class="faq-item">
<summary>Os meus bytes são enviados para algum lado?</summary>
<p>Não. O descodificador funciona no seu navegador. O que cola nunca sai do seu dispositivo.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{
"bytes": "bytes",
"common": "comum",
"decode.source.message": "Lido como uma mensagem NDEF simples.",
"decode.source.tlv": "Encontrei a mensagem NDEF dentro de um bloco TLV (03 ...).",
"decode.source.type2Dump": "Lido como um dump de memória Type 2 (NTAG, Ultralight) a partir da página 0.",
"decode.source.type5Dump": "Lido como um dump de memória Type 5 (ICODE, ST25DV) a partir do capability container.",
"decode.source.type4File": "Lido como um ficheiro NDEF Type 4 com o seu comprimento de dois bytes.",
"decode.err.empty": "Cole os bytes da sua tag em hex.",
"decode.err.notHex": "Isto não é hex. Use só 0-9 e A-F; espaços, dois pontos e 0x não são problema.",
"decode.err.odd": "Falta um dígito: o hex vem aos pares.",
"decode.err.noNdef": "Não consegui encontrar uma mensagem NDEF nestes bytes.",
"decode.err.truncated": "A mensagem acaba antes do tempo: o cabeçalho promete mais bytes do que os que colou.",
"decode.err.invalid": "Estes bytes não formam uma mensagem NDEF válida.",
"decode.empty": "A tag está formatada para NDEF, mas não contém registos.",
"decode.records": "{n} registos, {b} bytes no total.",
"decode.record1": "1 registo, {b} bytes no total.",
"decode.fit": "Esta mensagem cabe num {chip}, o mais pequeno dos chips comuns em que cabe.",
"decode.fitRare": "Esta mensagem é demasiado grande para os chips comuns; o chip mais pequeno em que cabe é o {chip}.",
"decode.record": "Registo {n}",
"kind.uri": "Ligação",
"kind.phone": "Telefone",
"kind.email": "Email",
"kind.sms": "SMS",
"kind.location": "Localização",
"kind.text": "Texto",
"kind.vcard": "Cartão de contacto",
"kind.wifi": "Rede Wi-Fi",
"kind.smartPoster": "Smart Poster",
"kind.androidApp": "App Android",
"kind.mime": "Dados MIME",
"kind.external": "Tipo externo",
"kind.empty": "Registo vazio",
"kind.chunk": "Registo fragmentado",
"kind.unknown": "Registo desconhecido",
"field.tnf": "Formato do nome do tipo",
"field.type": "Tipo",
"field.id": "ID do registo",
"field.payload": "Payload",
"field.flags": "Flags",
"field.lang": "Idioma",
"field.encoding": "Codificação",
"field.prefix": "Prefixo URI",
"field.ssid": "Rede",
"field.auth": "Segurança",
"field.key": "Palavra-passe",
"field.name": "Nome",
"field.raw": "Bytes em bruto",
"field.offset": "Posição",
"value.binary": "(dados binários, veja os bytes em bruto)",
"value.none": "(nenhum)"
}</script>
<script type="module" src="/tools/tools.mjs"></script>
