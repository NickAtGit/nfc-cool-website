---
title: "무료 바코드 생성기: EAN-13부터 Data Matrix까지 90가지"
slug: "tools/barcode-generator"
description: "EAN-13, UPC-A, Code 128, Code 39, ITF-14, GS1-128, ISBN, Data Matrix, PDF417, Aztec, 우편 바코드 등 90가지 바코드를 무료로 만들고 SVG나 PNG로 받으세요. 가입이 필요 없고 아무것도 업로드되지 않아요."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# 바코드 생성기

90가지 바코드 중 하나를 고르고 숫자나 텍스트를 입력하면 제대로 스캔되는 바코드를 받을 수 있어요. 상품 코드, 배송 라벨, 재고 라벨, 2D 코드, 우편 바코드까지 만들어요. 상품 번호에는 체크 디지트가 자동으로 붙어요. 무료이고 계정도 필요 없어요. 입력한 내용은 브라우저 밖으로 나가지 않아요.

</section>

<section class="page-section tool-stage">

<div id="tool-barcode" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="bg-format">바코드 종류</label>
<select id="bg-format" class="nfc-reader-select" data-k="format">
<optgroup label="소매 상품">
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
<optgroup label="배송과 물류">
<option value="gs1-128" data-kind="linear" data-example="(01)09521234543213(10)ABC123">GS1-128</option>
<option value="itf14" data-kind="linear" data-example="1540014128876">ITF-14</option>
<option value="sscc18" data-kind="linear" data-example="(00)095012345678901237">SSCC-18</option>
<option value="ean14" data-kind="linear" data-example="(01)09521234543213">EAN-14</option>
<option value="interleaved2of5" data-kind="linear" data-example="2401234567">Interleaved 2 of 5</option>
<option value="identcode" data-kind="linear" data-example="563102430313">Deutsche Post Identcode</option>
<option value="leitcode" data-kind="linear" data-example="21348075016401">Deutsche Post Leitcode</option>
</optgroup>
<optgroup label="라벨, 재고, 산업">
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
<optgroup label="의료">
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
<optgroup label="2D 코드">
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
<optgroup label="우편">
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
<label class="tool-label tool-label-spaced" for="bg-value">숫자 또는 텍스트</label>
<input id="bg-value" type="text" class="nfc-reader-input" data-k="value" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-check"><input type="checkbox" data-k="text" checked/> 바 아래에 텍스트 표시</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-bc-out></div>
<p class="tool-qr-info" data-bc-info>바코드에 넣을 숫자나 텍스트를 입력하세요. 예: 400638133393</p>
<div class="tool-actions" data-bc-actions hidden>
<button type="button" class="landing-cta-button" data-bc-svg>SVG 다운로드</button>
<button type="button" class="landing-cta-button" data-bc-png>PNG 다운로드</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## 어떤 바코드가 필요할까요?

<div class="table-scroll">

| 종류 | 담는 내용 | 용도 |
| --- | --- | --- |
| EAN-13 | 숫자 12자리와 체크 디지트 | 전 세계 매장에서 파는 상품 |
| UPC-A | 숫자 11자리와 체크 디지트 | 미국과 캐나다 매장에서 파는 상품 |
| EAN-8, UPC-E | 숫자 7자리나 6자리와 체크 디지트 | 일반 크기 코드가 들어가지 않는 작은 포장 |
| ISBN, ISSN, ISMN | 도서, 잡지, 악보 번호 | 책, 잡지, 인쇄 악보 |
| GS1-128, ITF-14, SSCC-18 | 상품 번호, 로트, 날짜, 출하 번호 | 상자, 팔레트, 배송 라벨 |
| Code 128 | 문자, 숫자, 기호 | 재고와 선반 라벨, 일련번호, 사내에서 쓰는 모든 것 |
| Code 39 | 대문자, 숫자, 몇 가지 기호 | 오래된 시스템, 사원증, 자산 라벨 |
| QR Code, Data Matrix | 최대 수천 자 | 링크, 티켓, 부품과 포장에 찍는 아주 작은 코드 |
| PDF417, Aztec | 최대 1,000자 정도 | 탑승권, 신분증, 기차표 |

</div>

메뉴에는 신선식품에 쓰는 GS1 DataBar, 도서관과 혈액원에서 쓰는 Codabar, 약국 코드(Pharmacode, PZN, Code 32), 의료기기용 HIBC 코드, 그리고 USPS Intelligent Mail, Royal Mail, Japan Post처럼 우편 서비스가 편지에 찍는 바코드도 있어요. 종류를 고르면 어떤 값을 넣는지 예시가 나와요.

매장에서 상품을 팔려면 EAN이나 UPC 번호를 상품 번호 발급 기관인 GS1에서 받아야 해요. 내 이름으로 등록된 업체 코드를 바탕으로 번호가 나와요. 임의로 지은 번호는 다른 회사 상품의 번호일 수 있고, 유통업체는 이를 확인해요. 자체 재고, 선반, 자산, 행사용이라면 Code 128 바코드에 어떤 숫자나 텍스트를 넣어도 괜찮아요. 내 시스템에서만 의미가 있으면 되니까요.

</section>

<section class="page-section">

## 잘 스캔되게 인쇄하기

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5v14M7 5v14M10 5v14M14 5v14M18 5v14M21 5v14"/></svg></span>
<h3>흰 여백 남기기</h3>
<p>코드 둘레의 빈 공간도 코드의 일부예요. 스캐너는 이 여백으로 코드가 시작하는 곳을 찾기 때문에, 여백을 잘라 내거나 바에 바짝 붙여 글자를 인쇄하면 안 돼요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>늘리지 말고 비율대로 키우기</h3>
<p>바코드 크기는 가로세로 같은 비율로 바꾸세요. 폭만 늘리면 얇은 바와 굵은 바의 비율이 달라져서 코드가 읽히지 않아요. EAN-13 바코드는 표준 크기에서 폭이 37mm예요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>대량 인쇄 전에 테스트하기</h3>
<p>천 장을 주문하기 전에 한 장만 인쇄해서 휴대폰으로 스캔해 보세요. 흰 바탕에 검은색이 가장 안전해요. 빨간 바는 많은 레이저 스캐너가 알아보지 못해요.</p>
</article>

</div>

</section>

<section class="page-section">

## 휴대폰으로 바코드 스캔하기

무료 NFC.cool 앱의 [바코드 스캐너](/ko/features/barcode-scanner/)는 EAN, UPC, Code 128, Code 39, ITF, Codabar, PDF417, Aztec, Data Matrix 등을 읽어요. 재고 조사 때는 일괄 모드로 하나씩 연달아 스캔할 수 있고, 상품 번호로 상품을 찾아 주기도 해요. 링크를 담은 코드가 필요하다면 [QR 코드 생성기](/ko/tools/qr-code-generator/)를 쓰세요. 바로 그런 용도로 만든 도구라서 색상도 고를 수 있어요.

</section>

<section class="page-hero nfc-reader-cta">

## 모든 바코드 스캔하기

무료 NFC.cool 앱에서 바코드와 QR 코드를 하나씩, 또는 선반 하나를 통째로 연달아 스캔하세요.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-barcode-ko&mt=8" class="landing-store-button is-apple" aria-label="App Store에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App Store에서 NFC.cool 다운로드" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-barcode-ko" class="landing-store-button is-google" aria-label="Google Play에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google Play에서 NFC.cool 다운로드" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">바코드 생성기 자주 묻는 질문</h2>

<details class="faq-item">
<summary>어떤 바코드를 만들 수 있나요?</summary>
<p>90가지예요. 소매용 코드(EAN, UPC, ISBN, GS1 DataBar), 배송용 코드(GS1-128, ITF-14, SSCC-18), 범용 코드(Code 128, Code 39, Code 93, Codabar, 2 of 5 등), 의료용 코드, 2D 코드(QR Code, Data Matrix, PDF417, Aztec, MaxiCode, DotCode, Han Xin), 그리고 미국, 영국, 네덜란드, 일본, 호주의 우편 바코드를 만들 수 있어요.</p>
</details>

<details class="faq-item">
<summary>체크 디지트가 뭔가요?</summary>
<p>EAN, UPC, ITF-14 번호의 마지막 숫자예요. 나머지 숫자로 계산하기 때문에, 스캐너가 숫자 하나를 잘못 읽으면 알아챌 수 있어요. 체크 디지트를 빼고 입력하면 도구가 붙여 주고, 넣어서 입력하면 도구가 맞는지 확인해요.</p>
</details>

<details class="faq-item">
<summary>판매하는 상품에 이 바코드를 써도 되나요?</summary>
<p>바코드 이미지는 어디에 써도 돼요. 중요한 건 번호예요. 매장과 온라인 마켓은 GS1에 내 회사 이름으로 등록된 EAN이나 UPC 번호를 요구해요. 그 번호가 있다면 이 도구로 바코드를 그릴 수 있어요.</p>
</details>

<details class="faq-item">
<summary>GS1 데이터는 어떻게 입력하나요?</summary>
<p>응용 식별자를 하나씩 괄호에 넣고 바로 뒤에 값을 쓰세요. 상품 번호는 (01), 로트 번호는 (10), 유통기한은 (17)로 시작해요. 예를 들면 (01)09521234543213(10)ABC123처럼요. GS1 종류를 고르면 이 형식이 예시로 나와요.</p>
</details>

<details class="faq-item">
<summary>Code 128, Code 39 중 무엇을 써야 하나요?</summary>
<p>새로 만든다면 Code 128 쪽이 좋아요. 소문자와 기호도 담을 수 있고 크기도 더 작아요. Code 39 쪽은 오래된 시스템이나 스캐너가 요구할 때만 고르세요.</p>
</details>

<details class="faq-item">
<summary>무료인가요? 데이터가 어딘가로 전송되나요?</summary>
<p>무료이고, 계정도 사용 제한도 없어요. 바코드는 브라우저에서 그려지고, 입력한 내용은 업로드되거나 저장되지 않아요.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bc.empty": "바코드에 넣을 숫자나 텍스트를 입력하세요. 예: {example}", "bc.ok": "대량으로 인쇄하기 전에 휴대폰으로 한 번 스캔해 보세요.", "bc.err.check": "체크 디지트가 맞지 않아요. 마지막 숫자를 빼고 입력하면 올바른 숫자가 자동으로 붙어요.", "bc.err.tooLong": "{format} 형식에 담기에는 너무 길어요. 내용을 줄이거나 더 많이 담을 수 있는 종류를 고르세요.", "bc.err.gs1": "{format} 형식에는 응용 식별자를 하나씩 괄호에 넣은 GS1 데이터를 입력하세요. 예: {example}", "bc.err.format": "{format} 형식에는 이 값을 넣을 수 없어요. 예시: {example}", "bc.label": "{format}: {value}"}</script>
<script type="module" src="/tools/tools.mjs"></script>
