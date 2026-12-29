---
id: "nfc-reading-ipad-mac-2026-06"
title: "NFC.cool이 iPad와 Mac에서 NFC 태그를 읽는 방법"
date: "2026-06-18"
tags: ["announcements", "nfc-tags"]
summary: "iPad와 Mac에는 NFC 칩이 없어서, 저는 늘 NFC 태그를 읽을 수 없다고 말해 왔어요. 그런데 6.15.0 버전부터는 외장 USB 리더기로 그게 가능해졌어요. 어떻게 작동하는지, 어디서 시작됐는지 이야기할게요."
image: "/assets/images/Blog/covers/nfc-reading-ipad-mac.webp"
imageAlt: "저장된 NFC 메시지를 보여 주는 iPad와 MacBook, 그 사이의 USB NFC 리더기"
author: "Nicolo Stanciu"
metaTitle: "NFC.cool이 iPad와 Mac에서 NFC 태그를 읽는 방법"
metaDescription: "NFC 칩이 없는 iPad와 Mac도 NFC.cool 6.15.0부터는 외장 USB 리더기로 NFC 태그를 읽어요. 작동 방식을 정리했어요."
ogTitle: "이제 iPad와 Mac에서도 NFC 태그를 읽어요"
ogDescription: "iPad나 Mac에 NFC 칩이 없어도 외장 USB 리더기만 있으면 NFC.cool 6.15.0으로 태그를 읽고 써요. 솔직한 한계도 함께 정리했어요."
---
작년에 [PragmaConf 2025](https://pragmaconference.com)에 참석하러 볼로냐에 갔어요. 그 콘퍼런스는 처음이었는데, 알고 보니 마지막이기도 했어요. 주최 측이 더는 행사를 이어 갈 수 없게 돼서 제가 간 회차가 마지막 회차가 됐거든요. 지금도 조금 아쉬워요.

거기서 iOS와 NFC를 다루는 동료 개발자 [Alexander Manzer](https://www.linkedin.com/in/alexander-manzer)와 이야기를 나누게 됐어요. 그러다 대화가 제가 오래전에 “불가능”으로 분류해 둔 문제로 흘러갔어요. iPad로 NFC 태그를 읽는 문제였죠. iPad에는 NFC 칩이 없어서 저는 늘 안 된다고 말해 왔어요. 그런데 Alexander는 맞는 외장 리더기만 있으면 된다고 했고, 시작해 볼 수 있게 작은 코드 조각을 보내 주겠다고 했어요. 며칠 뒤 정말로 보내 줬어요. NFC.cool이 이제 iPad와 Mac에서 NFC 태그를 읽을 수 있는 건 그 코드 조각 덕분이에요.

---

## 안 된다고 말했었죠

5월에 [NFC.cool이 Mac에 나왔을 때](/ko/blog/nfc-cool-comes-to-mac/) Mac에서 안 되는 것만 따로 한 단락을 썼고, 그 맨 위에 NFC 읽기를 올렸어요. 이유는 간단했어요. Mac에도, iPad에도 NFC 칩이 없고, 그건 제가 어떤 소프트웨어 업데이트를 내도 고칠 수 없는 하드웨어의 한계라는 거였죠.

기기에 내장된 칩에 대해서는 지금도 맞는 말이에요. 제가 놓친 건, 꼭 내장 칩을 쓸 필요가 없다는 사실이었어요. 꽂아서 쓰면 되거든요.

---

## NFC 칩 없이 작동하는 원리

비결은 외장 USB NFC 리더기예요. iPad나 Mac에 연결하면 NFC.cool이 리더기와 직접 통신해요. 드라이버를 설치할 필요도 없어요. Apple이 iPadOS와 macOS에 이미 넣어 둔 스마트 카드 지원 기능으로 작동하기 때문에, USB-C 포트에 리더기를 꽂는 순간 앱이 알아채고 알아서 전환해요.

앱은 외장 리더기가 꽂혀 있으면 항상 그쪽을 먼저 써요. iPad나 Mac에서는 그 리더기가 유일한 NFC 하드웨어라서 고를 것도 없어요. iPhone에서는 앱이 대신 골라 줘요. 리더기를 꽂으면 NFC.cool이 리더기를 쓰고, 빼 두면 휴대폰에 내장된 NFC로 돌아가요. 설정을 바꿀 필요도, 모드를 고를 필요도 없어요. 앱이 어떤 하드웨어가 있는지 파악하고 그에 맞게 움직여요.

이 기능을 만들 때 기준으로 삼은 리더기이자 제가 실제로 테스트한 유일한 리더기는 HID OMNIKEY 5022 CL이에요. 다른 USB 리더기도 작동하고, 직접 써 본 사용자가 알려 준 몇 가지를 아래 목록에 정리했어요.

<figure class="phone-figure" data-layout="stage" data-device="ipad">
<figcaption>USB 리더기를 연결한 iPad</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/nfc-reading-ipad-mac/ipad-1-place-tag-600w.webp" alt="외장 USB NFC 리더기를 연결한 iPad의 NFC.cool: 리더기에 태그를 올려 두라는 안내"><p><strong>리더기를 꽂으세요.</strong> NFC.cool이 알아서 인식하고 태그를 기다려요.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-reading-ipad-mac/ipad-2-tag-read-600w.webp" alt="읽기를 마친 iPad의 NFC.cool: 초록색 체크 표시와 태그 읽음"><p><strong>태그를 올려 두세요.</strong> 무선 통신은 리더기가, 나머지는 iPad가 맡아요.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-reading-ipad-mac/ipad-3-record-600w.webp" alt="iPad에 표시된 태그의 전체 레코드: Anna Miller의 명함과 그 아래 원본 vCard"><p><strong>iPhone에서 보던 그대로.</strong> 같은 레코드, 같은 도구예요.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-reading-ipad-mac/ipad-4-sonicare-600w.webp" alt="iPad의 Sonicare 초기화: 80% 사용된 칫솔모와 타이머 재설정 버튼"><p><strong>어려운 작업까지.</strong> Sonicare 칫솔모를 읽고, 비밀번호로 보호된 카운터에 다시 쓰는 것도 돼요.</p></li>
</ol>
</figure>

---

## 작동하는 리더기

지금까지 NFC.cool과 함께 작동한다고 확인된 리더기는 이래요.

- **HID OMNIKEY 5022 CL:** 이 기능의 기준으로 삼아 처음부터 끝까지 테스트한 리더기([Amazon](https://amzn.to/3SNPi46))
- **HID OMNIKEY 5422:** 사용자가 작동을 확인
- **ACS ACR1552U-M1:** 사용자가 작동을 확인
- **ACS ACR1255U-J1:** 사용자가 작동을 확인

다른 리더기 가격을 비교해 보고 싶다면 [Amazon에서 외장 NFC 리더기를 검색한 결과](https://amzn.to/4xZVEwe)를 확인해 보세요.

메일을 보내 준 모든 분께 고마워요. 시중의 리더기를 전부 사 볼 수는 없어서, 첫 번째 모델을 빼면 모두 누군가 직접 사서 써 보고 시간을 내 알려 준 덕분에 목록에 올라 있어요. 여기 없는 리더기를 쓰고 있다면 작동했는지, 어디서 막혔는지 [알려 주세요](/ko/contact/). 이 글에 추가할게요.

위 링크는 Amazon 제휴 링크예요. 링크를 통해 구매하면 추가 비용 없이 제가 소액의 수수료를 받을 수 있어요.

---

## 리더기로 할 수 있는 것

<figure class="phone-figure" data-layout="float" data-device="mac">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-reading-ipad-mac/mac-1-my-messages-1280w.webp" alt="옆 책상에 외장 USB NFC 리더기를 둔 MacBook에 NFC.cool의 내 NFC 메시지가 표시된 모습"><p><strong>Mac에서도 돼요.</strong> Mac에 리더기를 꽂으면 읽은 태그가 모두 내 NFC 메시지에 쌓여요.</p></li>
</ol>
</figure>

iPhone에서 하던 일은 거의 다 돼요. 태그를 읽고 메모리 전체를 덤프하고, NDEF 메시지를 쓰고, 태그 여러 개를 차례로 읽거나 쓰는 일괄 작업도 돌릴 수 있어요. 태그 비밀번호 보호도 돼요. 3D 프린터 필라멘트 스풀 형식인 [OpenPrintTag](/ko/blog/openprinttag-read-write-nfc-spools-phone/)도 읽기와 쓰기 모두 지원해요. 그리고 네, [Philips Sonicare 칫솔모 초기화](/ko/blog/reset-sonicare-brush-head-nfc/)도 돼요.

그 마지막 기능이 가장 어려웠어요. Sonicare 칫솔모를 초기화하려면 태그에서 카운터를 읽은 다음, 비밀번호로 보호된 페이지에 다시 써야 해요. 그런데 태그는 바로 직전에 인증한 상태가 유지될 때만 그 쓰기를 받아들여요. 외장 리더기에서는 두 단계 사이에 연결이 닫히지 않도록, 리더기와의 세션 하나를 처음부터 끝까지 열어 둬야 했어요. 그게 버티기 시작하자 거기에 기대는 작업들, 즉 보호된 쓰기와 칫솔모 초기화가 휴대폰에서처럼 작동하기 시작했어요.

---

## 솔직한 한계

아직 안 되는 게 몇 가지 있어요. 나중에 알게 되는 것보다 미리 말하는 게 낫다고 생각해요.

- 제가 직접 테스트한 리더기는 OMNIKEY 5022 CL 하나뿐이에요. 위 목록의 나머지는 사용자 제보로 확인한 것이고, 목록 밖의 리더기는 검증되지 않았어요.
- MIFARE Classic 태그는 리더기로 읽기만 돼요. 읽을 수는 있지만 쓸 수는 없어요.

대부분의 사용 방식에는 문제가 되지 않지만 분명히 있는 한계예요. 저라면 리더기를 사기 전에 알고 싶었을 내용이에요.

---

## 고마워요, Alexander

이 기능이 어디서 왔는지는 분명히 해 두고 싶어요. 제가 혼자 앉아서 생각해 낸 게 아니에요. Alexander가 실마리를 건네줬고, 저는 그걸 잡아당겼을 뿐이에요. 그 코드를 나눠 줄 의무는 없었는데도 나눠 줘서 정말 고마워요. 그 뒤에 제가 이렇게까지 매달린 이유는 단순해요. NFC.cool이 NFC 태그를 실제로 읽을 수 있는 첫 번째 iPad 앱이 되길 바랐거든요. 정말 첫 번째인지는 몰라도, 여기까지 온 것만으로도 충분히 보람 있었어요.

iPad와 Mac에서의 NFC 태그 읽기는 NFC.cool 6.15.0에 들어가요. iPad나 Mac, 지원되는 리더기, 그리고 그동안 책상에서는 한 번도 읽지 못했던 태그가 있다면 이제 그냥 돼요.

리더기가 필요하다면 [Amazon](https://amzn.to/3SNPi46)에 HID OMNIKEY 5022 CL이 있어요. 링크를 누르면 사는 지역의 Amazon 스토어로 연결돼요. 이 링크도 제휴 링크라서 링크를 통해 구매하면 추가 비용 없이 제가 소액의 수수료를 받을 수 있고, 그 돈은 NFC.cool 개발에 보탬이 돼요.

[iPhone, iPad, Mac용 NFC.cool Tools 다운로드](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-reading-ipad-mac-ko&mt=8)

그리고 볼로냐의 마지막 PragmaConf에 함께 있었던 모든 분, 좋은 시간 보내게 해 줘서 고마워요. 한 번 더 열렸으면 좋겠어요.
