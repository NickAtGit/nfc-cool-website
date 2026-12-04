---
title: "NFC.cool x-callback-url"
slug: "x-callback-url"
description: "다른 앱과 웹 페이지가 x-callback-url 규칙에 따라 iPhone의 NFC.cool에 작업을 요청하고 결과를 돌려받을 수 있어요."
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# NFC.cool x-callback-url

다른 앱과 웹 페이지가 [x-callback-url](https://x-callback-url.com) 규칙에 따라 iPhone의 NFC.cool에 작업을 요청하고 결과를 돌려받을 수 있어요.

웹훅, 단축어, URL 스킴은 [개발자 페이지](/ko/developers/)에 정리해 뒀어요.

<a href="#read-uid" class="landing-cta-button">문서 보기</a>

</div>

<div class="page-hero-visual">
<img src="/assets/images/Webflow/nfc-scan-tag.webp" alt="iPhone으로 NFC 태그를 읽는 모습" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section" id="read-uid">

## 내 앱이나 웹 페이지에서 태그 ID 읽기

링크 하나로 NFC.cool에 태그 하나를 읽게 하고 그 UID를 돌려받을 수 있어요. `ndef=1`을 붙이면 태그의 NDEF 메시지도 함께 받아요. iPhone의 어떤 웹 페이지나 앱에서든 작동하고, NFC.cool만 설치하면 따로 설정할 게 없어요. 링크는 [x-callback-url](https://x-callback-url.com) 규칙을 따라요. 다른 앱과 웹사이트를 위해 태그를 읽는 기능은 iPhone용 NFC.cool 기업 라이선스인 NFC.cool Business에 포함돼요. 라이선스가 필요하면 [메일로 문의하세요](mailto:info@nfc.cool?subject=NFC.cool%20Business).

```
https://nfc.cool/x-callback-url/read-uid?<parameters>
nfcforiphone://x-callback-url/read-uid?<parameters>
```

두 형식은 똑같이 작동해요. 되도록 `https` 형식을 쓰세요. NFC.cool이 없는 iPhone에서 아무 반응 없이 실패하는 대신, 앱을 받는 방법을 알려 주는 페이지가 열리거든요. 링크는 사람이 직접 탭하는 곳에 두세요. 스크립트가 스스로 여는 링크로는 iOS가 앱을 열지 않아요.

NFC.cool이 앞으로 나와 태그 ID를 누가 받는지 알려 주고 스캔을 시작해요. 이미 열려 있는 read-uid 링크가 있으면 새 링크가 이어받고, 앞서 요청한 쪽은 `cancelled`를 받아요.

### 매개변수

<div class="page-cards-grid">

<article class="page-card">
<h3><code>x-get</code></h3>
<p>NFC.cool이 결과를 쿼리 매개변수로 붙여 백그라운드에서 이 URL을 호출해요. 실패와 취소를 포함한 모든 결과가 바로 여기로 와요.</p>
<p><strong>필수:</strong> <code>x-get</code>, <code>x-post</code>, <code>x-success</code> 중 하나</p>
</article>

<article class="page-card">
<h3><code>x-post</code></h3>
<p>NFC.cool이 결과를 JSON으로 이곳에 POST해요. 실패와 취소를 포함한 모든 결과가 바로 여기로 와요.</p>
<p><strong>필수:</strong> <code>x-get</code>, <code>x-post</code>, <code>x-success</code> 중 하나</p>
</article>

<article class="page-card">
<h3><code>x-success</code></h3>
<p>읽기에 성공하면 <code>uid</code>, <code>ndef</code>, <code>state</code>를 붙여 이 URL을 열어요. <code>x-get</code>이나 <code>x-post</code>와 함께 쓰면 아무것도 붙이지 않고 주어진 그대로 열어요. 이때 UID와 <code>state</code>는 사용자에게 표시된 서버로만 가요. 사용자를 내 앱으로 돌려보낼 때 쓰세요.</p>
<p><strong>필수:</strong> <code>x-get</code>, <code>x-post</code>, <code>x-success</code> 중 하나</p>
</article>

<article class="page-card">
<h3><code>x-error</code></h3>
<p>실패한 뒤 사용자가 NFC.cool을 닫으면 <code>errorCode</code>, <code>errorMessage</code>, <code>state</code>를 붙여 열어요.</p>
<p><strong>필수:</strong> 아니요</p>
</article>

<article class="page-card">
<h3><code>x-cancel</code></h3>
<p>사용자가 취소하면 <code>state</code>를 붙여 열어요.</p>
<p><strong>필수:</strong> 아니요</p>
</article>

<article class="page-card">
<h3><code>state</code></h3>
<p>일회용 요청 ID 같은 아무 문자열이에요. 모든 결과에 그대로 돌려줘요.</p>
<p><strong>필수:</strong> 아니요, 하지만 권장해요</p>
</article>

<article class="page-card">
<h3><code>ndef</code></h3>
<p><code>1</code>이면 태그의 NDEF 메시지도 읽어요. 없으면 UID만 읽어요.</p>
<p><strong>필수:</strong> 아니요</p>
</article>

</div>

`x-get`과 `x-post` 중 하나만 쓰세요. 콜백 값은 모두 URL 인코딩하세요.

어떤 웹 페이지든 이 링크를 열 수 있기 때문에, NFC.cool은 `https` URL과 `yourapp://nfc-done` 같은 다른 앱의 URL 스킴으로만 콜백해요. `x-get`과 `x-post`는 반드시 `https`여야 해요. 일반 `http`, `javascript:`, `data:`, `tel:`, NFC.cool 자체 스킴, 그리고 스스로 동작하는 시스템 스킴(`shortcuts:`, `itms-services:`, `mailto:`, `App-Prefs:` 등)은 거부하고, 거부된 콜백이 하나라도 있는 링크는 무시해요.

### UID

구분자 없는 대문자 16진수이고, 최상위 바이트가 먼저 와요. 길이를 보면 칩 계열을 구분할 수 있어요.

<div class="page-cards-grid">

<article class="page-card">
<h3>NTAG, MIFARE Ultralight (ISO 14443-A)</h3>
<p>7바이트</p>
<p><code>04A1B2C3D4E5F6</code></p>
</article>

<article class="page-card">
<h3>ICODE와 그 밖의 ISO 15693 태그</h3>
<p>8바이트</p>
<p><code>E004015012345678</code></p>
</article>

</div>

ISO 15693 UID는 `E0`으로 시작하고, 칩에 인쇄된 순서이자 대부분의 리더가 보여 주는 순서를 따라요.

### NDEF 메시지

`ndef=1`이면 `ndef`에 태그의 NDEF 메시지 원본, 즉 TLV 헤더를 뺀 레코드가 패딩 없는 Base64url([RFC 4648, 5절](https://www.rfc-editor.org/rfc/rfc4648#section-5))로 들어가요. `+`와 `/` 대신 `-`와 `_`를 쓰고, `=`는 붙지 않아요. 태그에 NDEF 메시지가 없으면 빠져요.

```js
// Node.js
const bytes = Buffer.from(ndef, "base64url");
```

```python
# Python
import base64
data = base64.urlsafe_b64decode(ndef + "=" * (-len(ndef) % 4))
```

### `x-get`

```
GET https://your-server.example/nfc?code=abc123&uid=E004015012345678&ndef=0QEFVAJkZUhp&state=7f3c9a
GET https://your-server.example/nfc?code=abc123&error=cancelled&state=7f3c9a
```

URL은 그대로 호출되고, 결과는 기존 매개변수 뒤에 붙어요. 시도할 때마다 호출은 정확히 한 번이라서, 기다리는 페이지는 호출이 오는 즉시 대기를 멈추면 돼요.

<div class="page-cards-grid">

<article class="page-card">
<h3><code>cancelled</code></h3>
<p>사용자가 스캔을 취소했거나, 태그를 읽기 전에 NFC.cool을 닫았어요.</p>
</article>

<article class="page-card">
<h3><code>scan-failed</code></h3>
<p>시간 안에 태그를 찾지 못했거나, 태그를 읽을 수 없었어요.</p>
</article>

<article class="page-card">
<h3><code>business-plan-required</code></h3>
<p>이 iPhone에 NFC.cool Business 이용 권한이 없어요.</p>
</article>

</div>

`cancelled`나 `scan-failed` 뒤에 사용자가 다시 시도할 수 있고, 그때 읽기에 성공하면 `uid`를 담아 `x-get`을 다시 호출해요. 같은 `state`에 대해서는 가장 마지막 호출을 답으로 보세요. 응답은 2xx 상태면 무엇이든 돼요. 성공 호출이 실패하면 NFC.cool이 다시 보낼지 물어봐요.

### `x-post`

```
POST https://your-server.example/api/uid
Content-Type: application/json

{"uid":"04A1B2C3D4E5F6","state":"7f3c9a","readAt":"2026-11-19T09:30:00Z","ndef":"0QEFVAJkZUhp"}
```

```
POST https://your-server.example/api/uid
Content-Type: application/json

{"error":"business-plan-required","state":"7f3c9a"}
```

실패와 취소도 POST로 보내요. 코드는 `x-get`과 같고, 여기에 `delivery-failed`가 더해져요. UID를 POST하지 못한 상태에서 사용자가 NFC.cool을 닫으면 보내는 코드예요. 시도할 때마다 POST는 정확히 한 번이에요. `cancelled`나 `scan-failed` 뒤에 사용자가 다시 시도할 수 있고, 그때 읽기에 성공하면 `uid`를 POST해요. 같은 `state`에 대해서는 가장 마지막 POST를 답으로 보세요. 실패한 오류 POST는 다시 보내지 않아요.

20초 안에 2xx 상태로 응답하세요. 그 밖의 응답은 모두 실패로 처리해요. 사용자는 다시 보낼 수 있고, NFC.cool을 닫으면 `x-error`로 `delivery-failed`를 알려요. 다른 앱 안의 웹 뷰처럼 읽기를 시작한 페이지를 URL로 다시 열 수 없을 때는 `x-post`를 쓰세요. `x-success`를 지정했다면 그 URL로, 아니면 iOS가 왼쪽 위에 보여 주는 링크로 사용자가 돌아가요.

NFC.cool은 `x-get`이나 `x-post`에 쿠키를 보내지 않아요. 링크에 넣은 일회용 `state`로 요청을 구분하세요.

### `x-error` 코드

<div class="page-cards-grid">

<article class="page-card">
<h3><code>business-plan-required</code></h3>
<p>이 iPhone에 NFC.cool Business 이용 권한이 없어요.</p>
</article>

<article class="page-card">
<h3><code>scan-failed</code></h3>
<p>시간 안에 태그를 찾지 못했거나, 태그를 읽을 수 없었어요.</p>
</article>

<article class="page-card">
<h3><code>delivery-failed</code></h3>
<p><code>x-post</code> 요청이 실패했어요.</p>
</article>

</div>

### 예제

자기 서버의 응답을 기다리고, NDEF 메시지도 함께 받는 페이지예요.

```html
<a href="https://nfc.cool/x-callback-url/read-uid?x-get=https%3A%2F%2Fexample.com%2Fnfc%3Fcode%3Dabc123&ndef=1&state=7f3c9a">
  태그 스캔하기
</a>
```

</section>
