---
title: "무료 Wi-Fi QR 코드 생성기: 비밀번호 없이 Wi-Fi 공유하기"
slug: "tools/wifi-qr-code-generator"
description: "iPhone과 Android에서 한 번 스캔하면 Wi-Fi에 연결되는 QR 코드를 무료로 만드세요. 비밀번호를 입력할 필요가 없어요. SVG나 PNG로 받아 집, 카페, 사무실에 인쇄해 두세요."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# Wi-Fi QR 코드 생성기

네트워크 이름과 비밀번호를 입력하면 QR 코드를 만들어 드려요. 손님은 카메라로 스캔만 하면 연결돼요. 비밀번호를 입력할 필요도, 한 글자씩 불러 줄 필요도 없어요. 무료이고, 비밀번호는 브라우저 밖으로 나가지 않아요.

</section>

<section class="page-section tool-stage">

<div id="tool-wifi-qr" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="wq-ssid">네트워크 이름 (SSID)</label>
<input id="wq-ssid" type="text" class="nfc-reader-input" data-k="ssid" placeholder="MyHomeWiFi" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-password">비밀번호</label>
<input id="wq-password" type="text" class="nfc-reader-input" data-k="password" placeholder="비밀번호" autocomplete="off" autocapitalize="off" spellcheck="false"/>
<label class="tool-label tool-label-spaced" for="wq-security">보안 방식</label>
<select id="wq-security" class="nfc-reader-select" data-k="security">
<option value="wpa">WPA, WPA2, WPA3 (대부분의 네트워크)</option>
<option value="wep">WEP (오래된 공유기)</option>
<option value="open">없음 (개방형 네트워크)</option>
</select>
<label class="tool-check"><input type="checkbox" data-k="hidden"/> 숨겨진 네트워크예요</label>
</div>
<div class="tool-qr-panel" aria-live="polite">
<div class="tool-qr-out" data-qr-out></div>
<p class="tool-qr-info" data-qr-info>Wi-Fi 네트워크 이름을 입력하세요.</p>
<div class="tool-actions" data-qr-actions hidden>
<button type="button" class="landing-cta-button" data-qr-svg>SVG 다운로드</button>
<button type="button" class="landing-cta-button" data-qr-png>PNG 다운로드</button>
</div>
</div>
</div>

</section>

<section class="page-section">

## 손님이 연결하는 방법

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/></svg></span>
<h3>카메라 비추기</h3>
<p>iPhone이든 Android든 기본 카메라 앱이 Wi-Fi 코드를 알아봐요. 다른 앱은 필요 없어요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8.5a15 15 0 0 1 20 0"/><path d="M5.5 12a10 10 0 0 1 13 0"/><path d="M9 15.5a5 5 0 0 1 6 0"/><path d="M12 19h.01"/></svg></span>
<h3>연결 탭하기</h3>
<p>휴대폰에 네트워크 이름과 <strong>연결</strong> 버튼이 떠요. 한 번 탭하면 비밀번호를 보거나 입력하지 않고도 인터넷에 연결돼요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg></span>
<h3>사람들이 물어보는 곳에 인쇄하기</h3>
<p>공유기 옆, 냉장고, 카페 테이블, 회의실에 붙여 두세요. 인쇄에는 SVG를 쓰세요. 어떤 크기에서도 선명해요.</p>
</article>

</div>

</section>

<section class="page-section">

## 더 빠른 방법: Wi-Fi NFC 태그

QR 코드는 카메라가 필요하지만, NFC 태그는 갖다 대기만 하면 돼요. Android 휴대폰은 태그에 닿자마자 네트워크에 연결할지 물어봐요. QR 코드 옆에 스티커를 붙여 두면 손님마다 자기 휴대폰에 맞는 방법을 고를 수 있어요. 보통 가정용 네트워크는 100바이트 정도라서 작은 NTAG213으로 충분해요. 내 네트워크는 얼마인지 [태그 용량 계산기](/ko/tools/nfc-tag-size-calculator/)로 확인하세요.

무료 NFC.cool 앱은 iPhone과 Android에서 [NFC 태그에 Wi-Fi 네트워크를 써요](/ko/features/nfc-reader-writer/). 앱의 [QR 코드 스튜디오](/ko/features/qr-scanner/)에서는 이 코드를 내 색상으로 바꾸고 가운데에 로고도 넣을 수 있어요. Android라면 제 [온라인 NFC 리더](/ko/online-nfc-reader/)로 Chrome에서 바로 Wi-Fi 태그를 쓸 수도 있어요.

</section>

<section class="page-hero nfc-reader-cta">

## 갖다 대거나 스캔해서 Wi-Fi 연결

무료 NFC.cool 앱에서 NFC 태그에 Wi-Fi를 쓰거나, 로고와 색상을 넣은 QR 코드를 디자인하세요.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-wifi-qr-ko&mt=8" class="landing-store-button is-apple" aria-label="App Store에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App Store에서 NFC.cool 다운로드" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-wifi-qr-ko" class="landing-store-button is-google" aria-label="Google Play에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google Play에서 NFC.cool 다운로드" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">Wi-Fi QR 코드 자주 묻는 질문</h2>

<details class="faq-item">
<summary>Wi-Fi QR 코드가 iPhone에서도 되나요?</summary>
<p>네. iPhone 카메라는 iOS 11부터 Wi-Fi QR 코드를 읽고, Android 휴대폰은 카메라나 Google 렌즈로 읽어요. 손님은 카메라를 대고 <strong>연결</strong>을 탭하면 돼요.</p>
</details>

<details class="faq-item">
<summary>QR 코드에 Wi-Fi 비밀번호를 넣어도 안전한가요?</summary>
<p>코드에는 비밀번호가 일반 텍스트로 들어 있어서, 스캔한 사람은 누구나 연결할 수 있어요. 메모지에 적힌 비밀번호를 읽은 사람이 누구나 연결할 수 있는 것과 같아요. 메모지를 붙여 둘 만한 곳에 두고, 공유기에 게스트 네트워크가 있다면 방문객에게는 그걸 쓰세요.</p>
</details>

<details class="faq-item">
<summary>Wi-Fi 비밀번호를 바꾸면 어떻게 되나요?</summary>
<p>예전 코드는 더 이상 작동하지 않아요. 코드 안에 비밀번호가 들어 있거든요. 여기서 새 코드를 만들어 다시 인쇄하세요. <a href="/ko/blog/nfc-tags-beginners-guide/">NFC 태그</a>라면 다시 인쇄할 필요 없이 새로 쓰기만 하면 돼요.</p>
</details>

<details class="faq-item">
<summary>비밀번호가 어딘가로 전송되나요?</summary>
<p>아니요. 코드는 브라우저에서 만들어지고, 입력한 내용은 업로드되거나 저장되지 않아요.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"wifi.empty": "Wi-Fi 네트워크 이름을 입력하세요.", "wifi.label": "Wi-Fi 네트워크 {ssid}에 연결하는 QR 코드", "qr.size": "데이터 {b}바이트, {m} x {m} 크기의 QR 코드예요.", "qr.dense": "코드가 촘촘해요. 폭 3cm 이상으로 인쇄하거나 주소와 메모를 빼세요.", "qr.tooLong": "QR 코드 하나에 담기에는 너무 길어요. 내용을 줄이거나, 웹 페이지에 올리고 그 링크로 코드를 만드세요."}</script>
<script type="module" src="/tools/tools.mjs"></script>
