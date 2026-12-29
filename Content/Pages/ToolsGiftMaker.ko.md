---
title: "NFC 선물 만들기: NFC 태그에 담는 3D 선물"
slug: "tools/nfc-gift-maker"
description: "메시지를 쓰고 18가지 포장 중 하나를 고르면 3D 선물로 열리는 무료 링크가 만들어져요. NFC 태그에 쓰면 태그에 휴대폰을 댄 사람이 선물을 풀어 볼 수 있어요. 가입은 필요 없어요."
image: "/assets/images/Tools/Gift/og-maker-v1.jpg"
---

<section class="page-hero tool-hero">

# NFC 선물 만들기

메시지를 쓰고 포장을 고르면 3D 선물로 열리는 링크가 만들어져요. NFC 태그에 쓰면 태그에 휴대폰을 댄 사람이 리본을 당겨 선물을 풀어요. 무료이고 개인정보도 안전해요.

</section>

<section class="page-section tool-stage">

<div id="tool-gift" class="tool-card">
<fieldset class="gift-themes">
<legend class="tool-label">포장</legend>
<div class="gift-theme-list" data-gift-themes>
<label class="gift-theme"><input type="radio" name="gift-theme" value="n" checked/><img src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>모든 날</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="b"/><img src="/assets/images/Tools/Gift/b-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>생일</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="w"/><img src="/assets/images/Tools/Gift/w-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>결혼식</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="y"/><img src="/assets/images/Tools/Gift/y-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>아기 탄생</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="g"/><img src="/assets/images/Tools/Gift/g-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>졸업</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="t"/><img src="/assets/images/Tools/Gift/t-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>감사</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="c"/><img src="/assets/images/Tools/Gift/c-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>크리스마스</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="h"/><img src="/assets/images/Tools/Gift/h-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>하누카</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="l"/><img src="/assets/images/Tools/Gift/l-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>음력 설</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="v"/><img src="/assets/images/Tools/Gift/v-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>밸런타인데이</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="r"/><img src="/assets/images/Tools/Gift/r-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>라마단</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="e"/><img src="/assets/images/Tools/Gift/e-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>이드 알피트르</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="o"/><img src="/assets/images/Tools/Gift/o-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>부활절</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="m"/><img src="/assets/images/Tools/Gift/m-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>어머니의 날</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="a"/><img src="/assets/images/Tools/Gift/a-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>이드 알아드하</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="f"/><img src="/assets/images/Tools/Gift/f-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>아버지의 날</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="p"/><img src="/assets/images/Tools/Gift/p-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>마울리드</span></label>
<label class="gift-theme"><input type="radio" name="gift-theme" value="d"/><img src="/assets/images/Tools/Gift/d-v1.webp" alt="" width="96" height="96" loading="lazy"/><span>디왈리</span></label>
</div>
</fieldset>
<div class="gift-work">
<img class="gift-picture" data-gift-picture src="/assets/images/Tools/Gift/n-v1.webp" alt="" width="640" height="640"/>
<div class="gift-form">
<div class="tool-fields-grid">
<div><label class="tool-label" for="gm-to">받는 사람(선택 사항)</label>
<input id="gm-to" type="text" class="nfc-reader-input" data-k="to" autocomplete="off"/></div>
<div><label class="tool-label" for="gm-from">보내는 사람(선택 사항)</label>
<input id="gm-from" type="text" class="nfc-reader-input" data-k="from" autocomplete="off"/></div>
</div>
<label class="tool-label tool-label-spaced" for="gm-message">메시지</label>
<textarea id="gm-message" class="nfc-reader-input nfc-reader-textarea" data-k="message" rows="3" placeholder="생일 축하해! 저녁은 내가 살게."></textarea>
<label class="tool-label tool-label-spaced" for="gm-link">링크(선택 사항)</label>
<input id="gm-link" type="url" inputmode="url" dir="ltr" class="nfc-reader-input" data-k="link" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="gm-link-help"/>
<p class="gift-help" id="gm-link-help">상품권, 노래, 동영상 또는 사진 앨범. 메시지 아래의 버튼으로 열려요.</p>
<div class="gift-result">
<p class="gift-info" data-gift-info aria-live="polite">메시지를 쓰면 링크가 만들어져요.</p>
<div data-gift-ready hidden>
<div class="tool-label">내 선물 링크</div>
<div class="input-group"><span class="input-group-text" dir="ltr" data-gift-url></span>
<button type="button" class="landing-cta-button" data-gift-copy aria-label="선물 링크 복사">복사</button></div>
</div>
<div class="tool-actions">
<a class="tool-link-button" data-gift-preview target="_blank" rel="noopener" hidden>미리보기</a>
</div>
<p class="tool-status" data-gift-status aria-live="polite"></p>
</div>
</div>
</div>
</div>

</section>

<section class="page-hero nfc-reader-cta" id="gift-write">

## 이제 태그에 써 보세요

무료 NFC.cool 앱을 다운로드하고 링크를 붙여 넣어 NFC 태그에 쓰세요. 1분도 걸리지 않아요.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-gift-ko&mt=8" class="landing-store-button is-apple" aria-label="App Store에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App Store에서 NFC.cool 다운로드" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-gift-ko" class="landing-store-button is-google" aria-label="Google Play에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google Play에서 NFC.cool 다운로드" width="173" height="52"/>
</a>
</div>

<!-- For later, once the released apps leave this page to the browser: a QR code that carries the gift on to a phone.
<div class="gift-handoff" data-gift-handoff hidden>
<div class="gift-handoff-code" data-gift-qr></div>
<p>컴퓨터를 사용 중인가요? 휴대폰으로 이 코드를 스캔하면 같은 선물을 이어서 만들 수 있어요.</p>
</div>
-->

</section>

<section class="page-section">

## 선물을 NFC 태그에 쓰는 방법

<div class="page-cards-grid gift-steps">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 7v7M9 11l3 3 3-3"/></svg></span>
<h3>NFC.cool 앱 받기</h3>
<p>태그를 쓸 휴대폰에 다운로드하세요. iPhone과 Android에서 무료예요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg></span>
<h3>웹 링크로 붙여넣기</h3>
<p>앱에서 <strong>NFC 쓰기</strong>를 탭하고 <strong>웹 링크</strong>를 선택한 다음 선물 링크를 붙여 넣으세요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 8a5.5 5.5 0 0 1 0 8M12 5a10 10 0 0 1 0 14M16 2.5a14.5 14.5 0 0 1 0 19"/></svg></span>
<h3>휴대폰을 태그에 대기</h3>
<p>쓰기를 시작하고 휴대폰을 태그에 대세요. iPhone은 위쪽 가장자리, 대부분의 Android 휴대폰은 뒷면 가운데예요. 다 쓰면 한 번 더 대고 직접 풀어 보세요.</p>
</article>

</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NFC 선물 자주 묻는 질문</h2>

<details class="faq-item">
<summary>받는 사람에게도 앱이 필요한가요?</summary>
<p>아니요. 휴대폰을 태그에 대면 선물이 브라우저에서 열려요. iPhone XS와 XR 이후 모델은 태그를 바로 읽고, NFC를 켠 Android 휴대폰도 마찬가지예요.</p>
</details>

<details class="faq-item">
<summary>어떤 NFC 태그를 사야 하나요?</summary>
<p>비어 있는 NTAG213, NTAG215, NTAG216 스티커나 카드면 돼요. 짧은 메시지는 용량이 작은 NTAG213에 들어가요. 메시지나 링크가 길면 NTAG215나 NTAG216을 고르세요. 선물이 어떤 태그에 들어가는지 이 도구가 알려 줘요.</p>
</details>

<details class="faq-item">
<summary>누가 내 선물을 읽을 수 있나요?</summary>
<p>태그에 휴대폰을 대거나 링크를 가진 사람은 누구나 읽을 수 있어요. 선물 내용은 서버가 아니라 링크 안에 모두 들어 있고, 여기에 입력한 내용은 저에게 전송되지 않아요. 비밀번호 같은 비밀은 넣지 마세요.</p>
</details>

<details class="faq-item">
<summary>선물에 유효 기간이 있나요?</summary>
<p>아니요. 선물은 태그에 저장되고 몇 번이든 열 수 있어요. 바꾸려면 새 링크를 만들어 같은 태그에 쓰세요. 태그가 잠겨 있지 않으면 돼요.</p>
</details>

<details class="faq-item">
<summary>태그 없이도 선물을 보낼 수 있나요?</summary>
<p>네. 링크를 메시지로 보내면 같은 3D 선물이 열려요.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"gift.empty": "메시지를 쓰면 링크가 만들어져요.", "gift.fits": "사용할 수 있는 태그: {tags}", "gift.tooLong": "태그에 담기에는 너무 길어요. 메시지나 링크를 줄여 주세요.", "gift.insecure": "선물은 안전한 링크만 열어요. https로 시작하는 주소를 사용하세요.", "gift.invalid": "링크가 올바르지 않은 것 같아요. 주소를 확인하세요.", "gift.copyFailed": "브라우저가 복사를 차단했어요. 링크를 선택해 직접 복사하세요.", "gift.qr": "이 선물을 휴대폰에서 여는 QR 코드"}</script>
<script type="module" src="/tools/tools.mjs"></script>
