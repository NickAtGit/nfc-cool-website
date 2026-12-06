---
title: "NDEF 디코더: NFC 태그 바이트를 온라인으로 해석하기"
slug: "tools/ndef-decoder"
description: "무료 온라인 NDEF 디코더예요. NFC 태그의 16진수, 메모리 덤프, TLV 블록을 붙여 넣으면 링크, 텍스트, vCard, Wi-Fi, 스마트 포스터 등 모든 레코드와 플래그, 접두사를 보여 줘요."
image: "/assets/images/og-landing-v2.webp"
---

<section class="page-hero tool-hero">

# NDEF 디코더

NFC 태그에서 읽은 바이트를 그대로 붙여 넣으면 NDEF 메시지를 하나하나 풀어 드릴게요. 레코드마다 타입, 플래그, 담긴 내용을 보여 줘요. NDEF 메시지만 있어도 되고, TLV 블록, 0페이지부터 시작하는 NTAG 메모리 덤프, ICODE 덤프, Type 4 NDEF 파일도 돼요.

</section>

<section class="page-section tool-stage">

<div id="tool-ndef-decoder" class="tool-card">
<label class="tool-label" for="nd-input">태그에서 읽은 바이트 (16진수)</label>
<textarea id="nd-input" class="nfc-reader-input tool-hex-input" data-nd-input rows="5" spellcheck="false" autocomplete="off" autocapitalize="off" placeholder="D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63"></textarea>
<div class="tool-actions">
<button type="button" class="tool-link-button" data-nd-example data-hex="03 2E 91 01 10 55 04 6E 66 63 2E 63 6F 6F 6C 2F 74 6F 6F 6C 73 2F 51 01 16 54 02 65 6E 48 65 6C 6C 6F 20 66 72 6F 6D 20 4E 46 43 2E 63 6F 6F 6C FE">예시로 해 보기</button>
</div>
<p class="nfc-reader-input-error" data-nd-error></p>
<div class="tool-decode" data-nd-result aria-live="polite" hidden></div>
</div>

</section>

<section class="page-section">

## 디코더가 해석하는 것

<div class="page-cards-grid">

<article class="page-card nfc-feature-card">
<h3>모든 레코드 타입</h3>
<p>URI 접두사를 풀어 쓴 링크, 언어 정보가 붙은 텍스트, vCard 연락처, Wi-Fi 접속 정보, 안에 다른 레코드가 든 스마트 포스터, Android 앱 레코드, MIME 타입과 외부 타입까지 해석해요.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>어떤 형태로 복사했든</h3>
<p>공백, 콜론, 쉼표, 줄바꿈, <code>0x</code> 접두사가 섞여 있어도 괜찮아요. 메시지는 제가 알아서 찾아요. 맨 앞에 있든, TLV 안에 있든, NTAG에서 12번 바이트에 있는 capability container 뒤에 있든, Type 4 파일 길이 뒤에 있든요.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>헤더의 비트</h3>
<p>레코드마다 플래그 바이트를 MB, ME, CF, SR, IL로 풀어서 보여 주고, 타입 이름 형식, 페이로드 길이, 원본 바이트도 함께 보여 줘요. 인코더를 바이트 단위로 검증할 수 있어요.</p>
</article>

<article class="page-card nfc-feature-card">
<h3>필요한 태그</h3>
<p>해석이 끝나면 이 메시지가 들어가는 가장 작은 일반 칩을 알려 드려요. <a href="/ko/tools/nfc-tag-size-calculator/">태그 용량 계산기</a>는 반대 방향이에요. 내용을 입력하면 바이트를 만들어 줘요.</p>
</article>

</div>

</section>

<section class="page-section">

## NDEF 레코드를 직접 읽어 보기

NXP가 자사 데이터시트에 실어 둔 예시 `D1 01 0C 55 01 6E 78 70 2E 63 6F 6D 2F 6E 66 63`을 풀어 볼게요.

<div class="table-scroll">

| 바이트 | 필드 | 의미 |
| --- | --- | --- |
| D1 | 플래그 | 1101 0001: 메시지 시작, 메시지 끝, 짧은 레코드, 타입 이름 형식 1 (well-known) |
| 01 | 타입 길이 | 타입이 1바이트예요 |
| 0C | 페이로드 길이 | 타입 뒤에 12바이트의 페이로드가 와요 |
| 55 | 타입 | “U”, URI 레코드 |
| 01 | URI 접두사 | 코드 01은 http://www.을 뜻해요 |
| 6E 78 70 ... 66 63 | URI 나머지 | nxp.com/nfc |

</div>

모두 합치면 이 태그는 `http://www.nxp.com/nfc`를 열어요. 접두사 코드 전체 목록과 다른 레코드 타입은 [NFC 태그 완벽 가이드](/ko/blog/ultimate-nfc-tag-guide/)에 정리해 뒀어요.

</section>

<section class="page-hero nfc-reader-cta">

## 태그에서 바이트 꺼내기

무료 <a href="/ko/features/nfc-reader-writer/">NFC.cool 앱</a>은 어떤 태그든 읽어서 레코드를 보여 주고, iPhone과 Android에서 칩 메모리 원본을 덤프해 줘서 여기에 붙여 넣을 수 있어요. Android에서는 제 <a href="/ko/online-nfc-reader/">온라인 NFC 리더</a>가 브라우저에서 태그의 레코드를 보여 줘요.

<div class="landing-store-buttons">
<a href="https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=web-tool-ndef-decoder-ko&mt=8" class="landing-store-button is-apple" aria-label="App Store에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/AppStore.svg" alt="App Store에서 NFC.cool 다운로드" width="156" height="52"/>
</a>
<a href="https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dweb%26utm_campaign%3Dweb-tool-ndef-decoder-ko" class="landing-store-button is-google" aria-label="Google Play에서 다운로드" target="_blank" rel="noopener nofollow sponsored">
<img src="/assets/theme/images/GooglePlay.svg" alt="Google Play에서 NFC.cool 다운로드" width="173" height="52"/>
</a>
</div>

</section>

<section class="page-section landing-faq">

<div class="landing-container">

<h2 class="landing-section-title">NDEF 디코더 자주 묻는 질문</h2>

<details class="faq-item">
<summary>NDEF가 뭔가요?</summary>
<p>NDEF(NFC Data Exchange Format)는 휴대폰이 <a href="/ko/blog/nfc-tags-beginners-guide/">NFC 태그</a>에 데이터를 저장할 때 쓰는 봉투 형식이에요. 메시지 하나에 레코드가 하나 이상 들어가고, 레코드마다 타입(링크, 텍스트, 연락처 등)과 페이로드가 있어요.</p>
</details>

<details class="faq-item">
<summary>메모리 덤프 전체를 붙여 넣어도 되나요?</summary>
<p>네. NTAG와 Ultralight 태그라면 0페이지부터 덤프를 붙여 넣으세요. 12번 바이트에서 capability container를 찾고 그 뒤의 TLV를 읽어요. capability container로 시작하는 ICODE 덤프도 돼요.</p>
</details>

<details class="faq-item">
<summary>NDEF 메시지를 찾지 못했다고 나오는 이유는 뭔가요?</summary>
<p>NDEF용으로 한 번도 포맷하지 않은 태그의 바이트이거나, 키가 포함된 MIFARE Classic 섹터이거나, 메시지 중간부터 복사한 바이트일 수 있어요. 사용자 메모리의 첫 바이트부터, 또는 덤프의 0페이지부터 붙여 넣어 보세요.</p>
</details>

<details class="faq-item">
<summary>붙여 넣은 바이트가 업로드되나요?</summary>
<p>아니요. 디코더는 브라우저 안에서 돌아가요. 붙여 넣은 내용은 기기 밖으로 나가지 않아요.</p>
</details>

</div>

</section>

<script type="application/json" id="tool-i18n">{"bytes": "바이트", "common": "많이 쓰임", "decode.source.message": "NDEF 메시지 그대로 읽었어요.", "decode.source.tlv": "TLV 블록(03 ...) 안에서 NDEF 메시지를 찾았어요.", "decode.source.type2Dump": "0페이지부터 시작하는 Type 2 메모리 덤프(NTAG, Ultralight)로 읽었어요.", "decode.source.type5Dump": "capability container부터 시작하는 Type 5 메모리 덤프(ICODE, ST25DV)로 읽었어요.", "decode.source.type4File": "2바이트 길이 정보가 붙은 Type 4 NDEF 파일로 읽었어요.", "decode.err.empty": "태그에서 읽은 바이트를 16진수로 붙여 넣으세요.", "decode.err.notHex": "16진수가 아니에요. 0~9와 A~F만 쓰세요. 공백, 콜론, 0x는 섞여 있어도 괜찮아요.", "decode.err.odd": "한 자리가 빠졌어요. 16진수는 두 자리씩 짝을 이뤄요.", "decode.err.noNdef": "이 바이트에서 NDEF 메시지를 찾지 못했어요.", "decode.err.truncated": "메시지가 중간에 끊겼어요. 헤더에 적힌 길이보다 붙여 넣은 바이트가 적어요.", "decode.err.invalid": "이 바이트로는 올바른 NDEF 메시지가 되지 않아요.", "decode.empty": "NDEF용으로 포맷된 태그지만 레코드가 하나도 없어요.", "decode.records": "레코드 {n}개, 모두 {b}바이트예요.", "decode.record1": "레코드 1개, 모두 {b}바이트예요.", "decode.fit": "이 메시지는 {chip} 태그에 들어가요. 흔히 파는 태그 중 이 메시지가 들어가는 가장 작은 태그예요.", "decode.fitRare": "이 메시지는 흔히 파는 태그에는 너무 커요. 들어가는 칩 중 가장 작은 건 {chip} 칩이에요.", "decode.record": "레코드 {n}", "kind.uri": "링크", "kind.phone": "전화", "kind.email": "이메일", "kind.sms": "문자 메시지", "kind.location": "위치", "kind.text": "텍스트", "kind.vcard": "연락처 카드", "kind.wifi": "Wi-Fi 네트워크", "kind.smartPoster": "스마트 포스터", "kind.androidApp": "Android 앱", "kind.mime": "MIME 데이터", "kind.external": "외부 타입", "kind.empty": "빈 레코드", "kind.chunk": "분할 레코드", "kind.unknown": "알 수 없는 레코드", "field.tnf": "타입 이름 형식", "field.type": "타입", "field.id": "레코드 ID", "field.payload": "페이로드", "field.flags": "플래그", "field.lang": "언어", "field.encoding": "인코딩", "field.prefix": "URI 접두사", "field.ssid": "네트워크", "field.auth": "보안", "field.key": "비밀번호", "field.name": "이름", "field.raw": "원본 바이트", "field.offset": "오프셋", "value.binary": "(바이너리 데이터라서 원본 바이트를 확인하세요)", "value.none": "(없음)"}</script>
<script type="module" src="/tools/tools.mjs"></script>
