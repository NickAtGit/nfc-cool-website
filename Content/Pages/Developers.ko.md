---
title: "개발자"
slug: "developers"
description: "NFC.cool을 내 시스템에 연결하는 방법. 웹훅 페이로드 레퍼런스, App Intents, URL 스킴, 내 앱이나 웹 페이지에서 태그 ID 읽기, 기계 판독용 피드 등 iPhone과 Android 서버 연동에 필요한 모든 것."
---

<section class="page-hero">

<div class="page-hero-grid">

<div class="page-hero-text">

# 개발자를 위해

NFC.cool은 지금 쓰는 시스템에 그대로 맞춰 들어가는 스캐너예요. 스캔할 때마다 예측 가능한 JSON 형식의 HTTP POST를 기기에서 내 백엔드로 바로 보낼 수 있어요. 중간 서버도, NFC.cool 계정도 없고, 저희 서버로 올라가는 것도 없어요.

<a href="#webhook-payload" class="landing-cta-button">페이로드 보기</a>

</div>

<div class="page-hero-visual">
<img src="/assets/images/Webflow/webhook.webp" alt="스캔 데이터가 웹훅 엔드포인트로 전송되는 모습" loading="eager" fetchpriority="high"/>
</div>

</div>

</section>

<section class="page-section">

## NFC.cool을 연결할 수 있는 곳

웹훅은 직접 관리하는 URL로 보내는 JSON `POST`일 뿐이에요. HTTP를 받을 수 있다면 무엇이든 연결돼요.

<div class="feature-capabilities-grid">

<article class="feature-capability-card">
<h3>Zapier</h3>
<p>Zapier의 “Catch Webhook” 트리거로 스캔을 CRM, 스프레드시트, Slack 등 5,000개가 넘는 앱으로 보내세요. 양이 적다면 무료 요금제로도 충분해요.</p>
</article>

<article class="feature-capability-card">
<h3>n8n</h3>
<p>n8n을 직접 호스팅하면 작업당 요금 없이 워크플로를 무제한으로 돌릴 수 있어요. HTTP 트리거 노드가 NFC.cool의 POST를 바로 받아요.</p>
</article>

<article class="feature-capability-card">
<h3>Make (옛 Integromat)</h3>
<p>연동 앱이 많은 시각적 워크플로 빌더예요. Webhooks 모듈을 NFC.cool 스캔의 입구로 쓰세요.</p>
</article>

<article class="feature-capability-card">
<h3>IFTTT</h3>
<p>“이것이면 저것” 식의 간단한 연결에 좋아요. IFTTT의 Webhooks 서비스가 고유 URL을 주니, NFC.cool 웹훅 설정에 넣기만 하면 돼요.</p>
</article>

<article class="feature-capability-card">
<h3>Slack / Discord / Teams</h3>
<p>웹훅 URL을 Slack 수신 웹훅(또는 Discord나 Teams의 같은 기능)으로 지정하면 태그를 읽을 때마다 채널에 알림이 가요.</p>
</article>

<article class="feature-capability-card">
<h3>직접 만든 백엔드</h3>
<p>JSON POST를 받는 HTTPS 엔드포인트라면 어디든 돼요. 스키마, 인증 방식, 수신 예제는 아래에 정리해 뒀어요.</p>
</article>

</div>

</section>

<section class="page-section">

## 자주 쓰는 워크플로 패턴

- **재고 관리와 감사 기록.** 물건에 붙은 태그를 읽으면 NFC.cool이 스프레드시트나 창고 시스템으로 POST를 보내고, 시각, 태그 식별자, 페이로드가 담긴 행이 하나 추가돼요.
- **행사장 연락처 수집.** 부스 배너의 태그를 읽으면 CRM이 후속 이메일을 자동으로 보내요.
- **스마트홈 트리거.** 현관문 태그를 읽어 “집에 왔어요”를 알리면 Home Assistant, Homey, Hubitat이 웹훅으로 받아요.
- **자산 추적.** 정비 담당자가 장비의 태그를 읽어 점검을 기록하면, 백엔드가 규정 준수 기록을 쌓아요.
- **행사 체크인.** 참가자의 NFC 배지를 읽으면 웹훅이 행사 플랫폼을 실시간으로 업데이트해요.

</section>

<section class="page-section" id="webhooks">

## 웹훅

앱의 **더 보기 탭 → 웹훅**에서 켜세요. HTTPS URL 하나를 입력하고, 필요하면 HTTP Basic Auth용 사용자 이름과 비밀번호를 넣은 다음, “NFC 스캔”과 “QR 및 바코드 스캔”을 각각 켜고 끄면 돼요. iOS와 Android 모두 지원해요.

앱은 스캔 한 번에 설정한 URL로 `POST`를 한 번 보내요. 따로 재시도 대기열은 없어요. 엔드포인트에 연결할 수 없거나 2xx가 아닌 응답이 오면 그 스캔의 POST는 실패해요. 성공하면 `204 No Content`를 돌려주는 게 좋고, 2xx라면 모두 수신된 것으로 처리해요.

이 페이지는 기술 레퍼런스예요. 나머지 iOS 자동화 연결 네 가지, 요금, 자주 묻는 질문 같은 기능 소개는 [웹훅 및 자동화 기능 페이지](/ko/features/webhooks/)에서 확인하세요.

</section>

<section class="page-section" id="webhook-payload">

## 웹훅 페이로드

Content-type은 `application/json`이고, 본문은 보기 좋게 정렬된 JSON이에요.

```json
{
  "identifier" : "04:A2:7F:1B:5E:80:00",
  "date" : "2026-05-12T14:23:01Z",
  "content" : "https://example.com/check-in/abc123"
}
```

구조화된 태그(현재는 OpenPrintTag)에는 필드가 두 개 더 붙어요.

```json
{
  "identifier" : "04:A2:7F:1B:5E:80:00",
  "date" : "2026-05-12T14:23:01Z",
  "content" : "Filament Spool #1234",
  "tagType" : "openPrintTag",
  "structured" : {
    "material" : "PLA",
    "color" : "#FF6F4C",
    "manufacturer" : "Prusament",
    "uuid" : "5e8a-7c1d-4f90"
  }
}
```

필드 설명:

- `identifier`: NFC 스캔이면 태그의 하드웨어 UID를 콜론으로 구분한 대문자 16진수로 담아요(예: `04:A2:7F:1B:5E:80:00`). 태그마다 고정이라 중복 제거에 쓸 수 있어요. QR 및 바코드 스캔이면 스캔할 때마다 새로 만든 UUID라서 코드를 식별하는 고정 ID가 아니에요. UID를 알려 주지 않는 예전 iOS NFC 호환 모드에서는 `NoIdentifierInCompatibilityMode`라는 문자열이 그대로 들어가요.
- `date`: 기기에서 스캔한 시각, ISO 8601 형식.
- `content`: 해석한 내용. NFC는 NDEF 레코드 값(URI 또는 텍스트), QR과 바코드는 해석한 원본 문자열이에요.
- `tagType`: 일반 스캔에는 없어요. OpenPrintTag 스캔이면 `"openPrintTag"`로 들어가요.
- `structured`: 일반 스캔에는 없어요. `tagType`이 있으면 파싱한 구조화 페이로드가 들어가요.

</section>

<section class="page-section">

## 인증

웹훅은 **HTTP Basic Auth만** 지원해요. **더 보기 탭 → 웹훅**에서 사용자 이름과 비밀번호를 iOS 키체인에 저장해 둘 수 있어요. 그러면 서버가 표준 HTTP `401 / WWW-Authenticate: Basic` 인증 요청을 보낼 때 앱이 그 정보로 응답해요.

즉, 인증이 필요한지는 엔드포인트가 정해요. 인증이 필요 없다면 앱에서 사용자 이름과 비밀번호를 비워 두고 서버에서도 인증 요청을 하지 마세요. 필요하다면 첫 POST에 `WWW-Authenticate: Basic realm="…"`와 함께 `401`을 돌려주세요. 그러면 기기가 저장된 정보를 담은 `Authorization: Basic …`으로 다시 보내요. 모든 통신은 TLS로 오가고, NFC.cool 서버는 인증 정보를 절대 보지 못해요.

지금은 Bearer 토큰, API 키, HMAC 서명을 지원하지 않아요. 필요하다면 Basic을 원하는 방식으로 바꿔 주는 리버스 프록시(Cloudflare Worker, nginx 등)를 앞에 두세요.

</section>

<section class="page-section">

## 수신 예제

처음부터 끝까지 전체 흐름이 필요하다면 [GitHub의 레퍼런스 웹훅 서버](https://github.com/NickAtGit/nfc-cool-webhook-server)를 클론하세요. 들어오는 페이로드를 모두 실시간으로 기록해요. 아래 코드는 각 환경에 맞춘 최소한의 수신 예제예요.

### cURL: 간단한 동작 테스트

```bash
curl -X POST https://your-server.example/webhook \
  -u 'nfc-cool:your-password' \
  -H 'Content-Type: application/json' \
  -d '{"identifier":"04:A2:7F:1B:5E:80:00","date":"2026-05-12T14:00:00Z","content":"hello"}'
```

### Node.js: Express 수신기

```js
import express from "express";
import basicAuth from "express-basic-auth";

const app = express();
app.use(express.json());

app.post(
  "/webhook",
  basicAuth({
    users: { "nfc-cool": process.env.WEBHOOK_PASSWORD },
    challenge: true, // tells NFC.cool to retry with credentials
  }),
  (req, res) => {
    const { identifier, date, content, tagType } = req.body;
    console.log(`scan ${tagType ?? "plain"} ${content} id=${identifier} at ${date}`);
    res.status(204).end();
  }
);

app.listen(3000);
```

### Python: FastAPI 수신기

```python
import os
import secrets
from fastapi import FastAPI, Depends, HTTPException, Request, status
from fastapi.security import HTTPBasic, HTTPBasicCredentials

app = FastAPI()
security = HTTPBasic()

def check(creds: HTTPBasicCredentials = Depends(security)):
    ok_user = secrets.compare_digest(creds.username, "nfc-cool")
    ok_pass = secrets.compare_digest(creds.password, os.environ["WEBHOOK_PASSWORD"])
    if not (ok_user and ok_pass):
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED,
            headers={"WWW-Authenticate": 'Basic realm="nfc-cool"'},
        )

@app.post("/webhook")
async def webhook(request: Request, _: None = Depends(check)):
    body = await request.json()
    print(f"scan: {body['content']} id={body['identifier']}")
    return {"status": "ok"}
```

</section>

<section class="page-section" id="shortcuts">

## App Intents와 단축어

**iOS**용 NFC.cool Tools에는 단축어 앱, 자동화, 집중 모드, Apple Intelligence에 연결할 수 있는 App Intents가 몇 가지 들어 있어요.

<div class="page-cards-grid">

<article class="page-card">
<h3><code>Scan</code></h3>
<p>NFC, QR / 바코드, 문서, 3D 객체, 방 중에서 고른 기능으로 스캔을 시작해요.</p>
</article>

<article class="page-card">
<h3><code>Open Tab</code></h3>
<p>스캔은 시작하지 않고 NFC.cool의 특정 탭(NFC, QR, 문서, 3D, 더 보기)을 열어요.</p>
</article>

<article class="page-card">
<h3><code>Get Last NFC Tag</code></h3>
<p>마지막으로 읽은 NFC 태그의 내용을 문자열로 돌려줘요. 단축어의 입력값으로 쓰기 좋고, 앱을 실행하지 않아요.</p>
</article>

<article class="page-card">
<h3><code>Get Last QR Code</code></h3>
<p>마지막으로 스캔한 QR 코드나 바코드의 내용을 돌려줘요. 앱을 실행하지 않아요.</p>
</article>

<article class="page-card">
<h3><code>Write NFC</code></h3>
<p>단축어가 넘겨준 URL이나 텍스트를 미리 채운 상태로 NFC 쓰기 화면을 열어요.</p>
</article>

</div>

iOS 18 전용 버전(`NFC Scan`, `QR Scan`, `Document Scan`, `Object Scan`, `Room Scan`)은 Spotlight와 동작 버튼 선택 화면에 바로 나타나요.

</section>

<section class="page-section" id="url-schemes">

## URL 스킴

다른 iOS 앱, 위젯, 홈 화면 단축어에서 딥 링크로 열 수 있도록 NFC.cool Tools는 다음 URL을 등록해 둬요.

```
nfcforiphone://scan-nfc
nfcforiphone://scan-code
nfcforiphone://scan-document
nfcforiphone://scan-object       (iOS 17+)
nfcforiphone://scan-room         (iOS 17+)
```

이 중 하나를 열면 해당 스캐너로 바로 이동해요. 외부의 태그 링크와 좌표 링크를 넘겨받을 수 있도록 `nfc://`와 `geo://` 스킴도 등록되어 있어요.

NFC.cool이 내 앱이나 웹 페이지 대신 태그를 읽고 그 ID를 보내 주게 하려면 [`read-uid`](/ko/x-callback-url/#read-uid)를 쓰세요.

</section>

<section class="page-section" id="read-uid">

## 내 앱이나 웹 페이지에서 태그 ID 읽기

링크 하나로 NFC.cool에 태그 하나를 읽게 하고 그 UID를 돌려받을 수 있어요. `ndef=1`을 붙이면 태그의 NDEF 메시지도 함께 받아요. iPhone의 어떤 웹 페이지나 앱에서든 작동하고, NFC.cool만 설치하면 따로 설정할 게 없어요. 링크는 [x-callback-url](https://x-callback-url.com) 규칙을 따라요. 다른 앱과 웹사이트를 위해 태그를 읽는 기능은 iPhone용 NFC.cool 기업 라이선스인 NFC.cool Business에 포함돼요. 라이선스가 필요하면 [메일로 문의하세요](mailto:info@nfc.cool?subject=NFC.cool%20Business).

<a href="/ko/x-callback-url/#read-uid" class="landing-cta-button">문서 보기</a>

</section>

<section class="page-section">

## 기계 판독용 리소스

도구, 검색 엔진, AI 에이전트가 찾아 쓸 수 있는 피드예요.

<div class="page-cards-grid">

<article class="page-card">
<h3><a href="/sitemap.xml"><code>/sitemap.xml</code></a></h3>
<p>사이트 전체 색인. 모든 경로와 최종 수정 시각.</p>
</article>

<article class="page-card">
<h3><a href="/llms.txt"><code>/llms.txt</code></a></h3>
<p>AI가 읽기 좋은 사이트 목록(SiteKit이 자동 생성).</p>
</article>

<article class="page-card">
<h3><a href="/feed.xml"><code>/feed.xml</code></a></h3>
<p>모든 섹션의 전문을 담은 사이트 전체 RSS.</p>
</article>

<article class="page-card">
<h3><a href="/blog/feed.xml"><code>/blog/feed.xml</code></a></h3>
<p>블로그 전용 RSS 피드.</p>
</article>

<article class="page-card">
<h3><a href="/changelog/feed.xml"><code>/changelog/feed.xml</code></a></h3>
<p>릴리스 피드. 버전, 날짜, 업데이트 내역.</p>
</article>

<article class="page-card">
<h3><a href="/assets/nav-index.json"><code>/assets/nav-index.json</code></a></h3>
<p>제목, 요약, 태그, URL이 담긴 구조화된 탐색 색인.</p>
</article>

<article class="page-card">
<h3><a href="/assets/search-index.json"><code>/assets/search-index.json</code></a></h3>
<p>클라이언트 측 검색용으로 모든 글의 본문을 일반 텍스트로 담은 파일.</p>
</article>

</div>

NFC.cool로 무언가를 만들고 있나요? 이 페이지에 들어가야 할 연동 파트너를 발견했나요? [메일로 알려 주세요](mailto:info@nfc.cool?subject=NFC.cool%20Support).

</section>
