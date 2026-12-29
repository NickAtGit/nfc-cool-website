---
id: "ios-shortcuts-nfc-tap-counter-2026-05"
title: "iOS 단축어로 NFC 탭 카운터 데이터 읽어 내기"
date: "2026-05-22"
tags: ["nfc-tags", "automation", "iphone"]
summary: "NFC 탭 카운터가 보내는 태그 ID와 스캔 횟수를 풀어 주는, 바로 쓸 수 있는 iOS 단축어 두 개. 재사용할 수 있는 파서와, 그 파서를 쓰는 태그 알림 데모예요."
image: "/assets/images/Blog/covers/ios-shortcuts-nfc-tap-counter.webp"
imageAlt: "NFC 탭 카운터 설정을 연 iPhone과 단축어 기호, 흰색 NFC 태그"
author: "Nicolo Stanciu"
metaTitle: "iOS 단축어로 NFC 탭 카운터 데이터 읽어 내기"
metaDescription: "NFC 탭 카운터 데이터(태그 ID와 스캔 횟수)를 풀어 주는 재사용 iOS 단축어와 태그 알림 데모. iCloud 링크로 바로 설치하고 원하는 대로 고치세요."
ogTitle: "iOS 단축어로 NFC 탭 카운터 데이터 읽어 내기"
ogDescription: "NFC 탭 카운터용 iOS 단축어 두 개: 재사용할 수 있는 파서와 태그 알림 데모."
---

일주일 전에 [NFC 탭 카운터의 원리](/ko/blog/count-nfc-tag-scans/)를 설명했어요. 칩이 스스로 스캔 횟수를 세고, 앱이 자리 표시 바이트를 넣어 두면, 태그를 읽을 때마다 태그가 담고 있는 내용에 최신 횟수와 태그 ID를 바꿔 넣는다는 이야기였죠. 그 글은 태그가 할 일을 마치는 곳, 그러니까 값이 휴대폰에 도착하는 순간에서 끝났어요.

그 뒤로 받은 질문은 당연히 그다음 단계였어요. “좋아요, 태그가 `049F50824F1390x000007`을 넘겨주네요. 이제 뭘 하죠?” iPhone에서 단축어로 이 값을 다루려면 값을 풀어내야 해요. 작지만 손이 많이 가는 문자열 작업이라, 직접 짜지 않아도 되면 좋겠다고 생각했어요.

그래서 단축어 두 개를 만들어 iCloud 링크로 공유해요. 하나는 두뇌 역할을 하고, 다른 하나는 그 두뇌를 쓰는 데모예요.

---

## 태그가 넘겨주는 값

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/ios-shortcuts-nfc-tap-counter/1-shortcut-440w.webp" alt="내용을 단축어로 설정한 NFC 탭 카운터. 입력 log-entry로 NFC Tag Alert을 실행하고, 스위치 두 개가 모두 켜져 있어요"><p><strong>내용은 단축어.</strong> 태그가 log-entry를 입력으로 NFC Tag Alert을 실행해요.</p></li>
<li><img src="/assets/images/Blog/screens/ios-shortcuts-nfc-tap-counter/2-preview-440w.webp" alt="미리보기: shortcuts://run-shortcut?name=NFC%20Tag%20Alert&input=text&text=log-entry%20049F50824F1390x000007"><p><strong>단축어가 받는 값.</strong> 입력 뒤에 태그 ID와 횟수가 붙어요.</p></li>
</ol>
</figure>

단축어를 소개하기 전에, 단축어가 실제로 받는 값이 뭔지 짧게 되짚어 볼게요. 어떻게 쓰는지와 직결되거든요.

탭 카운터 설정 화면에서 태그에 넣을 내용 종류를 골라요. URL, 이메일, SMS, 단축어 중 하나예요. 탭 카운터나 태그 ID 스위치(또는 둘 다)를 켜면 앱이 그 내용 안에 자리 표시 바이트를 넣고, 칩은 읽힐 때마다 그 자리를 최신 값으로 바꿔요. 태그 ID가 `049F50824F1390`, 횟수가 `000007`이라고 하면 네 가지 내용 종류는 이렇게 바뀌어요.

- **URL:** `https://nfc.cool/tap-counter/`에서 [`https://nfc.cool/tap-counter/?nfc=049F50824F1390x000007`](https://nfc.cool/tap-counter/?nfc=049F50824F1390x000007)로 바뀌어요
- **이메일 본문:** `Hi, here's my card.`에서 `Hi, here's my card. 049F50824F1390x000007`로 바뀌어요
- **SMS 본문:** `Order confirmed!`에서 `Order confirmed! 049F50824F1390x000007`로 바뀌어요
- **단축어 입력:** `log-entry`에서 `log-entry 049F50824F1390x000007`로 바뀌어요

위의 URL은 진짜로 작동해요. [탭 카운터 라이브 테스트 페이지](/ko/tap-counter/)는 자기 주소창에서 `?nfc=` 값을 바로 읽어요. 직접 자동화를 만들기 전에 값이 바뀌는 걸 보고 싶다면, 스위치 두 개를 다 켜고 `https://nfc.cool/tap-counter/`를 가리키는 태그를 쓴 다음 휴대폰을 대 보세요. 페이지가 방금 받은 태그 ID와 횟수를 보여 줘요.

내용 종류가 **단축어**면 NFC.cool은 `shortcuts://run-shortcut?name=Your%20Shortcut&input=text&text=<payload>`로 고른 단축어를 실행해요. 이때 텍스트에는 NFC 값이 이미 붙어 있어요. 단축어의 입력은 평범한 텍스트 문자열이에요. 할 일은 거기서 태그 ID와 횟수를 다시 꺼내는 것뿐이에요.

태그를 쓸 때 켠 스위치에 따라 전체 패턴(16진수 14자, `x`, 16진수 6자)이 올 수도 있고, 16진수 14자짜리 태그 ID만, 또는 16진수 6자짜리 횟수만 올 수도 있어요. 파서는 세 경우를 모두 처리해요.

---

## Parse NFC Tap Counter: 재사용할 수 있는 파서

[Parse NFC Tap Counter 설치하기](https://www.icloud.com/shortcuts/4c70ab3ade1a4398bb6a39edba94bf26)

이게 두뇌 역할을 하는 단축어예요. 화면에는 아무것도 띄우지 않고, 텍스트 입력 하나를 받아 사전을 돌려줘요. 일부러 이렇게 만들었어요. 화면이 없는 유틸리티 단축어는 직접 만드는 어떤 단축어에도 깔끔하게 끼워 넣을 수 있고, 사전은 다른 단축어에서 사전 값을 가져오는 동작(영문판의 **Get Dictionary Value**)으로 가장 쉽게 꺼내 쓸 수 있거든요.

사전에는 이런 값이 들어 있어요.

- `tagID`: 16진수 14자짜리 태그 ID. 스위치가 꺼져 있었다면 빈 문자열이에요.
- `count`: 10진수로 바꾼 스캔 횟수(`000007`은 `7`로, `00000A`는 `10`으로 나와요). 스위치가 꺼져 있었다면 비어 있어요.
- `countHex`: 원래의 16진수 6자 횟수. 그대로 쓰고 싶을 때를 위한 값이에요. 없으면 비어 있어요.
- `hasTagID`, `hasCount`: 분기에 쓰는 불리언 값이에요. 문자열을 직접 검사하지 않아도 “hasCount가 참이면” 같은 조건을 바로 쓸 수 있어요.
- `content`: NFC 값을 깔끔하게 떼어 낸 입력이에요. 태그가 값을 덧붙이기 전의 모습 그대로 나머지 단축어에 넘어가요. 입력이 `?nfc=...`가 붙은 URL이었다면 그 부분을 뺀 URL을, 태그 ID가 붙은 이메일 본문이었다면 그걸 뺀 본문을 돌려줘요.
- `raw`: 손대지 않은 원래 입력이에요. 기록해 두거나 예비로 쓰고 싶을 때를 위한 값이에요.

직접 만든 단축어에서 호출하는 방법은 동작 세 개면 돼요.

1. 단축어 입력을 텍스트로 받아요(NFC 값이 여기로 들어와요). 영문판에서는 **Receive Shortcut Input** 동작이에요.
2. **단축어 실행**으로 Parse NFC Tap Counter를 실행하고, 그 텍스트를 입력으로 넘기세요. 실행할 때 화면에 보이지 않도록 **Show When Run**(실행 시 표시) 옵션은 꺼 두세요.
3. 사전 값을 가져오는 동작(**Get Dictionary Value**)으로 `tagID`, `count`, `content` 등 필요한 키를 고르세요.

이게 끝이에요. 3단계부터는 값을 원하는 대로 쓰면 돼요. `hasTagID`로 분기하든, `count`를 메모에 기록하든, JSON으로 웹훅을 보내든 상관없어요. 파서는 결과를 어디에 쓸지 짐작하지 않아요. 바로 그래서 작고, 어디서든 다시 쓸 수 있어요.

횟수에 관해 하나 더. 사전 안의 `count`는 텍스트 문자열이 아니라 진짜 숫자라서, 다시 변환하지 않고 **계산** 동작이나 조건 비교(**If**)에 바로 넣을 수 있어요. 16진수를 10진수로 바꾸는 일은 이미 끝나 있어요.

---

## NFC Tag Alert: 데모

[NFC Tag Alert 설치하기](https://www.icloud.com/shortcuts/f78b78c917a2417385ae25711a3e877a)

알림을 실제로 쓸 생각이 전혀 없더라도 저라면 첫날 바로 설치할 데모예요. 텍스트로 단축어 입력을 받아 파서를 실행하고, **NFC Tag Scanned**라는 제목의 알림 하나에 두 줄을 보여 줘요.

```
Tag ID: 049F50824F1390
Scans: 7
```

이걸 먼저 설치하라고 하는 이유는, 카운터가 켜진 태그를 점검하는 가장 빠른 방법이기 때문이에요. NFC.cool Tools에서 내용 종류를 **단축어**로, 이름을 **NFC Tag Alert**으로 정하고, 탭 카운터와 태그 ID 스위치를 켜서 태그를 쓴 다음 휴대폰을 대 보세요. 실제 태그에서 나온 진짜 값이 알림으로 떠요.

알림에 예상한 값이 나오면 태그는 제 할 일을 하고 있는 거니까, 더 정교한 걸 만들러 넘어가면 돼요. 횟수가 틀리거나 태그 ID가 빠져 있다면, 직접 만든 단축어가 아니라 태그(또는 태그를 쓸 때 고른 스위치) 문제라는 걸 알 수 있어요. “이게 칩 탓이긴 한가?” 하는 디버깅 하나를 통째로 덜어 낼 수 있으니, 동작 다섯 개짜리 단축어 하나 설치할 가치는 충분해요.

파서를 제대로 호출하는 법이 헷갈릴 때도 이 단축어가 가장 작은 예제가 돼요. 열어서 동작 다섯 개를 살펴보고, 그 구조를 직접 만드는 단축어에 그대로 옮기세요.

---

## 직접 만든 단축어에 연결하기

태그 내용이 단축어로 들어오는 길은 두 가지예요. 파서는 둘 다 잘 처리해요.

**태그가 직접 실행하는 방식(단축어 내용).** 내용 종류를 **단축어**로 정하고, 이름으로 단축어를 고르고, 원하는 스위치를 켜서 태그를 쓰세요. 그때부터 태그를 읽을 때마다 NFC 값이 입력에 담긴 채로 단축어가 실행돼요. 단축어 안에서 그 입력으로 Parse NFC Tap Counter를 호출하면 `tagID`와 `count`를 바로 쓸 수 있어요.

**URL로 여는 방식(URL 내용).** 이쪽이 더 흔해요. 태그에는 URL이 들어 있고, 휴대폰을 대면 그 URL이 열리고, 횟수는 `?nfc=...`로 따라와요. 브라우저 대신(또는 브라우저와 함께) 단축어가 처리하게 하고 싶다면 그것도 돼요. Safari 웹 페이지를 입력으로 받는 단축어로 URL을 넘긴 다음, 그 URL로 Parse NFC Tap Counter를 실행하세요. 파서가 `?nfc=` 부분을 깔끔하게 떼어 내고, 남은 URL을 `content`로 돌려줘요. 그걸 브라우저든 API 호출이든, 평범한 URL이 필요한 곳 어디로든 넘기면 돼요.

“스캔할 때마다 Apple 메모의 메모 하나에 기록하기”를 동작 네 개로 만든 예예요.

1. 단축어 입력을 텍스트로 받아요(**Receive Shortcut Input**).
2. **단축어 실행**으로 Parse NFC Tap Counter를 실행하고, 입력을 텍스트로 넘겨요.
3. 사전 값을 가져오는 동작(**Get Dictionary Value**)을 세 번 연달아 써서 `tagID`, `count`, `content`를 꺼내요. 각각 변수에 저장하세요.
4. 메모에 내용을 덧붙이는 동작(**Append to Note**)으로 `[Current Date] tag=<tagID> count=<count> url=<content>` 같은 한 줄을 추가해요.

이제 태그가 직접 쓰는 스캔 기록이 계속 쌓여요. 백엔드도, 외부 분석 서비스도, 어디에도 계정이 필요 없어요.

---

## 응용해 볼 만한 아이디어

파서 덕분에 할 수 있게 되는 작은 것들을 적어 둘게요. 처음부터 고민하지 않아도 되도록요.

- **태그 ID로 분기하기.** 단축어 하나로 태그 여러 개를 다뤄요. 알고 있는 태그 ID마다 조건(**If**) 동작을 하나씩 추가하세요. 사무실 문 태그를 읽으면 알림을 끄고, 작업실 태그를 읽으면 집중 모드를 켜고, 주방 태그를 읽으면 타이머를 시작하는 식이에요. 태그 ID는 내용이 아니라 실물 태그를 구별하니까, 모든 태그에 같은 URL을 넣어도 태그마다 따로 반응할 수 있어요.
- **N번째 스캔에서 당첨자 뽑기.** `hasCount`와 비교를 함께 쓰세요. `count`가 100이면 확인 메시지를 보내고, 나머지 스캔은 평소대로 처리해요. 순서는 칩이 지켜 주고, 단축어는 그걸 읽기만 하면 돼요.
- **웹훅으로 보내기.** iOS 앱을 만들지 않고 서버에서 처리하고 싶다면 NFC.cool의 [웹훅 기능](/ko/features/webhooks/)과 함께 쓰세요. 풀어낸 값을 JSON으로 보내면 나머지는 서버가 맡아요. iOS 동작 두 개면 HTTP를 쓰는 무엇과든 태그를 연결할 수 있어요.
- **파일이나 메모에 기록하기.** 가장 단순한데 의외로 쓸모가 많아요. iCloud Drive의 파일 하나나 메모 하나에 `timestamp, tagID, count`를 계속 덧붙이면, 나중에 훑어보거나 그래프로 그려 볼 수 있는 스캔 기록이 생겨요. 인프라를 구축하지 않고 태그 하나의 참여도를 확인하기에 좋아요.

이걸로 멋진 걸 만드셨다면 정말 보고 싶어요.

---

## 감사 인사

두 단축어 모두 Federico Viticci가 만든 [Shortcuts Playground](https://github.com/viticci/shortcuts-playground-plugin)로 만들었어요. 자연어로 iOS 단축어를 만들어 주는 플러그인이에요. 정말 훌륭한 도구라서, 공개해 준 데 감사하고 싶어요. 이게 없었다면 두 단축어를 만드는 데 훨씬 오래 걸렸을 거예요.

---

## Android 사용자를 위한 짧은 안내

단축어는 Apple 앱이라 이 두 단축어는 iPhone에서만 돌아가요. 그래도 탭 카운터 기능 자체는 두 플랫폼에서 모두 작동해요. 값을 바꿔 넣는 일은 칩 안에서 일어나서, 어떤 휴대폰이 태그를 읽든 상관없거든요. Android에서도 URL, 이메일, SMS 내용은 iOS와 똑같이 동작해요. 비슷한 자동화를 만들고 싶다면 Tasker나 MacroDroid 같은 앱으로 `?nfc=...`가 붙은 URL을 받아, 그 앱의 문자열 처리 동작으로 값을 꺼내면 돼요. 전달되는 형식은 똑같아요.

---

## 직접 해 보세요

탭 카운터 기능이 내부에서 실제로 어떻게 돌아가는지 더 자세히 알고 싶다면 [지난 글](/ko/blog/count-nfc-tag-scans/)을 보세요. 자동화를 직접 만들기 전에 카운터가 켜진 태그가 작동하는 모습부터 보고 싶다면, [탭 카운터 라이브 데모](/ko/tap-counter/) 페이지가 자기 URL에서 `?nfc=` 값을 바로 읽어요. 그 페이지를 가리키는 태그를 쓰고 휴대폰을 대면 횟수와 태그 ID가 나타나요.

NFC 탭 카운터 기능은 NFC.cool Tools에 있어요. [iPhone](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-ios-shortcuts-nfc-tap-counter-ko&mt=8)과 [Android](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-ios-shortcuts-nfc-tap-counter-ko)에서 받을 수 있어요. 제가 NFC로 만든 도구 전체가 궁금하다면 [NFC 읽기 및 쓰기 기능](/ko/features/nfc-reader-writer/)을 둘러보세요.
