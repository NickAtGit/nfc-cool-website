---
title: "NFC 태그 용량 계산기: 어떤 NFC 태그가 필요할까요?"
slug: "tools/nfc-tag-size-calculator"
description: "무료 NFC 태그 메모리 계산기예요. 링크, 텍스트, 연락처, Wi-Fi 네트워크를 입력하면 NDEF 크기를 바이트 단위로 알려 주고, NTAG213, NTAG215, NTAG216 같은 칩에 들어가는지 보여 줘요."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NFC 태그 용량 계산기

링크가 NTAG213에 들어갈까요, 아니면 NTAG215가 필요할까요? 태그에 넣을 내용을 입력하면 메시지를 감싸는 봉투까지 포함해 휴대폰이 실제로 쓰는 바이트 수를 정확히 세고, 그 내용이 들어가는 태그를 모두 보여 드릴게요.

</section>

<section class="page-section tool-stage">

<div id="tool-tag-size" class="tool-card tool-split">
<div class="tool-form">
<label class="tool-label" for="ts-type">태그에 넣을 내용</label>
<select id="ts-type" class="nfc-reader-select" data-ts-type>
<option value="link">링크</option>
<option value="text">텍스트</option>
<option value="contact">연락처 카드 (vCard)</option>
<option value="wifi">Wi-Fi 네트워크</option>
<option value="phone">전화번호</option>
<option value="email">이메일</option>
</select>
<div class="nfc-reader-form">
<div class="nfc-reader-fields" data-ts-fields="link">
<input type="url" class="nfc-reader-input" data-k="url" value="https://nfc.cool/tools/" placeholder="https://example.com" aria-label="링크"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="text" hidden>
<textarea class="nfc-reader-input nfc-reader-textarea" data-k="text" rows="4" placeholder="여기에 텍스트를 입력하세요" aria-label="텍스트"></textarea>
</div>
<div class="nfc-reader-fields" data-ts-fields="contact" hidden>
<input type="text" class="nfc-reader-input" data-k="name" placeholder="이름" aria-label="연락처 이름"/>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="전화번호 (선택)" aria-label="전화번호, 선택 사항"/>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="이메일 (선택)" aria-label="이메일, 선택 사항"/>
<input type="text" class="nfc-reader-input" data-k="org" placeholder="회사 (선택)" aria-label="회사, 선택 사항"/>
<input type="url" class="nfc-reader-input" data-k="url" placeholder="웹사이트 (선택)" aria-label="웹사이트, 선택 사항"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="wifi" hidden>
<input type="text" class="nfc-reader-input" data-k="ssid" placeholder="네트워크 이름 (SSID)" aria-label="Wi-Fi 네트워크 이름"/>
<input type="text" class="nfc-reader-input" data-k="password" placeholder="비밀번호" aria-label="Wi-Fi 비밀번호"/>
<select class="nfc-reader-select" data-k="security" aria-label="Wi-Fi 보안 방식">
<option value="wpa">WPA / WPA2</option>
<option value="wep">WEP</option>
<option value="open">개방형 (비밀번호 없음)</option>
</select>
</div>
<div class="nfc-reader-fields" data-ts-fields="phone" hidden>
<input type="tel" class="nfc-reader-input" data-k="tel" placeholder="전화번호" aria-label="전화번호"/>
</div>
<div class="nfc-reader-fields" data-ts-fields="email" hidden>
<input type="email" class="nfc-reader-input" data-k="email" placeholder="이메일 주소" aria-label="이메일 주소"/>
<input type="text" class="nfc-reader-input" data-k="subject" placeholder="제목 (선택)" aria-label="이메일 제목, 선택 사항"/>
</div>
</div>
</div>
<div class="tool-result" aria-live="polite">
<p class="tool-result-size"><span data-ts-bytes>20</span><small>바이트</small></p>
<p class="tool-result-note" data-ts-summary>이 링크의 NDEF 메시지는 20바이트예요. 아래 표의 모든 태그에 들어가요.</p>
<ul class="tool-chips" data-ts-chips></ul>
<details class="tool-hex-details"><summary>태그에 쓸 바이트 (Type 2 TLV, 16진수)</summary><code class="tool-hex" data-ts-hex></code><a class="tool-hex-link" data-ts-decode href="/ko/tools/ndef-decoder/" hidden>이 바이트를 NDEF 디코더에서 열기</a></details>
</div>
</div>

</section>

<section class="page-section">

## NFC 태그마다 들어가는 양

계산기가 쓰는 수치예요. `https://`로 시작하는 링크 하나를 기준으로 했어요. NDEF 영역은 칩의 capability container가 내주는 공간이고, 메시지를 감싸는 봉투(TLV 헤더와 끝 표시, Type 4 칩에서는 2바이트짜리 길이 정보)도 이 공간에서 빠져요.

<div class="table-scroll">

| 태그 | NDEF 영역 | https:// 뒤 링크 글자 수 | iPhone에서 작동 |
| --- | --- | --- | --- |
| NTAG210, Ultralight EV1 48 B | 48바이트 | 40 | 예 |
| NTAG212 | 128바이트 | 115 | 예 |
| Ultralight EV1 128 B | 128바이트 | 120 | 예 |
| ICODE SLIX | 108바이트 | 100 | 예 |
| NTAG213 | 144바이트 | 131 | 예 |
| NTAG 424 DNA | 256바이트 NDEF 파일 | 249 | 예 |
| ICODE SLIX2 | 312바이트 | 299 | 예 |
| NTAG215 | 496바이트 | 483 | 예 |
| NTAG216 | 872바이트 | 859 | 예 |
| DESFire EV3 2K | 최대 2048바이트 | 최대 2038 | 예 |

</div>

거의 모든 쇼핑몰에서 파는 건 NTAG213, NTAG215, NTAG216 세 가지예요. 제 기준을 짧게 말하면 링크에는 NTAG213, 연락처 카드에는 NTAG215, 큰 vCard나 긴 텍스트를 태그 자체에 담아야 할 때만 NTAG216이에요. 제가 직접 사는 태그는 [추천 NFC 태그](/ko/affiliate-links/) 페이지에 모아 뒀고, 더 깊이 알고 싶다면 [NFC 태그 완벽 가이드](/ko/blog/ultimate-nfc-tag-guide/)에서 모든 칩을 설명해 뒀어요.

</section>

<section class="page-section">

## 바이트를 세는 방법

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg></span>
<h3>레코드</h3>
<p>입력한 내용은 NDEF 레코드가 돼요. 플래그 바이트, 타입 길이, 페이로드 길이, 타입이 차례로 오고, 그다음에 페이로드가 와요. 링크는 이 과정에서 짧아져요. <code>https://</code>가 접두사 바이트 하나로 바뀌거든요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/></svg></span>
<h3>봉투</h3>
<p>NTAG, Ultralight, ICODE 태그에서는 메시지가 TLV 안에 들어가요. 타입 1바이트, 길이 1바이트(255바이트부터는 3바이트), 그리고 끝 표시가 붙어요. 공장 출고 상태의 NTAG213이나 NTAG212에는 5바이트짜리 Lock Control TLV도 들어 있어요.</p>
</article>

<article class="page-card nfc-feature-card">
<span class="nfc-feature-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg></span>
<h3>판정</h3>
<p>메시지와 봉투를 합친 크기가 칩의 NDEF 영역 안에 들어가면 들어가는 거예요. 제 NFC.cool 앱이 태그에 쓸 때 쓰는 규칙과 똑같아서, 실제 태그에서 일어나는 일과 숫자가 맞아요.</p>
</article>

</div>

</section>

<section class="page-hero nfc-reader-cta">

## 태그에 쓰기

알맞은 태그를 찾았나요? 무료 NFC.cool 앱은 iPhone과 Android에서 링크와 연락처부터 Wi-Fi 네트워크까지 <a href="/ko/features/nfc-reader-writer/">25가지가 넘는 데이터를 써요</a>. 휴대폰에 갖다 댄 태그가 정확히 어떤 칩이고 메모리가 얼마나 남았는지도 알려 줘요.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-tag-size-ko&mt=8" class="landing-store-button is-apple" aria-label="App Store에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App Store에서 NFC.cool 다운로드" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-tag-size-ko" class="landing-store-button is-google" aria-label="Google Play에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google Play에서 NFC.cool 다운로드" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NFC 태그 용량 자주 묻는 질문</h2>

<details class="faq-item">
<summary>NTAG213에는 몇 글자가 들어가나요?</summary>
<p>공장 출고 상태의 NTAG213이라면 https:// 뒤로 링크 131글자가 들어가요. 칩의 사용자 메모리는 144바이트이고, 출고 때부터 들어 있는 Lock Control TLV, NDEF 봉투, 레코드 헤더, 접두사 바이트가 그중 13바이트를 차지해요. 일반 텍스트는 조금 덜 들어가요. 텍스트 레코드는 언어 코드도 함께 저장하거든요.</p>
</details>

<details class="faq-item">
<summary>vCard가 NTAG213에 들어가나요?</summary>
<p>대개는 안 들어가요. 이름, 전화번호, 이메일, 웹사이트가 있는 연락처는 vCard로 130바이트 정도이고, 레코드 헤더와 봉투까지 더하면 NTAG213보다 9바이트쯤 넘쳐요. 그래서 NTAG215나 NTAG216이 필요해요. 그런데 vCard를 그대로 넣으면 들어가더라도 한계가 많아요. iPhone은 태그에 든 vCard 데이터를 혼자서는 열지 못하고, 그걸 읽을 앱이 있어야 해요(<a href="/ko/blog/vcard-nfc-iphone-not-working/">이유는 여기서 설명했어요</a>). 사진이나 로고를 넣을 공간도 없고, 직함이나 번호가 바뀔 때마다 태그를 다시 써야 해요. 그래서 제가 <a href="/ko/business-card/">NFC.cool Business Card</a>를 만들었어요. 명함으로 가는 짧은 링크를 넣으니 NTAG213을 포함해 어떤 태그든 괜찮아요. iPhone과 Android에서 앱 없이 열리고, 태그를 건드리지 않고도 언제든 정보를 바꿀 수 있고, 만난 사람이 자기 연락처를 보내 줄 수도 있어요.</p>
</details>

<details class="faq-item">
<summary>앱에 나오는 메모리가 칩 데이터시트보다 적은 이유는 뭔가요?</summary>
<p>데이터시트는 일련번호, 잠금 비트, 설정 페이지까지 포함한 전체 메모리를 적어요. 실제로 쓸 수 있는 건 NDEF 영역이고, NTAG215와 NTAG216은 NXP가 직접 정한 capability container가 이 영역을 496바이트와 872바이트로 선언해요. 사용자 메모리보다 조금 작죠. 작은 숫자를 보여 주는 앱이 맞아요.</p>
</details>

<details class="faq-item">
<summary>링크는 짧을수록 좋나요?</summary>
<p>네. 짧은 링크는 가장 작고 저렴한 태그에도 들어가고, 더 빨리 읽혀요. 링크가 길다면 링크 단축 서비스를 쓰거나 내 도메인에 페이지를 만들면 NTAG213에 담을 수 있어요.</p>
</details>

<details class="faq-item">
<summary>이 계산기는 무료인가요?</summary>
<p>완전히 무료이고 가입도 필요 없어요. 브라우저 안에서 돌아가서 입력한 내용은 기기 밖으로 나가지 않아요.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "바이트", "fits": "들어가요, {n}바이트 남아요", "fitsExact": "딱 맞게 들어가요", "tooBig": "{n}바이트 넘쳐요", "smallest": "{chip} 태그를 고르세요. 흔히 파는 태그 중 이 내용이 들어가는 가장 작은 태그예요.", "smallestRare": "흔히 파는 NTAG213, 215, 216에는 너무 커요. 이 내용이 들어가는 가장 작은 칩은 {chip} 칩이에요.", "noneFits": "여기 있는 어떤 태그에도 들어가지 않아요. 내용을 웹 페이지에 올리고 그 링크를 태그에 쓰세요.", "empty": "내용을 입력하면 크기를 알려 드려요.", "common": "많이 쓰임"}</script>
<script type="module" src="/tools/tools.mjs"></script>
