---
id: nfc-blog-015
title: "NFC로 Philips Sonicare 칫솔모 카운터 확인하고 초기화하는 법"
date: 2026-04-21
tags: ["nfc-tags", "guides", "automation"]
summary: "Sonicare 칫솔모에는 하나하나 NFC 칩이 들어 있어서 교체할 때까지 남은 시간을 세요. 칩이 실제로 무엇을 기록하는지, 그리고 NFC.cool Tools로 사용량을 확인하고 카운터를 초기화하는 법을 알려 드려요."
image: "/assets/images/Blog/covers/reset-sonicare-brush-head-nfc.webp"
imageAlt: "전동 칫솔과 칫솔모, 마모 정도와 초기화 버튼을 보여 주는 iPhone"
metaTitle: "NFC로 Philips Sonicare 칫솔모 카운터 확인과 초기화(2026)"
metaDescription: "Sonicare 칫솔모 속 NFC 칩은 양치 시간을 기록해요. NFC.cool Tools로 남은 수명을 확인하고 카운터를 초기화하세요."
ogTitle: "Sonicare 칫솔모 카운터 확인하고 초기화하는 법"
ogDescription: "Sonicare 칫솔모마다 교체 시점을 세는 NFC 칩이 들어 있어요. 사용 기록을 확인하고, 원하면 타이머를 초기화하세요."
---

전동 칫솔이 여러분을 감시하고 있어요.

섬뜩한 감시 얘기는 아니에요. “칫솔모에 작은 NFC 칩을 넣어서 새 칫솔모를 사라고 잔소리하게 만들자” 쪽에 가까워요. Philips Sonicare 교체용 칫솔모에는 하나하나 플라스틱 안에 NTAG213이 들어 있어요. 이 칩이 양치한 시간을 기록하다가, 석 달이 다 됐다고 판단하면 손잡이에 경고등을 깜빡이라고 알려요.

쓸데없이 인터넷에 연결된 물건을 비꼬는 말, “Internet of Shit”의 세계에 오신 걸 환영해요.

문제는 석 달이 권장 사항일 뿐, 의학적 사실이 아니라는 거예요. 칫솔모가 닳는 정도는 얼마나 세게 닦는지, 어떤 치약을 쓰는지, 얼마나 자주 닦는지에 따라 달라요. 칩은 칫솔모 상태를 재지 않아요. 그냥 초를 셀 뿐이에요. 살살 닦고 순한 치약을 쓰는 사람이라면 석 달이 지나도 칫솔모가 멀쩡할 수 있어요. 타이머는 그걸 모르고, 신경 쓰지도 않아요.

이제 NFC.cool Tools로 그 칩을 읽어서 칫솔모 수명을 얼마나 썼는지 정확히 확인하고, 아직 쓸 만하다고 판단되면 타이머를 초기화할 수 있어요. 어떻게 작동하는지 설명할게요.

---

## 칩에 실제로 들어 있는 것

이건 제가 직접 분석한 게 아니에요. Cyrill Künzi가 [프로토콜을 뜯어봤고](https://kuenzi.dev/toothbrush/), mbirth가 [바이트 하나하나를 정리했어요](https://blog.mbirth.uk/2026/03/29/sonicare-brush-head-nfc-data.html). 아래 내용은 모두 두 사람이 밝혀낸 거예요. 칫솔모 속 NTAG213에는 이런 정보가 저장돼 있어요.

- **칫솔모 종류와 색상:** 페이지 `0x1F`의 1바이트가 모델(Premium All-in-One, Gum Care, DiamondClean 등)과 색상을 나타내요([mbirth의 메모리 맵](https://blog.mbirth.uk/2026/03/29/sonicare-brush-head-nfc-data.html)에는 알려진 종류 22가지가 정리돼 있어요)
- **목표 수명:** `0x21`에 있고, 보통 `0x5460` = 21,600초예요. 2분 양치 180번, 하루 두 번 쓰면 석 달이에요
- **제조 코드:** `0x21~0x23`에 생산 날짜와 라인이 `241206 31K` 같은 ASCII 문자로 들어 있어요(2024년 12월 6일, 31K 라인에서 생산). 칫솔모 대에도 인쇄돼 있어요
- **누적 사용 시간:** 페이지 `0x24`의 처음 2바이트에 칫솔모를 쓴 총 시간이 16비트 값으로 초 단위로 저장돼요. `0xFFFF`(65,535초, 쉬지 않고 닦으면 약 18시간)에 이르면 카운터가 멈춰요. 새 칫솔모는 `00:00:02:00`에서 시작해요. 처음 2바이트는 0(사용 기록 없음)이고, 마지막 2바이트의 의미는 아직 밝혀지지 않았어요
- **마지막 강도와 모드:** 역시 `0x24`에 있어요. 강도는 Low/Med/High, 모드는 Clean/White+/Gum Health/Deep Clean+예요
- **URL:** `philips.com/nfcbrushheadtap`을 가리켜요. 일반 NFC 리더기로 칫솔모를 읽으면 이 주소가 열려요

누적 시간이 목표(21,600초)를 넘으면 손잡이의 주황색 LED가 깜빡여요. 칫솔모가 아니라 칩이 말하는 거예요.

---

## 초기화하고 싶은 이유

석 달 교체 주기는 Philips의 권장 사항이지, 칫솔모 마모를 과학적으로 잰 결과가 아니에요. 칩은 칫솔모가 얼마나 벌어졌는지가 아니라 초를 셀 뿐이에요. 카운트다운 타이머를 따르는 대신 칫솔모를 직접 보고 판단하고 싶다면 카운터를 초기화하면 돼요.

여행용과 집용처럼 칫솔모 여러 개를 번갈아 쓰면서 직접 관리하고 싶을 때도 초기화가 쓸모 있어요.

---

## 비밀번호는 어떻게 작동할까요

NTAG213은 비밀번호로 보호돼 있어요. 칫솔모마다 고유한 4바이트 비밀번호가 있고, 칫솔 손잡이는 태그에 쓸 때마다 이 비밀번호로 인증해요.

비밀번호는 두 가지 값으로 계산돼요. 태그의 7바이트 UID, 그리고 태그에 저장된(칫솔모 대에도 인쇄된) 제조 코드예요. Cyrill Künzi가 처음에 SDR(소프트웨어 정의 라디오)로 비밀번호가 오가는 신호를 엿들었고, 그 뒤 [Aaron Christophel](https://gist.github.com/atc1441/41af75048e4c22af1f5f0d4c1d94bb56)이 Sonicare 펌웨어를 분석해서 알고리즘을 알아냈어요.

**중요:** NTAG213은 **비밀번호가 세 번 틀리면** 영구적으로 잠겨요. 칩이 영원히 읽기 전용이 되고, 칫솔조차 더는 쓸 수 없어요. 추측해서 넣지 마세요.

---

## NFC.cool Tools로 확인하고 초기화하는 법

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/reset-sonicare-brush-head-nfc/1-read-440w.webp" alt="칫솔모를 iPhone에 갖다 대라고 안내하는 NFC.cool Tools의 Sonicare 초기화 화면"><p><strong>칫솔모 읽기.</strong> NFC 읽기를 탭하고 칫솔모를 iPhone에 갖다 대세요.</p></li>
<li><img src="/assets/images/Blog/screens/reset-sonicare-brush-head-nfc/2-stats-440w.webp" alt="80% 사용된 Sonicare 칫솔모: 4시간 50분 사용, 1시간 10분 남음"><p><strong>사용 기록 확인.</strong> 칫솔모 수명을 얼마나 썼는지 보여 줘요.</p></li>
<li><img src="/assets/images/Blog/screens/reset-sonicare-brush-head-nfc/3-reset-440w.webp" alt="초기화 후 다시 0% 사용으로 돌아간 같은 칫솔모"><p><strong>초기화.</strong> 칫솔모가 아직 괜찮다면 0으로 되돌리세요.</p></li>
</ol>
</figure>

NFC.cool Tools가 태그 읽기, 비밀번호 계산, 사용 기록 표시까지 전부 처리해요. 16진수 명령도, 웹 계산기도, SDR도 필요 없어요.

1. iPhone에서 **NFC.cool Tools**를 여세요
2. **칫솔모 초기화**로 들어가세요
3. **NFC 읽기**를 탭하고 칫솔모를 휴대폰에 갖다 대세요
4. 칫솔모 수명을 얼마나 썼는지 **퍼센트 게이지**로 보여 주고, 그 아래에 사용한 시간과 남은 시간이 나와요
5. **타이머 재설정**을 탭하면 사용 카운터가 0으로 돌아가요. 다른 칫솔모를 읽어도 돼요

[iPhone](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-reset-sonicare-brush-head-nfc-ko&mt=8)과 [Android](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-reset-sonicare-brush-head-nfc-ko)에서 지금 바로 쓸 수 있어요.

---

## 초기화하면 실제로 일어나는 일

초기화하면 페이지 `0x24`에 `00:00:02:00`을 써요. 새 칫솔모가 출고될 때와 같은 값이에요. 바뀌는 건 처음 2바이트(사용 카운터)뿐이고, 0으로 돌아가요. 마지막 2바이트는 의미가 밝혀지지 않았기 때문에 앱이 그대로 둬요.

칫솔은 다시 0부터 세기 시작하고, 석 달이 지나면 주황색 불이 다시 들어와요. 그때 칫솔모를 보고 직접 판단하면 돼요.

---

## 더 큰 그림: 일상 속 물건에 들어간 NFC

다음 구매까지 남은 시간을 세는 NFC 칩이 든 칫솔모라니, “Internet of Shit”의 끝판왕이에요. 저는 NFC가 정말 쓸모 있다고 생각해서 이 일을 하고 있지만, 더 사게 만들려고 일회용 플라스틱에 NFC를 심는 건… 글쎄요.

같은 NTAG213 칩은 소비자에게 정말 도움이 되는 곳에도 쓰여요. 정품 인증, 출입 통제, 그리고 곧 시행될 EU 디지털 제품 여권이 그래요. 이 제도가 시행되면 소비자 제품에 NFC 태그가 붙어서, 무엇을 사는지, 어디서 왔는지 확인할 수 있게 돼요. NFC가 소비자를 거스르는 게 아니라 소비자*를 위해* 쓰이는 경우죠.

NFC.cool Tools는 이 모든 태그를 읽고 써요. Sonicare 기능은 주변 태그에 무엇이 들어 있는지 이해하고, 그 정보로 무엇을 할지 직접 정하는 한 가지 예일 뿐이에요.

---

## 더 읽어 보기

- [Cyrill Künzi의 원조 리버스 엔지니어링 글](https://kuenzi.dev/toothbrush/): SDR 신호 분석, 비밀번호 추출, 그리고 Sonicare NFC 프로토콜을 처음으로 자세히 분석한 글
- [Aaron Christophel의 비밀번호 생성기](https://gist.github.com/atc1441/41af75048e4c22af1f5f0d4c1d94bb56): Sonicare 펌웨어에서 뽑아낸 알고리즘
- [mbirth의 NTAG213 메모리 맵](https://blog.mbirth.uk/2026/03/29/sonicare-brush-head-nfc-data.html): 칩의 바이트 하나하나를 자세히 정리한 문서

*확인해 볼 Sonicare 칫솔모가 있나요? [iPhone용](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-reset-sonicare-brush-head-nfc-ko&mt=8)이나 [Android용 NFC.cool Tools](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-reset-sonicare-brush-head-nfc-ko)를 받아서 칫솔이 그동안 무엇을 기록해 왔는지 확인해 보세요.*
