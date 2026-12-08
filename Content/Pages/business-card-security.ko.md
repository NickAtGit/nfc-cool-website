---
title: "NFC.cool Business Card 보안: 데이터를 지키는 방법"
slug: "business-card/security"
description: "NFC.cool Business Card가 명함, 연락처, 팀 리드를 지키는 방법을 소개해요. 암호화, 접근 권한, 보관하는 데이터와 기간, 문제를 알리는 방법까지 담았어요."
image: "/assets/images/BusinessCard/og-business-card.webp"
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# NFC.cool Business Card 보안

명함과 수집한 연락처, 팀의 리드는 모두 사용자의 것이에요. 저희는 전송 중에도, 저장된 곳에서도, 팀 안에서도 이를 보호하고, 필요한 것만 필요한 기간 동안 보관하며, 무엇도 팔지 않아요. 이 페이지에서 그 방법을 설명하고, 항목마다 저희가 이를 약속한 곳으로 연결해 드려요.

<p class="landing-hero-trust">최종 검토일: 2026년 12월 8일</p>

</div>

<div class="page-hero-visual is-scene is-boxed">
<img src="/scenes/bc/p/privacy.webp" data-scene="bc/privacy" data-poster-frame="211" alt="휴대폰의 프로필 설정 화면 옆에서 자물쇠가 열렸다가 다시 잠기는 모습" width="1000" height="800" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## 전송 중

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span><h3>모든 연결에 HTTPS</h3><p>앱, 명함 페이지, 웹 대시보드는 HTTPS로만 저희 서버와 통신하고, 브라우저에도 HTTPS 외에는 쓰지 않도록 알려요. <a href="/privacy/business-card/#security">개인정보 처리방침</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg></span><h3>암호화된 데이터베이스 연결</h3><p>저희 서버가 데이터베이스에 접속할 때도 암호화된 연결만 써요.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg></span><h3>서명된 웹훅</h3><p>팀에 보내는 웹훅마다 서명과 타임스탬프가 붙어 있어서, 받는 시스템은 저희가 보낸 것인지, 다시 보내진 것은 아닌지 확인할 수 있어요. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">데이터 처리 계약, 부속서 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></span><h3>회사 도메인 인증서</h3><p>팀이 회사 도메인으로 명함을 운영하면 저희가 그 도메인의 인증서를 발급하고 갱신해요. 그래서 그 링크도 암호화돼요.</p></article>
</div>

</section>

<section class="page-section">

## 저장된 곳에서

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><path d="M6 6h.01M6 18h.01"/></svg></span><h3>저장 데이터 암호화</h3><p>저희 데이터베이스는 DigitalOcean의 관리형 데이터베이스 서비스에서 운영되고, 이 서비스가 저장된 데이터를 암호화해요.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6"/><path d="m15.5 7.5 3 3L22 7l-3-3"/></svg></span><h3>비밀번호와 PIN</h3><p>비밀번호는 솔트를 더한 해시로 저장하고, 원래 문자 그대로는 저장하지 않아요. 비공개 명함의 PIN은 암호화해서 저장해요. <a href="/privacy/business-card/#security">개인정보 처리방침</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18"/></svg></span><h3>토큰</h3><p>팀 API와 AI 어시스턴트용 액세스 토큰은 해시만 보관해요. HubSpot과 Salesforce의 토큰은 암호화해서 저장해요.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.53 13.53 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><path d="m2 2 20 20"/></svg></span><h3>비공개 파일은 비공개로</h3><p>연락처와 함께 남긴 셀카와 데이터 내보내기 파일은 비공개로 저장돼요. 서명된 링크로만 열리고, 그 링크는 셀카는 1시간, 내보내기 파일은 60초가 지나면 만료돼요.</p></article>
</div>

</section>

<section class="page-section">

## 접근할 수 있는 사람

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg></span><h3>팀 안의 역할</h3><p>소유자, 관리자, 매니저, 결제 담당, 멤버가 있어요. 멤버는 자기 명함과 연락처만 봐요. 결제 담당은 연락처를 전혀 보지 못해요. <a href="/terms/business-card/dpa/#annex-2-technical-and-organisational-measures">데이터 처리 계약, 부속서 2</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/></svg></span><h3>모든 기기에서 로그아웃</h3><p>앱은 15분 동안 유효한 액세스 토큰으로 로그인해요. “모든 기기에서 로그아웃”, 비밀번호 변경, 비밀번호 재설정 중 하나를 하면 다른 세션이 모두 바로 끝나요.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><path d="M8 16h.01M16 16h.01"/></svg></span><h3>AI 어시스턴트용 토큰</h3><p>토큰은 팀 하나에만 접근하고, 변경을 허용하지 않는 한 읽기만 해요. 따로 정하지 않으면 90일 뒤 만료되고, 토큰을 가진 사람이 팀을 떠나면 끝나요. 관리자는 토큰이 한 모든 호출을 확인해요.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4"/><path d="m12 14 3-3"/><circle cx="12" cy="14" r="8"/></svg></span><h3>추측을 막는 횟수 제한</h3><p>로그인, PIN 입력, 연락처 양식에는 횟수 제한이 있어요. 횟수 기록은 최대 하루만 보관해요.</p></article>
</div>

</section>

<section class="page-section">

## 일하는 방식

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg></span><h3>정기적인 내부 보안 점검</h3><p>서비스에 보안 문제가 없는지 정기적으로 점검하고, 찾은 문제는 고쳐요. 출시할 때마다 전체 테스트를 먼저 돌리고, 실패하면 출시하지 않아요.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></span><h3>서버의 최소 권한</h3><p>서비스는 관리자 권한 없이 돌아가고, 저희의 관리자 접근에는 2단계 인증이 필요해요. 웹사이트로 명함을 만들 때처럼 웹사이트를 대신 읽어 올 때도 공개된 주소에만 접속하고, 저희 내부 네트워크에는 절대 접속하지 않아요.</p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span><h3>덜 담는 로그</h3><p>요청 로그에서는 PIN과 로그인 토큰을 지우고, 로그는 저희 서버에만 두며 14일 뒤 삭제해요. Sentry로 가는 오류 보고에는 IP 주소, 연락처 정보, 이메일 주소, PIN, 토큰이 들어가지 않아요. <a href="/privacy/business-card/#technical-data-errors-and-security">개인정보 처리방침</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l4 2"/></svg></span><h3>기한이 있는 백업</h3><p>삭제한 데이터는 데이터베이스 백업이 덮어써질 때까지 최대 7일 동안 백업에 남아요. <a href="/privacy/business-card/#how-long-we-keep-data">데이터 보관 기간</a></p></article>
</div>

</section>

<section class="page-section">

## 내 데이터는 내가 결정

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/></svg></span><h3>모두 내보내기</h3><p>웹 대시보드나 앱에서 언제든 모든 데이터를 ZIP 파일로 내려받아요. <a href="/privacy/business-card/#download-your-data">데이터 내려받기</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg></span><h3>계정 삭제</h3><p>앱이나 웹 대시보드에서, 또는 이메일로 요청해요. 계정과 명함, 명함의 연락처가 삭제돼요. <a href="/privacy/business-card/#delete-your-account">계정 삭제</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/></svg></span><h3>절대 팔지 않아요</h3><p>데이터나 수집한 연락처를 팔지 않고, 리드를 저희 목적으로 쓰지도 않아요. <a href="/privacy/business-card/">개인정보 처리방침</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18"/><path d="M5 7h14"/><path d="m5 7-3 7a3 3 0 0 0 6 0z"/><path d="m19 7-3 7a3 3 0 0 0 6 0z"/><path d="M8 21h8"/></svg></span><h3>GDPR에 따른 권리</h3><p>열람, 정정, 삭제, 처리 제한, 이동, 반대의 권리가 있어요. 한 달 안에 답해 드려요. <a href="/privacy/business-card/#your-rights">내 권리</a></p></article>
</div>

</section>

<section class="page-section">

## 팀을 위해

<div class="page-cards-grid">
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/></svg></span><h3>모든 팀에 데이터 처리 계약</h3><p>GDPR 제28조에 따른 저희 계약은 이용약관에 포함되어 있어서, 따로 서명하지 않아도 모든 팀에 적용돼요. <a href="/terms/business-card/dpa/">데이터 처리 계약</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg></span><h3>하위 처리자를 모두 공개</h3><p>팀 데이터를 다루는 서비스를 위치, 그리고 각각의 보호 조치와 함께 목록으로 공개해요. 하위 처리자를 추가하거나 바꿀 때는 30일 전에 소유자에게 알려요. <a href="/terms/business-card/dpa/#annex-3-subprocessors">하위 처리자</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg></span><h3>48시간 안에 알림</h3><p>팀 데이터에 영향을 주는 침해가 생기면 부당한 지체 없이, 가능하면 48시간 안에 팀 소유자에게 이메일로 알려요. <a href="/terms/business-card/dpa/#11-personal-data-breaches">개인정보 침해</a></p></article>
<article class="page-card nfc-feature-card"><span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg></span><h3>리드는 팀에 남아요</h3><p>누군가 떠나도 명함과 연락처는 팀에 남아요. 팀을 삭제할 때는 이것들을 어떻게 할지 직접 골라요. <a href="/terms/business-card/dpa/#13-return-and-deletion">반환과 삭제</a></p></article>
</div>

저희 서버, 데이터베이스, 파일은 DigitalOcean이 미국 뉴욕 지역에 둔 데이터 센터에서 호스팅돼요. EU 밖으로의 각 이전을 어떻게 보호하는지는 [개인정보 처리방침](/privacy/business-card/#where-your-data-is-stored-and-data-outside-the-eu)에 있어요. 보안 설문지도 환영해요. [보내 주세요](mailto:business@nfc.cool?subject=Security%20questionnaire).

</section>

<section class="page-section" id="report">

## 보안 문제를 발견하셨나요?

먼저 [이메일로 알려 주세요](mailto:info@nfc.cool?subject=Security). 발견한 내용과 재현 방법을 함께 보내 주세요. 빠르게 답하고, 고치고, 고쳐지면 알려 드려요. 살펴보는 동안 다른 사람의 데이터에 접근하거나 서비스를 방해하지는 말아 주세요.

</section>

<section class="landing-final-cta">
<div class="landing-container">

<h2 class="landing-cta-title">팀을 꾸릴 준비가 됐나요?</h2>

<div class="landing-store-buttons">{{TEAM_BUTTON}}{{DEMO_BUTTON}}</div>

</div>
</section>
