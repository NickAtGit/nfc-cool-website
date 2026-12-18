---
title: "무료 명함 QR 코드 생성기 (vCard QR)"
slug: "tools/business-card-qr-code-generator"
description: "명함에 넣을 vCard QR 코드를 무료로 만드세요. 스캔한 사람은 탭 한 번으로 이름, 전화번호, 이메일, 회사를 연락처에 저장해요. SVG나 PNG로 받고, 가입은 필요 없어요."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# 명함 QR 코드 생성기

정보를 입력하면 연락처로 저장되는 QR 코드를 만들어 드려요. 스캔한 사람이 한 번만 탭하면 이름, 번호, 이메일이 그 사람 휴대폰에 들어가요. 무료이고 가입도 필요 없고, 입력한 정보는 브라우저 밖으로 나가지 않아요.

</section>

<section class="page-section tool-stage">

<div id="tool-bc-qr" class="tool-card tool-split">
<div class="tool-form">
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input" data-k="first" placeholder="이름" aria-label="이름" autocomplete="given-name"/>
<input type="text" class="nfc-reader-input" data-k="last" placeholder="성" aria-label="성" autocomplete="family-name"/>
<input type="text" class="nfc-reader-input" data-k="title" placeholder="직함" aria-label="직함" autocomplete="organization-title"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="회사" aria-label="회사" autocomplete="organization"/>
<input type="tel" class="nfc-reader-input" data-k="mobile" placeholder="휴대전화" aria-label="휴대전화" autocomplete="tel"/>
<input type="tel" class="nfc-reader-input" data-k="work" placeholder="회사 전화" aria-label="회사 전화"/>
<input type="email" class="nfc-reader-input is-wide" data-k="email" placeholder="이메일" aria-label="이메일" autocomplete="email"/>
<input type="url" class="nfc-reader-input is-wide" data-k="url" placeholder="웹사이트" aria-label="웹사이트" autocomplete="url"/>
</div>
<p class="tool-fieldset-title">주소 (선택)</p>
<div class="tool-fields-grid">
<input type="text" class="nfc-reader-input is-wide" data-k="street" placeholder="도로명 주소" aria-label="도로명 주소" autocomplete="street-address"/>
<input type="text" class="nfc-reader-input" data-k="zip" placeholder="우편번호" aria-label="우편번호" autocomplete="postal-code"/>
<input type="text" class="nfc-reader-input" data-k="city" placeholder="도시" aria-label="도시" autocomplete="address-level2"/>
<input type="text" class="nfc-reader-input is-wide" data-k="country" placeholder="국가" aria-label="국가" autocomplete="country-name"/>
</div>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>이름이나 성을 하나 이상 입력하세요.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVG 다운로드</button>
<button type="button" class="landing-cta-button" data-qr-png>PNG 다운로드</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## 명함에 인쇄할 때

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/></svg></span>
<h3>인쇄에는 SVG를</h3>
<p>SVG는 벡터라서 어떤 크기로 키워도 선명해요. 인쇄소에 보내거나 Canva, Illustrator, InDesign에 바로 넣으세요. 폭 1200픽셀짜리 PNG는 슬라이드, 이메일, 웹용이에요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="m21 3-7 7"/><path d="m3 21 7-7"/></svg></span>
<h3>충분히 크게 인쇄하기</h3>
<p>폭은 최소 2cm로 하고, 항목을 많이 채웠다면 3cm로 하세요. 항목이 하나 늘 때마다 코드가 촘촘해지거든요. 주변의 흰 여백은 남겨 두세요. 스캐너가 코드를 알아보려면 그 여백이 필요해요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/></svg></span>
<h3>인쇄 전에 스캔해 보기</h3>
<p>휴대폰 카메라를 화면에 대고, 정보가 맞는 연락처를 추가하라고 뜨는지 확인하세요. 테스트는 1초면 끝나지만, 명함 한 상자를 다시 찍으려면 훨씬 많이 들어요.</p>
</article>

</div>

</section>

<section class="page-section">

## vCard QR 코드의 함정

vCard QR 코드에는 정보 자체가 들어 있어서 절대 바꿀 수 없어요. 전화번호, 직장, 이메일이 바뀌면 인쇄한 명함이 모두 옛 정보가 되고, 고치는 방법은 다시 인쇄하는 것뿐이에요. 팀이라면 그 재인쇄 비용이 얼마나 쌓이는지 <a href="/ko/tools/business-card-cost-calculator/">명함 비용 계산기</a>로 확인해 보세요.

그래서 저는 다른 방식의 명함을 만들었어요. 제 **NFC.cool Business Card** 앱에서는 QR 코드와 NFC 명함에 정보의 사본을 담는 대신 디지털 명함으로 가는 링크를 담아요. 뭔가 바뀌면 명함을 한 번만 고치세요. 그동안 나눠 준 QR 코드와 태그가 모두 새 정보를 보여 줘요. 상대는 여전히 탭 한 번으로 연락처에 저장하고, 이건 무료 요금제에도 들어 있어요.

<div class="tap-cta-buttons">
<a href="/ko/business-card/" class="landing-cta-button">Business Card 앱 살펴보기</a>
<a href="/ko/blog/nfc-business-card-vs-qr-code/" class="landing-cta-button">NFC와 QR 코드, 뭐가 나을까요?</a>
</div>

</section>

<section class="page-hero nfc-reader-cta">

## 낡지 않는 QR 코드

iPhone이나 Android에서 무료 디지털 명함을 만드세요. QR 코드로, NFC로 한 번 대서, 또는 링크로 공유하고, 언제든 원할 때 고치세요.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=web-tool-bc-qr-ko&mt=8" class="landing-store-button is-apple" aria-label="App Store에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App Store에서 NFC.cool Business Card 다운로드" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-bc-qr-ko" class="landing-store-button is-google" aria-label="Google Play에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google Play에서 NFC.cool Business Card 다운로드" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">명함 QR 코드 자주 묻는 질문</h2>

<details class="faq-item">
<summary>누군가 QR 코드를 스캔하면 어떻게 되나요?</summary>
<p>iPhone과 Android의 카메라 앱이 연락처 카드를 알아보고 추가하라고 제안해요. 한 번 탭하면 이름, 전화번호, 이메일, 회사, 웹사이트가 상대 연락처에 저장돼요. 앱도 인터넷 연결도 필요 없어요.</p>
</details>

<details class="faq-item">
<summary>QR 코드에 유효 기간이 있나요?</summary>
<p>없어요. 정보가 코드 안에 들어 있어서 계정도 서버도 없이 영원히 작동해요. 대신 내용을 고칠 수는 없어요. 정보가 바뀌면 새로 만들어야 해요.</p>
</details>

<details class="faq-item">
<summary>어떤 형식으로 받아야 하나요?</summary>
<p>인쇄물에는 SVG를 쓰세요. 벡터라서 어떤 크기에서도 선명해요. 프레젠테이션, 이메일, 웹사이트에는 PNG가 좋아요.</p>
</details>

<details class="faq-item">
<summary>QR 코드에 로고를 넣을 수 있나요?</summary>
<p>이 도구에서는 안 돼요. 작은 명함에서도 잘 스캔되도록 코드를 단순하게 두거든요. <a href="/ko/business-card/">디지털 명함</a>은 열었을 때 로고와 색상이 보이고, QR 코드에는 링크만 들어가서 코드가 작게 유지돼요.</p>
</details>

<details class="faq-item">
<summary>정말 무료인가요?</summary>
<p>네. 가입도, 워터마크도, 횟수 제한도 없어요. 코드는 브라우저에서 만들어지고, 입력한 정보는 업로드되지 않아요.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"qr.empty": "이름이나 성을 하나 이상 입력하세요.", "qr.size": "데이터 {b}바이트, {m} x {m} 크기의 QR 코드예요.", "qr.dense": "코드가 촘촘해요. 폭 3cm 이상으로 인쇄하거나 주소와 메모를 빼세요.", "qr.label": "{name} 연락처를 저장하는 QR 코드", "qr.tooLong": "QR 코드 하나에 담기에는 너무 길어요. 내용을 줄이거나, 웹 페이지에 올리고 그 링크로 코드를 만드세요."}</script>
<script type="module" src="/tools/tools.mjs"></script>
