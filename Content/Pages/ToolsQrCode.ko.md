---
title: "무료 QR 코드 생성기: 가입 없이, 만료 없이"
slug: "tools/qr-code-generator"
description: "링크나 텍스트를 원하는 색상의 QR 코드로 무료로 만들고 SVG나 PNG로 받으세요. 가입도 추적도 없고, 코드에 링크가 직접 들어가서 만료되지 않아요."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# QR 코드 생성기

링크를 붙여 넣거나 텍스트를 입력하면 바로 인쇄하거나 공유할 수 있는 QR 코드가 만들어져요. 무료이고 계정도 필요 없어요. 코드는 영원히 작동해요. 다른 회사 서버를 거치는 리디렉션이 아니라 링크 자체가 코드에 들어 있거든요.

</section>

<section class="page-section tool-stage">

<div id="tool-qr-code" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="qg-content">링크 또는 텍스트</label>
<textarea id="qg-content" class="nfc-reader-input nfc-reader-textarea" data-k="content" rows="3" placeholder="https://example.com" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea>
<label class="tool-label tool-label-spaced" for="qg-level">오류 정정 수준</label>
<select id="qg-level" class="nfc-reader-select" data-k="level">
<option value="L">낮음: 가장 작은 코드, 화면용</option>
<option value="M" selected>중간: 대부분의 인쇄물에 적합</option>
<option value="Q">높음: 거친 표면과 야외용</option>
<option value="H">최고: 긁힘과 오염에도 강함</option>
</select>
<p class="tool-fieldset-title">코드 색상</p>
<div class="tool-color"><input type="color" data-k="fg" value="#000000" aria-label="코드 색상"/></div>
<p class="tool-fieldset-title">배경 색상</p>
<div class="tool-color"><input type="color" data-k="bg" value="#FFFFFF" aria-label="배경 색상"/></div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>링크나 텍스트를 입력하세요.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVG 다운로드</button>
<button type="button" class="landing-cta-button" data-qr-png>PNG 다운로드</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## 언제나 잘 스캔되는 코드 만들기

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></span>
<h3>링크는 짧게</h3>
<p>글자가 하나 늘 때마다 점도 늘어나요. 링크가 짧으면 모듈이 큼직한 코드가 나와서, 휴대폰이 더 멀리서도 어두운 곳에서도 읽어요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 0 0 18z" fill="currentColor"/></svg></span>
<h3>밝은 바탕에 어두운 코드</h3>
<p>코드가 배경보다 확실히 어둡다면 어떤 색이든 괜찮아요. 어두운 배경에 밝은 코드는 많은 스캐너가 헷갈려 해서 도구가 미리 알려 줘요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg></span>
<h3>충분히 크게 인쇄하기</h3>
<p>팔을 뻗은 거리에서 읽는 코드라면 2cm 정도가 최소예요. 읽는 거리가 10cm 늘 때마다 1cm씩 더 키우세요. SVG는 어떤 크기에서도 선명해요.</p>
</article>

</div>

</section>

<section class="page-section">

## 이 코드가 만료되지 않는 이유

많은 QR 코드 사이트는 “동적” 코드를 만들어요. 코드에는 그 사이트의 단축 링크가 들어 있고, 그 링크가 다시 내 링크로 넘겨주는 방식이죠. 덕분에 사이트는 스캔 수를 셀 수 있지만, 체험 기간이 끝나거나 구독이 만료되면 코드를 꺼 버릴 수도 있어요. 실제로 이미 인쇄한 메뉴판, 전단지, 포장재가 그렇게 먹통이 됐어요.

여기서 만드는 코드는 정적 코드예요. 링크나 텍스트 자체를 담고 있어서 이 웹사이트도, 계정도, 저도 없이 작동해요. 대신 연결되는 곳을 바꾸려면 새 코드를 만들어야 해요. 인쇄한 코드의 목적지를 나중에 바꾸고 싶다면 직접 관리하는 페이지로 코드를 만들고, 그 페이지를 바꾸세요.

브랜드 색상에 가운데 로고까지 넣은 코드가 필요한가요? 무료 NFC.cool 앱의 [QR 코드 스튜디오](/ko/features/qr-scanner/)에서 만들 수 있고, 앱은 모든 종류의 QR 코드와 [바코드](/ko/tools/barcode-generator/)도 스캔해요. Wi-Fi와 연락처에는 전용 도구가 따로 있어요. [Wi-Fi QR 코드 생성기](/ko/tools/wifi-qr-code-generator/)와 [명함 QR 코드 생성기](/ko/tools/business-card-qr-code-generator/)예요. 아예 카메라 없이 쓰는 방법도 있어요. [NFC 태그](/ko/blog/nfc-tags-beginners-guide/)에 갖다 대기만 하면 같은 링크가 열려요.

</section>

<section class="page-hero nfc-reader-cta">

## QR 코드 스캔과 디자인

무료 NFC.cool 앱에서 모든 QR 코드와 바코드를 스캔하고, 로고와 색상을 넣은 코드를 디자인하세요.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-qr-code-ko&mt=8" class="landing-store-button is-apple" aria-label="App Store에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App Store에서 NFC.cool 다운로드" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-qr-code-ko" class="landing-store-button is-google" aria-label="Google Play에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google Play에서 NFC.cool 다운로드" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">QR 코드 생성기 자주 묻는 질문</h2>

<details class="faq-item">
<summary>이 QR 코드 생성기는 정말 무료인가요?</summary>
<p>네. 계정도, 워터마크도, 코드 개수 제한도, 유료 요금제도 없어요. 만든 코드는 판매하는 제품을 포함해 어디에든 써도 돼요.</p>
</details>

<details class="faq-item">
<summary>QR 코드가 만료되나요?</summary>
<p>아니요. 중간에 리디렉션 없이 링크나 텍스트가 코드에 직접 들어가기 때문에, 연결된 링크가 살아 있는 한 계속 작동해요.</p>
</details>

<details class="faq-item">
<summary>코드를 인쇄한 뒤에 링크를 바꿀 수 있나요?</summary>
<p>코드 자체로는 안 돼요. 정적 코드에는 만들 때 넣은 링크가 그대로 들어 있어요. 목적지가 바뀔 것 같다면 내 웹사이트의 페이지로 코드를 만들고, 필요할 때마다 그 페이지를 고치세요.</p>
</details>

<details class="faq-item">
<summary>오류 정정 수준은 무엇을 골라야 하나요?</summary>
<p>대부분의 인쇄물에는 중간이 알맞아요. 거친 표면이나 야외에 두는 코드, 가운데에 로고를 덮어 인쇄하는 코드라면 높음이나 최고를 고르세요. 대신 코드가 더 촘촘해져요. 낮음은 가장 작은 코드를 만들고 화면용으로 충분해요.</p>
</details>

<details class="faq-item">
<summary>SVG와 PNG 중 무엇을 써야 하나요?</summary>
<p>인쇄와 디자인 툴에는 SVG를 쓰세요. 어떤 크기에서도 선명해요. 문서, 슬라이드, 메시지처럼 이미지가 필요한 곳에는 PNG를 쓰세요. 폭은 1200픽셀이에요.</p>
</details>

<details class="faq-item">
<summary>코드에 넣은 내용이 개발자에게 보이나요?</summary>
<p>아니요. 코드는 브라우저에서 만들어지고, 입력한 내용은 업로드되거나 저장되거나 집계되지 않아요.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qrgen.empty": "링크나 텍스트를 입력하세요.", "qrgen.link": "스캔하면 {url} 주소가 열려요.", "qrgen.text": "스캔하면 이 텍스트가 보여요.", "qrgen.dense": "코드가 촘촘해요. 폭 3cm 이상으로 인쇄하거나 더 짧은 링크를 쓰세요.", "qrgen.low": "두 색이 너무 비슷해서 일부 카메라는 코드를 읽지 못해요. 코드를 더 어둡게 하거나 배경을 더 밝게 하세요.", "qrgen.inverted": "어두운 배경에 밝은 코드는 많은 휴대폰에서 스캔되지 않아요. 두 색을 서로 바꾸세요.", "qrgen.label": "QR 코드: {text}", "qr.size": "데이터 {b}바이트, {m} x {m} 크기의 QR 코드예요.", "qr.tooLong": "QR 코드 하나에 담기에는 너무 길어요. 내용을 줄이거나, 웹 페이지에 올리고 그 링크로 코드를 만드세요."}</script>
<script type="module" src="/tools/tools.mjs"></script>
