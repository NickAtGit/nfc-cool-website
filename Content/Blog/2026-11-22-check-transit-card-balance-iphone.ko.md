---
id: "check-transit-card-balance-iphone-2026-11"
title: "iPhone으로 교통카드와 IC 카드 잔액 확인하는 법: Suica, Octopus, T-money 등"
date: "2026-11-22"
tags: ["guides", "iphone", "privacy"]
summary: "Suica, Octopus, T-money 같은 IC 카드, 교통카드, 전자화폐 카드를 iPhone에 갖다 대면 NFC.cool이 잔액과 최근 이용 내역을 보여 줘요. 앱이 읽을 수 있는 카드 전체 목록, 은행 카드에서 드러나는 정보, 그리고 누구든 내 카드에서 읽어 낼 수 있는 정보를 정리했어요."
author: "Nicolo Stanciu"
image: "/assets/images/Blog/check-transit-card-balance-iphone-v4.webp"
imageAlt: "초록색 IC 카드를 갖다 댄 iPhone에 교통카드 잔액과 그래프가 표시되고, 앞쪽에 교통카드 두 장이 더 놓여 있는 모습"
metaTitle: "iPhone으로 교통카드와 IC 카드 잔액 확인: Suica 외"
metaDescription: "Suica, PASMO, Octopus, T-money, Clipper, Opal 등 IC 카드, 교통카드, 전자화폐 카드의 잔액과 이용 내역을 iPhone으로 확인하세요."
ogTitle: "iPhone으로 교통카드와 IC 카드 잔액 확인하기"
ogDescription: "Suica, Octopus, T-money, Navigo, Clipper 등 수많은 IC 카드: iPhone에 갖다 대고 잔액, 이용 내역, 그리고 누구나 읽을 수 있는 정보를 확인하세요."
---
몇 년 동안 받은편지함에 같은 종류의 이메일이 계속 들어왔어요. 언어는 열두 가지쯤, 카드 이름도 열두 가지쯤 됐죠. “앱이 제 전자화폐 카드를 못 읽어요.” “IC 카드가 안 보여요.” “지하철 승차권을 휴대폰에 갖다 댔는데 아무 일도 안 일어났어요.”

맞는 말이었어요. NFC.cool은 칩을 찾아서 [ID와 칩 종류를 보여 준](/ko/features/nfc-reader-writer/) 다음 거기서 멈췄거든요. 돈이 든 카드를 들고 있는 사람에게는 앱이 포기한 것처럼 보였을 거예요. 원하는 잔액이 바로 그 카드 안에 있으니까요.

[NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-check-transit-card-balance-iphone-ko&mt=8) 7.4.0이 그 받은편지함에 대한 제 답이에요. 교통카드, 전자화폐 카드, 은행 카드를 iPhone에 갖다 대면, 이제 앱이 잔액과 최근 이용 내역을 보여 주고, 그만큼 흥미로운 것도 하나 더 보여 줘요. 다른 사람이 그 카드에서 읽어 낼 수 있는 모든 정보예요. iPhone에서 먼저 시작하고, [Android용 NFC.cool Tools](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-check-transit-card-balance-iphone-ko)에도 같은 카드 읽기 기능이 곧 들어가요.

---

## “NFC 카드”가 다 같은 카드는 아니에요

이 카드는 모두 [NFC로 휴대폰과 통신해요](/ko/blog/nfc-on-iphones-insider-look/). 공통점은 거기까지예요.

저는 이렇게 생각해요. NFC는 현관문일 뿐이에요. 그 뒤로는 카드마다 다른 건물이 있고, 건물마다 평면도도 잠긴 방도 다 달라요. 일본 카드는 Sony의 **FeliCa**로 돌아가요. 유럽 교통카드는 상당수가 **Calypso**를 써요. 샌프란시스코, 시드니, 헬싱키는 [**MIFARE DESFire**](/ko/blog/ultimate-nfc-tag-guide/#mifare-classic-plus-desfire-출입-통제-제품군)를 쓰는데, 도시마다 안의 구조가 달라요. 은행 카드는 **EMV**로 말해요. 마트 계산대 단말기가 쓰는 바로 그 표준이에요.

그리고 건물 안에서 어느 방을 열어 둘지는 운영사가 정해요. 잔액과 최근 이용 내역 20건을 누구나 들어올 수 있는 곳에 두는 운영사도 있어요. 반대로 모든 문을 잠그고, 자기네 개찰구와 발매기에만 열쇠를 주는 곳도 있어요. 어떤 앱도 그 벽은 넘지 못하고, NFC.cool도 넘으려 하지 않아요. 모든 읽기는 읽기 전용이고, 키를 쓰지 않으며, 카드에 아무것도 쓰지 않아요.

그래서 이 기능 뒤의 진짜 작업은 카드 시스템마다 평면도를 하나씩 익히는 일이었어요.

---

## NFC.cool이 읽을 수 있는 IC 카드와 교통카드

지금 앱이 읽을 수 있는 카드는 다음과 같아요. 그 전에 솔직하게 하나 말씀드릴게요. 제 지갑에 있던 카드는 전부 시험해 봤어요. 네덜란드의 일회용 종이 OV-chipkaart 승차권과 제 은행 카드까지요. 하지만 세상에는 어느 지갑에 든 것보다 훨씬 많은 카드가 있어서, 아래 목록의 리더 대부분은 제가 직접 들고 시험한 카드가 아니라 카드 시스템의 구조를 바탕으로 만들었어요. 카드가 잘못 읽히거나 아예 안 읽힌다면 꼭 알려 주세요. 방법은 아래에 적어 뒀어요.

<figure class="phone-figure" data-layout="stage">
<figcaption>NFC.cool이 카드에서 보여 주는 정보</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/check-transit-card-balance-iphone/1-suica-balance-440w.webp" alt="NFC.cool에서 연 Suica 카드: 잔액 ¥2,140이 적힌 초록색 카드 면, 그 아래 잔액 그래프와 첫 이용 및 결제 내역"><p><strong>잔액.</strong> 맨 위에 카드 잔액이 있고, 최근 이용에 따라 잔액이 어떻게 바뀌었는지 보여 줘요.</p></li>
<li><img src="/assets/images/Blog/screens/check-transit-card-balance-iphone/2-tmoney-trips-440w.webp" alt="NFC.cool에서 연 T-money 카드: 잔액 ₩12,350과 날짜, 시각, 금액, 결제 후 잔액이 적힌 결제 목록"><p><strong>이용과 결제 내역.</strong> 카드에 남은 기록을 하나하나, 그 뒤의 잔액과 함께 보여 줘요.</p></li>
<li><img src="/assets/images/Blog/screens/check-transit-card-balance-iphone/3-locked-card-440w.webp" alt="NFC.cool에서 연 MIFARE DESFire 교통카드: 칩 종류와 일련번호는 읽히고, 이용 내역, 잔액, 정기권은 읽을 수 없음으로 표시돼요"><p><strong>잠긴 카드.</strong> 운영사가 잠가 둔 카드라면 무엇이 닫혀 있는지 앱이 알려 줘요.</p></li>
</ol>
</figure>

### 잔액과 최근 이용 내역

- **일본:** Suica, PASMO, ICOCA, Kitaca, manaca, nimoca, PiTaPa, TOICA, Hayakaken. 최근 이용 내역을 최대 20건까지 보여 주고, 앱이 아는 역이라면 역 이름도 함께 보여 줘요. Rakuten Edy, nanaco, WAON도 잔액과 내역을 보여 줘요.
- **한국:** T-money와 Cashbee. 최근 이용 내역과 카드 발급일, 만료일을 보여 줘요.
- **중국과 홍콩:** 선전퉁(Shenzhen Tong), 우한퉁(Wuhan Tong), City Union 카드(상하이 카드라면 Shanghai Public Transport로 표시돼요), T-Union. 최근 이용 내역과 유효 기간을 보여 줘요. 홍콩의 Octopus는 잔액을 보여 줘요.
- **인도네시아:** Mandiri e-money, BCA Flazz, BNI TapCash, MegaCash, KRL Kartu Multi Trip은 내역까지 보여 줘요. JakCard와 MRT Jakarta 카드는 잔액을 보여 줘요.
- **호주와 뉴질랜드:** 시드니의 Opal은 잔액과 마지막 이용을 보여 줘요. 웰링턴의 Snapper는 T-money와 같은 시스템으로 돌아가고, NZ$로 표시돼요.
- **미국:** 샌프란시스코의 Clipper와 시애틀의 ORCA.
- **핀란드:** HSL, Waltti, 탐페레 카드.
- **이스라엘:** Rav-Kav. 충전 금액, 정기권, 이용 내역을 보여 줘요.

### 잔액 없이 정기권과 이용 내역만

유럽 카드는 잔액이 아예 없는 경우가 많아요. 대신 정기권을 담고 있죠. 파리의 Navigo와 다른 프랑스 Calypso 카드(Pass Pass, KorriGo, OùRA 등), 브뤼셀의 MOBIB, 몬트리올의 Opus, Venezia Unica, Lisboa Viva는 카드에 든 정기권과 최근 이용 내역을 보여 줘요. 애들레이드의 metroCARD와 아부다비의 Hafilat도 마찬가지예요. 잔액이 운영사의 키 뒤에 있기 때문이에요.

### 종이 승차권과 일회용 승차권

얇은 종이 승차권에도 칩이 있어요. NFC.cool은 시카고의 Ventra, 밴쿠버의 Compass 승차권, 모스크바의 Troika, Clipper 종이 승차권, HSL, 탐페레, 베네치아, 피사 승차권, OV-chipkaart 종이 승차권, 토리노의 GTT 승차권을 읽어요. 승차권 종류, 발권 시각, 개표 시각을 볼 수 있어요.

### 운영사가 잠가 둔 카드

모든 걸 잠가 두는 운영사도 있어요. 런던의 Oyster, 더블린의 Leap, 방콕의 Rabbit 카드는 NFC.cool이 어떤 카드인지만 알려 줄 수 있어요. 그 밖에는 열려 있는 게 없거든요. 멜버른의 Myki나 토론토의 PRESTO처럼 카드 번호만 내주고 나머지는 잠가 두는 카드도 있어요. 업데이트로 바뀔 수 있는 부분이 아니에요. 시스템이 원래 그렇게 만들어져 있어요.

### 외장 리더기가 필요한 카드

iPhone이 아예 앱에 넘겨주지 않는 카드도 있어요. 싱가포르의 EZ-Link와 NETS FlashPay, 베이징의 Yikatong이 그래요. [외장 USB NFC 리더기](/ko/affiliate-links/#usb-nfc-reader)를 연결하면 NFC.cool이 잔액과 내역까지 읽어요. 이런 리더기가 어떻게 작동하는지는 [iPad와 Mac에서 NFC 태그 읽기](/ko/blog/nfc-reading-ipad-mac/) 글에 적어 뒀어요.

---

## 은행 카드: 보이는 것과 절대 보이지 않는 것

은행 카드라면 다들 불안해하죠. 그럴 만해요.

iPhone에서 NFC.cool은 Visa인지 Mastercard인지 결제 네트워크만 보여 주고, 그 이상은 보여 주지 않아요. [Apple은 iPhone에서 제 앱 같은 앱이 은행 카드의 결제 데이터를 읽지 못하게 해요](https://developer.apple.com/documentation/corenfc/nfctagreadersession). 이 기술을 매일 다루는 입장에서 저는 그게 옳은 결정이라고 생각해요.

외장 USB 리더기를 쓰면 더 많이 보여요. 결제 네트워크, 앞 6자리와 뒤 4자리만 남기고 가린 카드 번호, 유효 기간, 발급 국가, 통화예요. NFC.cool이 어떤 기기에서도 절대 읽지 않는 건 이름이고, 보안 코드와 PIN은 아예 읽을 수가 없어요. 칩에 복사할 만한 정보가 왜 없는지는 [NFC 태그 가이드](/ko/blog/ultimate-nfc-tag-guide/#nfc-앱으로-은행-카드나-여권을-읽을-수-있나요)에서 설명했어요.

---

## 낯선 사람의 휴대폰이 내 카드에서 읽어 낼 수 있는 것

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/check-transit-card-balance-iphone/anyone-can-read-440w.webp" alt="NFC.cool에서 연 Suica 카드의 누구나 읽을 수 있는 정보 섹션: 잔액과 최근 이용 및 결제 내역 6건은 키 없이 어떤 휴대폰으로든 읽을 수 있어요"><p><strong>누구나 읽을 수 있는 정보.</strong> Suica라면 잔액과 최근 이용 내역을 키 없이 읽을 수 있어요.</p></li>
</ol>
</figure>

제가 가장 흥미롭게 보는 부분이고, 저라면 제일 먼저 확인할 부분이에요.

NFC.cool은 읽는 모든 정보를 키 없이 읽어요. 그러니까 어떤 휴대폰이든 카드에 갖다 대면 똑같은 정보를 읽을 수 있다는 뜻이에요. 여권은 정반대예요. 여권 칩은 사진이 있는 면에 인쇄된 키를 주기 전까지 아무 말도 하지 않아요. [휴대폰으로 여권 읽기](/ko/blog/read-passport-nfc-chip/)가 바로 그렇게 작동해요. 그래서 카드 화면마다 **누구나 읽을 수 있는 정보** 섹션이 있고, 이번 읽기에서 나온 정보를 정확히 보여 줘요. 잔액, 날짜와 역이 적힌 이용 내역, 카드 번호 등 카드가 내준 건 무엇이든요.

Suica라면 역 이름이 적힌 이용 내역 20건이 나올 수 있어요. Navigo라면 정기권과 최근 이용 내역이, Oyster라면 거의 아무것도 나오지 않아요. NFC는 몇 센티미터 안에서만 작동하니까 지하철 건너편에서 누가 카드를 읽을 수는 없어요. 그래도 주머니 속 카드가 어떤 종류인지는 알아 둘 만해요.

이 모든 과정에서 iPhone 밖으로 나가는 건 아무것도 없어요. 읽기는 카드와 휴대폰 사이에서만 일어나요.

---

## 시간에 따른 카드 기록

읽은 카드는 모두 스캔 목록에 저장되고, “Suica • ¥1,234” 같은 짧은 요약이 붙어서 다시 찾기 쉬워요. 나중에 열면 그때의 카드 모습과 함께 **지난 스캔 이후** 항목이 보여요. 같은 카드를 지난번에 읽은 뒤로 잔액이 얼마나 바뀌었는지 알려 줘요. 지난번에 충전한 돈이 어디로 갔는지 궁금했던 적이 있다면 편할 거예요.

---

## iPhone으로 카드 잔액 확인하는 법

1. [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-check-transit-card-balance-iphone-ko&mt=8)를 열고 **NFC 읽기**를 탭하세요.
2. 카드를 iPhone 윗부분에 평평하게 대고, 시트에 **카드 읽음**이 뜰 때까지 움직이지 마세요.
3. 카드가 전용 화면으로 열려요. 맨 위에 잔액이, 아래에 세부 정보가 있어요.

카드 종류를 먼저 고를 필요는 없어요. 어떤 카드인지는 앱이 알아서 알아내요.

---

## 목록에 카드가 없나요? 저에게 보내 주세요

이제 여러분이 도와주실 차례예요. NFC.cool이 칩은 알아보지만 전부 읽지는 못하면, 카드 화면에 **이 카드를 읽을 수 있도록 도와주세요** 섹션이 나와요. 잔액은 읽었는데 뭔가 이상해 보인다면, 같은 섹션이 이번에는 **문제가 있나요?** 하고 물어요.

**읽기 정보 보내기**를 탭하고 카드 이름과 국가를 입력하세요. 잔액이 나왔다면 맞는지도 알려 주세요. 보내기 전에 **데이터 보기**를 탭하면 무엇이 전송되는지 정확히 확인할 수 있어요. 읽는 동안 카드가 보낸 응답, 칩 종류, 기기와 앱 버전, 국가예요. 이름이나 계정은 들어가지 않고, 카드 일련번호와 앱이 알아본 카드 번호는 가려져요. 다만 앱이 아직 모르는 카드라면 앱이 알아보지 못하는 정보가 들어 있을 수도 있어요. 그래서 먼저 확인할 수 있게 해 둔 거예요. 전송이 안 되면 대신 이메일로 보내 주셔도 돼요.

보내 주시는 기록 하나하나가 저에게 없는 카드이고, 제가 가 본 적 없는 도시의 카드인 경우도 많아요. 다음 카드를 지원하게 되는 게 바로 그 기록 덕분이에요. 그러니 NFC.cool이 카드를 못 읽는다고 제게 메일을 보낸 적이 있다면, [앱을 업데이트](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-check-transit-card-balance-iphone-ko&mt=8)하고 다시 시도해 보세요. 그래도 안 된다면, 이제는 고치는 데 필요한 정보를 그대로 보내 주는 버튼이 있어요.

[iPhone용 NFC.cool Tools 다운로드](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-check-transit-card-balance-iphone-ko&mt=8) · [Android](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-check-transit-card-balance-iphone-ko)(곧 출시)
