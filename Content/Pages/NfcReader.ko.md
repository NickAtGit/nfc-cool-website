---
title: "온라인 NFC 리더"
slug: "online-nfc-reader"
description: "앱도 가입도 없이 브라우저에서 바로 NFC 태그를 읽고 쓰세요. 태그 내용을 확인하거나 링크와 텍스트를 쓸 수 있어요. Android Chrome에서 무료로 작동하고, iPhone은 무료 NFC.cool 앱을 쓰면 돼요."
image: "/assets/images/og-landing-v2.webp"
---

<div style="display:none" aria-hidden="true"><svg><symbol id="nfc-icon-wave" viewBox="0 0 24 24"><path fill="currentColor" d="M8.77 12C8.77 10.18 8.14 8.48 7.02 7.15C6.29 6.29 5.22 7.27 5.77 7.97C6.84 9.32 7.25 10.44 7.25 12C7.25 13.55 6.84 14.67 5.77 16.02C5.23 16.72 6.3 17.69 7.02 16.83C8.14 15.51 8.77 13.82 8.77 12ZM13.56 12C13.56 9.22 12.69 6.61 11.12 4.5C10.41 3.56 9.18 4.47 9.84 5.33C11.28 7.22 12.05 9.53 12.05 12C12.05 14.46 11.28 16.77 9.84 18.66C9.18 19.53 10.41 20.44 11.12 19.48C12.69 17.37 13.56 14.77 13.56 12ZM18.38 12C18.38 8.26 17.21 4.78 15.14 1.89C14.5 1 13.2 1.78 13.89 2.71C15.83 5.37 16.86 8.58 16.86 12C16.86 15.42 15.82 18.62 13.89 21.28C13.22 22.2 14.47 23.02 15.14 22.1C17.21 19.21 18.38 15.73 18.38 12Z"/></symbol><symbol id="nfc-icon-android" viewBox="0 0 24 24" fill="none"><path d="M8.4 3 9.9 5.3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M15.6 3 14.1 5.3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M5.5 10.4a6.5 6.5 0 0 1 13 0Z" fill="currentColor"/><circle cx="9.6" cy="7.9" r="1" fill="#fff"/><circle cx="14.4" cy="7.9" r="1" fill="#fff"/><rect x="5.6" y="11.3" width="12.8" height="7.3" rx="1.5" fill="currentColor"/><rect x="2.4" y="11.6" width="2.4" height="6" rx="1.2" fill="currentColor"/><rect x="19.2" y="11.6" width="2.4" height="6" rx="1.2" fill="currentColor"/><rect x="7.9" y="18" width="2.4" height="3.9" rx="1.2" fill="currentColor"/><rect x="13.7" y="18" width="2.4" height="3.9" rx="1.2" fill="currentColor"/></symbol><symbol id="nfc-icon-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17.5 19 7"/></symbol><symbol id="nfc-icon-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></symbol></svg></div>

<section class="page-hero nfc-reader-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# 온라인 NFC 리더

앱 설치나 가입 없이 브라우저에서 바로 NFC 태그를 읽을 수 있도록 제가 만든 페이지예요. *NFC 읽기*를 탭하고 휴대폰을 태그에 갖다 대면 내용이 바로 떠요. *쓰기* 탭으로 바꾸면 태그에 링크나 텍스트를 쓸 수도 있어요. 모든 처리는 휴대폰 안에서 이뤄지고, 읽은 내용은 휴대폰 밖으로 나가지 않아요.

<div class="nfc-hero-reqs"><span class="platform-pill is-android"><svg class="platform-pill-icon" viewBox="2 2 20 20" fill="none" aria-hidden="true"><path d="M8.4 3 9.9 5.3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M15.6 3 14.1 5.3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M5.5 10.4a6.5 6.5 0 0 1 13 0Z" fill="currentColor"/><circle cx="9.6" cy="7.9" r="1" fill="#fff"/><circle cx="14.4" cy="7.9" r="1" fill="#fff"/><rect x="5.6" y="11.3" width="12.8" height="7.3" rx="1.5" fill="currentColor"/><rect x="2.4" y="11.6" width="2.4" height="6" rx="1.2" fill="currentColor"/><rect x="19.2" y="11.6" width="2.4" height="6" rx="1.2" fill="currentColor"/><rect x="7.9" y="18" width="2.4" height="3.9" rx="1.2" fill="currentColor"/><rect x="13.7" y="18" width="2.4" height="3.9" rx="1.2" fill="currentColor"/></svg><span class="platform-pill-label">Android의 Chrome</span></span></div>

</div>

<div class="page-hero-visual">

<div id="nfc-reader-app" class="nfc-reader" data-state="desktop" data-mode="read" data-write-type="url">
<div class="nfc-phone">
<div class="nfc-phone-screen">
<div class="nfc-reader-tabs" role="tablist" aria-label="리더 모드">
<button type="button" class="nfc-reader-tab" data-nfc-tab="read" role="tab" aria-selected="true">읽기</button>
<button type="button" class="nfc-reader-tab" data-nfc-tab="write" role="tab" aria-selected="false">쓰기</button>
</div>
<div class="nfc-reader-body">
<div class="nfc-reader-panel" data-panel="read-ready">
<span class="nfc-reader-badge"><svg class="nfc-reader-os-icon" aria-hidden="true"><use href="#nfc-icon-android"/></svg>Android · Chrome</span>
<p class="nfc-reader-title">NFC 태그 읽기</p>
<p class="nfc-reader-lead">버튼을 탭한 다음 태그를 휴대폰 윗부분에 갖다 대세요. 태그에 뭐가 들어 있는지 보여 드릴게요.</p>
<button type="button" class="landing-cta-button landing-cta-button--block" data-nfc-scan><svg class="nfc-reader-wave-icon" aria-hidden="true"><use href="#nfc-icon-wave"/></svg><span>NFC 읽기</span></button>
<p class="nfc-reader-fineprint">더 많은 NFC 기능을 앱에서 제대로 쓰고 싶나요? <a href="/ko/features/nfc-reader-writer/">NFC.cool 앱을 받으세요!</a></p>
</div>
<div class="nfc-reader-panel" data-panel="scanning">
<div class="nfc-reader-radar" aria-hidden="true"><span class="nfc-reader-radar-core"><svg class="nfc-reader-wave-icon" aria-hidden="true"><use href="#nfc-icon-wave"/></svg></span></div>
<p class="nfc-reader-title">NFC 읽기</p>
<p class="nfc-reader-lead">NFC 태그를 휴대폰 뒷면 윗부분에 갖다 대세요.</p>
<button type="button" class="landing-cta-button landing-cta-button--block" data-nfc-cancel><span>취소</span></button>
</div>
<div class="nfc-reader-panel" data-panel="result">
<span class="nfc-reader-badge is-success"><svg class="nfc-reader-check" aria-hidden="true"><use href="#nfc-icon-check"/></svg>태그를 읽었어요</span>
<ul class="nfc-reader-records" data-nfc-records></ul>
<div class="nfc-reader-field"><span class="nfc-reader-field-label">일련번호</span><span class="nfc-reader-value" data-nfc-serial></span></div>
<details class="nfc-reader-details"><summary>기술 정보</summary><div class="nfc-reader-tech" data-nfc-tech></div></details>
<button type="button" class="landing-cta-button landing-cta-button--block" data-nfc-again><svg class="nfc-reader-wave-icon" aria-hidden="true"><use href="#nfc-icon-wave"/></svg><span>NFC 읽기</span></button>
</div>
<div class="nfc-reader-panel" data-panel="write-ready">
<span class="nfc-reader-badge"><svg class="nfc-reader-os-icon" aria-hidden="true"><use href="#nfc-icon-android"/></svg>Android · Chrome</span>
<p class="nfc-reader-title">NFC 태그 쓰기</p>
<select class="nfc-reader-select" data-nfc-type-select aria-label="태그에 쓸 내용">
<optgroup label="기본">
<option value="link">링크</option>
<option value="text">텍스트</option>
</optgroup>
<optgroup label="연락처">
<option value="phone">전화번호</option>
<option value="email">이메일</option>
<option value="sms">문자 메시지</option>
<option value="contact">연락처 카드</option>
</optgroup>
<optgroup label="네트워크">
<option value="wifi">Wi-Fi 네트워크</option>
<option value="location">위치</option>
</optgroup>
</select>
<div class="nfc-reader-form" data-nfc-form>
<div class="nfc-reader-fields" data-nfc-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" placeholder="https://example.com" aria-label="쓸 링크"/>
</div>
<div class="nfc-reader-fields" data-nfc-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="3" placeholder="여기에 텍스트를 입력하세요" aria-label="쓸 텍스트"></textarea>
</div>
<div class="nfc-reader-fields" data-nfc-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="전화번호" aria-label="전화번호"/>
</div>
<div class="nfc-reader-fields" data-nfc-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="이메일 주소" aria-label="이메일 주소"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="제목 (선택)" aria-label="이메일 제목, 선택 사항"/>
</div>
<div class="nfc-reader-fields" data-nfc-fields="sms" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="전화번호" aria-label="문자 받을 전화번호"/>
<input type="text" class="nfc-reader-input" data-k="body" placeholder="메시지 (선택)" aria-label="문자 메시지, 선택 사항"/>
</div>
<div class="nfc-reader-fields" data-nfc-fields="location" hidden>
<input type="text" class="nfc-reader-input" data-k="lat" inputmode="decimal" placeholder="위도" aria-label="위도"/>
<input type="text" class="nfc-reader-input" data-k="lng" inputmode="decimal" placeholder="경도" aria-label="경도"/>
</div>
<div class="nfc-reader-fields" data-nfc-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="이름" aria-label="연락처 이름"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="전화번호 (선택)" aria-label="연락처 전화번호, 선택 사항"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="이메일 (선택)" aria-label="연락처 이메일, 선택 사항"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="회사 (선택)" aria-label="연락처 회사, 선택 사항"/>
</div>
<div class="nfc-reader-fields" data-nfc-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="네트워크 이름 (SSID)" aria-label="Wi-Fi 네트워크 이름"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="비밀번호" aria-label="Wi-Fi 비밀번호"/>
<select class="nfc-reader-select" data-k="security" aria-label="Wi-Fi 보안 방식">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">개방형 (비밀번호 없음)</option>
</select>
</div>
</div>
<p class="nfc-reader-input-error" data-nfc-input-error></p>
<button type="button" class="landing-cta-button landing-cta-button--block" data-nfc-write><svg class="nfc-reader-wave-icon" aria-hidden="true"><use href="#nfc-icon-wave"/></svg><span>태그에 쓰기</span></button>
<p class="nfc-reader-fineprint">더 많은 NFC 기능을 앱에서 제대로 쓰고 싶나요? <a href="/ko/features/nfc-reader-writer/">NFC.cool 앱을 받으세요!</a></p>
</div>
<div class="nfc-reader-panel" data-panel="writing">
<div class="nfc-reader-radar" aria-hidden="true"><span class="nfc-reader-radar-core"><svg class="nfc-reader-wave-icon" aria-hidden="true"><use href="#nfc-icon-wave"/></svg></span></div>
<p class="nfc-reader-title">NFC 쓰기</p>
<p class="nfc-reader-lead">NFC 태그를 휴대폰 뒷면 윗부분에 갖다 대세요.</p>
<button type="button" class="landing-cta-button landing-cta-button--block" data-nfc-cancel><span>취소</span></button>
</div>
<div class="nfc-reader-panel" data-panel="written">
<span class="nfc-reader-badge is-success"><svg class="nfc-reader-check" aria-hidden="true"><use href="#nfc-icon-check"/></svg>태그에 썼어요</span>
<div class="nfc-reader-field"><span class="nfc-reader-field-label">태그에 쓴 내용</span><span class="nfc-reader-value" data-nfc-written></span></div>
<button type="button" class="landing-cta-button landing-cta-button--block" data-nfc-write-again><svg class="nfc-reader-wave-icon" aria-hidden="true"><use href="#nfc-icon-wave"/></svg><span>다른 태그에 쓰기</span></button>
</div>
<div class="nfc-reader-panel" data-panel="error">
<span class="nfc-reader-badge is-error">문제가 생겼어요</span>
<p class="nfc-reader-lead" data-nfc-error-msg>문제가 생겼어요.</p>
<button type="button" class="landing-cta-button landing-cta-button--block" data-nfc-retry><svg class="nfc-reader-wave-icon" aria-hidden="true"><use href="#nfc-icon-wave"/></svg><span>다시 시도</span></button>
</div>
<div class="nfc-reader-panel" data-panel="ios">
<span class="nfc-reader-badge is-muted">iPhone</span>
<p class="nfc-reader-title">iPhone에서는 브라우저로 NFC를 쓸 수 없어요</p>
<p class="nfc-reader-lead">Apple은 어떤 브라우저도 NFC 칩에 접근하지 못하게 막아 두었어요. 그래서 iPhone에서 태그를 읽고 쓸 수 있도록 무료 NFC.cool 앱을 만들었어요.</p>
<div class="landing-store-buttons"><a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-nfc-reader-ios-ko&mt=8" class="landing-store-button is-apple" aria-label="App Store에서 다운로드" target="_blank" rel="noopener nofollow sponsored"><img src="/assets/theme/images/AppStore.svg" alt="App Store에서 NFC.cool 다운로드" width="156" height="52"/></a></div>
</div>
<div class="nfc-reader-panel" data-panel="android-other">
<span class="nfc-reader-badge is-muted">Chrome에서 열기</span>
<p class="nfc-reader-title">여기서 읽으려면 Chrome으로 여세요</p>
<p class="nfc-reader-lead">Android라서 브라우저에서 읽고 쓰기가 되지만, Chrome이 필요해요. 이 페이지를 Chrome에서 열면 리더가 켜져요.</p>
<div class="landing-store-buttons"><a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-nfc-reader-android-ko" class="landing-store-button is-google" aria-label="Google Play에서 다운로드" target="_blank" rel="noopener nofollow sponsored"><img src="/assets/theme/images/GooglePlay.svg" alt="Google Play에서 NFC.cool 다운로드" width="173" height="52"/></a></div>
</div>
<div class="nfc-reader-panel" data-panel="desktop">
<span class="nfc-reader-badge is-muted">Android + Chrome 전용</span>
<img class="nfc-reader-qr" src="/assets/images/nfc-reader-qr.svg" alt="휴대폰에서 이 페이지를 여는 QR 코드" width="188" height="188"/>
<p class="nfc-reader-lead">Android 휴대폰으로 이 코드를 스캔하면 그 휴대폰에서 리더가 열려요. 브라우저 NFC는 Android의 Chrome에서만 돼요.</p>
<p class="nfc-reader-fineprint">iPhone을 쓰나요? <a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-nfc-reader-ko&mt=8" target="_blank" rel="noopener nofollow sponsored">NFC.cool 앱을 받으세요</a>.</p>
</div>
</div>
</div>
</div>
</div>

</div>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## NFC.cool 무료&nbsp;다운로드

앱을 받으면 iPhone과 Android에서 어떤 NFC 태그든 읽고 쓸 수 있어요.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-nfc-reader-hero-ios-ko&mt=8" class="landing-store-button is-apple" aria-label="App Store에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App Store에서 NFC.cool 다운로드" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-nfc-reader-hero-android-ko" class="landing-store-button is-google" aria-label="Google Play에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google Play에서 NFC.cool 다운로드" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section">

## 사용 방법

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg></span>
<h3>Android 휴대폰에서 열기</h3>
<p>Android 휴대폰의 Chrome에서 이 페이지를 여세요. Chrome에는 웹사이트가 휴대폰의 NFC 칩과 통신하게 해 주는 Web NFC라는 기능이 있어요. 이 페이지는 전부 그 기능으로 돌아가요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 3-4 4 4 4"/><path d="M4 7h16"/><path d="m16 21 4-4-4-4"/><path d="M20 17H4"/></svg></span>
<h3>읽기 또는 쓰기 고르기</h3>
<p>읽기는 태그에 저장된 내용을 모두 보여 주고, 쓰기는 링크나 짧은 텍스트를 태그에 넣어요. 처음 한 번은 Chrome이 NFC 권한을 묻고, 그다음부터는 답을 기억해요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8.32a7.43 7.43 0 0 1 0 7.36"/><path d="M9.46 6.21a11.76 11.76 0 0 1 0 11.58"/><path d="M12.91 4.1a15.91 15.91 0 0 1 .01 15.8"/><path d="M16.37 2a20.16 20.16 0 0 1 0 20"/></svg></span>
<h3>휴대폰에 태그 갖다 대기</h3>
<p>태그를 휴대폰 윗부분에 대세요. 해석도 쓰기도 그 자리에서 기기 안에서 끝나요. 저는 내용을 볼 수 없고, 아무것도 업로드하거나 저장하지 않아요.</p>
</article>

</div>

</section>

<section class="page-section">

## NFC 태그에서 읽을 수 있는 것

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 14.5 14.5 9.5"/><path d="M11 6.5 12.4 5a3.8 3.8 0 0 1 5.4 5.4l-1.5 1.5"/><path d="M13 17.5 11.6 19a3.8 3.8 0 0 1-5.4-5.4l1.5-1.5"/></svg></span>
<h3>링크와 URL</h3>
<p>태그에 가장 흔히 들어 있는 내용이에요. 웹 페이지, 프로필, 메뉴를 여는 주소죠. 전체 링크를 보여 드리니 탭하기 전에 어디로 연결되는지 정확히 확인하세요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 7h14"/><path d="M5 12h14"/><path d="M5 17h9"/></svg></span>
<h3>일반 텍스트</h3>
<p>메모, 안내문, ID처럼 텍스트 레코드로 저장된 짧은 메시지예요. 텍스트와 언어 정보를 칩에서 바로 해석해요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4 4 8l8 4 8-4-8-4Z"/><path d="m4 12 8 4 8-4"/><path d="m4 16 8 4 8-4"/></svg></span>
<h3>그 밖의 레코드</h3>
<p>Wi-Fi 접속 정보, 연락처 카드, 앱 전용 데이터는 종류별 레코드로 보여요. 태그 고유의 일련번호도 함께 나오는데, 몇 번을 읽어도 똑같아요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg aria-hidden="true"><use href="#nfc-icon-lock"/></svg></span>
<h3>빈 태그와 잠긴 태그</h3>
<p>빈 태그는 레코드 없이 깔끔하게 읽혀요. 새 태그에 쓰기 전에 확인할 때 편하죠. 잠긴 태그도 종류와 일련번호는 알려 줘요.</p>
</article>

</div>

</section>

<section class="page-section">

## 읽기와 쓰기 말고도 하고 싶은 게 있나요?

이 페이지의 리더는 태그를 읽고, 자주 쓰는 데이터를 태그에 쓰는 일상적인 작업을 맡아요. 대부분은 이걸로 충분하고, 브라우저의 Web NFC API도 딱 거기까지예요. 일반 NDEF 레코드만, 그것도 Android Chrome에서만 돼요. **NFC.cool 앱**은 이 페이지가 하는 일을 모두 하고, 브라우저가 못 하는 일까지 해요.

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg aria-hidden="true"><use href="#nfc-icon-lock"/></svg></span>
<h3>태그 잠금, 포맷, 보호</h3>
<p>태그를 잠가서 내용이 절대 바뀌지 않게 하거나, 빈 태그로 초기화하거나, 비밀번호를 걸어 내 기기만 다시 쓸 수 있게 하세요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 4.4 3 7.6 7 9 4-1.4 7-4.6 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>NFC 금고로 비밀 정보 암호화</h3>
<p>NFC 금고는 비밀 정보를 AES-256으로 암호화해 칩 자체에 저장해요. 그래서 앱이 아니면 태그를 읽어도 뒤섞인 데이터만 보여요. <a href="/ko/blog/nfc-safe-encrypted-secrets/">NFC 금고 작동 방식 보기</a></p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 3 4 14h6l-1 7 9-11h-6l1-7Z"/></svg></span>
<h3>갖다 대면 실행되는 자동화</h3>
<p>태그 하나로 웹훅을 보내고, iOS 단축어를 실행하고, 내용을 소리 내어 읽고, 몇 번 읽혔는지 셀 수 있어요. <a href="/ko/blog/count-nfc-tag-scans/">NFC 태그 횟수 세는 법</a></p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 7V4M14 7V4M10 20v-3M14 20v-3M7 10H4M7 14H4M20 10h-3M20 14h-3"/></svg></span>
<h3>태그 복사, 초기화, 분석</h3>
<p>태그를 복사하고, 칩 메모리 원본을 덤프해 칩 종류를 확인하고, <a href="/ko/blog/openprinttag-read-write-nfc-spools-phone/">3D 프린터 필라멘트 스풀</a>이나 <a href="/ko/blog/reset-sonicare-brush-head-nfc/">전동 칫솔 헤드</a>처럼 NFC로 제어되는 하드웨어를 다시 설정하세요.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## iPhone에서 NFC를 쓰려면 앱이 필요해요

Apple이 모든 iOS 브라우저에서 NFC를 막아 두어서, iPhone이나 iPad에서는 어떤 웹사이트도 태그를 읽거나 쓸 수 없어요. NFC.cool 앱은 Android와 똑같이 iPhone에서도 기본 기능으로 해내요.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-nfc-reader-ios-ko&mt=8" class="landing-store-button is-apple" aria-label="App Store에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App Store에서 NFC.cool 다운로드" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-nfc-reader-android-ko" class="landing-store-button is-google" aria-label="Google Play에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google Play에서 NFC.cool 다운로드" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section">

## 더 많은 무료 NFC 도구

<div class="page-cards-grid apps-index-grid">

<a class="page-card app-card tool-index-card" href="/ko/tools/nfc-tag-size-calculator/">
<h3>NFC 태그 용량 계산기</h3>
<p>태그를 사기 전에 링크, 연락처, Wi-Fi 네트워크가 NTAG213, NTAG215, NTAG216에 들어가는지 확인하세요.</p>
<span class="tool-index-go">알맞은 태그 찾기</span>
</a>

<a class="page-card app-card tool-index-card" href="/ko/tools/does-my-phone-have-nfc/">
<h3>내 휴대폰에 NFC가 있을까요?</h3>
<p>내 휴대폰에서 리더가 작동할지 모르겠다면 확인해 보세요. NFC가 있는지, 켜져 있는지 알려 줘요.</p>
<span class="tool-index-go">내 휴대폰 확인하기</span>
</a>

<a class="page-card app-card tool-index-card" href="/ko/tools/ndef-decoder/">
<h3>NDEF 디코더</h3>
<p>태그나 메모리 덤프에서 얻은 바이트를 붙여 넣으면 모든 레코드를 풀어서 보여 줘요.</p>
<span class="tool-index-go">바이트 해석하기</span>
</a>

</div>

[무료 도구 모두 보기](/ko/tools/)

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">온라인 NFC 리더 자주 묻는 질문</h2>

<details class="faq-item">
<summary>앱 없이 NFC 태그를 읽고 쓸 수 있나요?</summary>
<p>네, Android 휴대폰의 Chrome이라면 돼요. 이 페이지는 브라우저에 들어 있는 Web NFC를 쓰니 설치할 게 없어요. NFC 읽기 버튼을 탭해 태그를 읽거나, 쓰기 탭에서 링크, 텍스트, 연락처, Wi-Fi 네트워크 등을 태그에 쓰세요.</p>
</details>

<details class="faq-item">
<summary>Wi-Fi 네트워크나 연락처 카드도 태그에 쓸 수 있나요?</summary>
<p>네. 쓰기 메뉴에서 Wi-Fi 네트워크나 연락처 카드를 고르고 항목을 채우세요. Wi-Fi 태그에 Android 휴대폰을 대면 네트워크에 연결할지 물어보고, 연락처 태그에는 표준 vCard가 저장되어 Android 휴대폰이 저장하라고 제안해요. 쓰고 난 뒤에도 내용을 고칠 수 있는 명함을 원하나요? <a href="/ko/business-card/">NFC.cool Business Card</a>는 태그에 링크를 넣어서 나중에도 정보를 수정할 수 있어요.</p>
</details>

<details class="faq-item">
<summary>iPhone에서도 되나요?</summary>
<p>아니요. Apple이 모든 iOS 브라우저에서 NFC를 막아 두어서, iPhone이나 iPad에서는 어떤 웹사이트도 태그를 읽거나 쓰지 못해요. iPhone에서는 무료 NFC.cool 앱을 쓰세요.</p>
</details>

<details class="faq-item">
<summary>어떤 브라우저를 지원하나요?</summary>
<p>Web NFC는 Android의 Chrome과 그 밖의 Chromium 기반 브라우저에서만 작동해요. 데스크톱과 iOS 브라우저는 지원하지 않아요. 지원하지 않는 브라우저라면 페이지가 대신 할 수 있는 방법을 알려 줘요.</p>
</details>

<details class="faq-item">
<summary>온라인 NFC 리더는 무료인가요?</summary>
<p>완전히 무료예요. 가입도 필요 없고 횟수 제한도 없어요. 태그는 내 기기에서 읽고 쓰고, 아무것도 업로드하지 않아요.</p>
</details>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## 어디서든 NFC 태그 읽고 쓰기

이 페이지는 브라우저에서 기본 기능만 다뤄요. 무료 NFC.cool 앱은 더 나아가서 어떤 태그든 읽고, 링크, Wi-Fi, 연락처, 단축어 등 25가지가 넘는 데이터를 iPhone과 Android 모두에서 써요. 제가 직접 만들고 관리하는 앱이에요.

<div class="tap-cta-buttons">
<a href="/ko/features/nfc-reader-writer/" class="landing-cta-button">NFC 읽기 및 쓰기 살펴보기</a>
<a href="/ko/blog/nfc-tags-beginners-guide/" class="landing-cta-button">NFC 태그가 처음이라면 여기서 시작하세요</a>
</div>

</section>
