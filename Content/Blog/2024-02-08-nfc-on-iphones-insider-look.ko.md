---
id: nfc-blog-020
title: "iPhone NFC 깊이 들여다보기: 개발자가 본 작동 원리"
date: 2024-02-08
tags: ["nfc-tags", "iphone"]
summary: "iPhone에서 NFC가 실제로 어떻게 작동하는지, Apple Pay의 보안 요소부터 Core NFC 태그 읽기까지 살펴봐요. 프로토콜, iOS의 역사, 그리고 짧은 인식 거리가 한계가 아니라 장점인 이유도요."
metaTitle: "iPhone에서 NFC는 어떻게 작동할까: 개발자의 시선"
metaDescription: "iPhone NFC를 쉽게 풀어 봤어요. 프로토콜 원리, Apple Pay 보안 요소, Core NFC 태그 읽기, 짧은 거리가 보안 장치인 이유까지."
ogTitle: "iPhone NFC 깊이 들여다보기: 개발자가 본 작동 원리"
ogDescription: "iPhone에서 NFC가 실제로 작동하는 방식. 프로토콜, 보안 요소, Core NFC 태그 읽기, 그리고 iOS의 역사."
image: "/assets/images/Blog/covers/nfc-on-iphones-insider-look.webp"
imageAlt: "위쪽 가장자리의 NFC 코일이 빛나는 분해된 iPhone과 태그에서 읽은 연락처를 보여 주는 iPhone"
---
매일 쓰는 기술 중에는 눈에 띄지 않게 뒤로 숨어 버리는 것이 많아요. 결제하고, 잠금을 풀고, 스캔하고, 공유하면서 그 밑에 있는 프로토콜은 생각해 본 적이 없죠. NFC도 그렇게 조용히 일하는 배관 같은 기술이에요. 저는 NFC 태그를 읽고 쓰는 앱 NFC.cool을 몇 년째 만들면서 대부분의 사람보다 그 배관 속에서 훨씬 오래 지냈어요. 그래서 궁금해하는 친구에게 설명하듯, iPhone에서 NFC가 실제로 어떻게 작동하는지 풀어 볼게요.

---

## NFC가 정확히 뭔가요

**NFC**(Near Field Communication, 근거리 무선 통신)는 짧은 거리에서 쓰는 무선 프로토콜이에요. 두 기기가 4cm 정도 안으로 가까워지면 데이터를 주고받을 수 있어요. 저는 Bluetooth나 Wi-Fi의 단순하고 거리가 훨씬 짧은 사촌쯤으로 생각해요.

처음엔 이 짧은 거리 때문에 다들 헷갈려하지만, 사실 한계가 아니에요. 그게 바로 보안 모델이에요. 저도 이걸 깨닫고 나서야 NFC의 여러 설계가 이해되기 시작했어요. 방 건너편에서 실수로 결제 단말기에 결제될 일이 없고, 악의적인 리더기가 멀리서 몰래 지갑 속 데이터를 빼 갈 수도 없어요. NFC가 처음이라면 이 글보다 더 기초부터 다룬 [NFC 태그 입문 가이드](/ko/blog/nfc-tags-beginners-guide/)를 먼저 읽어 보세요.

---

## iPhone NFC의 짧은 역사

Apple은 2014년 iPhone 6과 6 Plus에 처음 NFC 하드웨어를 넣었지만, 그 칩은 Apple Pay 전용으로 잠겨 있었어요. 다른 앱은 NFC 태그를 전혀 읽을 수 없었죠. 나중에 NFC 앱을 만들게 된 사람으로서, 그 몇 년은 지켜보기 답답한 시간이었어요.

이 상황은 **iOS 11**(2017년)에서 바뀌었어요. **Core NFC** 프레임워크가 나오면서 마침내 저 같은 개발자도 NDEF 태그를 읽을 수 있게 됐어요. Apple은 그 뒤로도 문을 점점 더 넓게 열었어요. iOS 13에서는 쓰기를 지원하기 시작했고, iPhone XS 이후 모델에서는 백그라운드에서 늘 태그를 읽을 수 있게 됐어요. 이제 요즘 iPhone이라면 아무것도 열지 않고 태그에 갖다 대기만 하면 돼요. 운영체제가 태그를 알아보고 알맞은 동작을 제안해 줘요.

---

## NFC는 데이터를 어떻게 주고받을까요

NFC 기기는 한 번 통신할 때마다 둘 중 한 역할을 맡아요. 전원이 있고 자기장을 만드는 **능동형**, 배터리 없이 그 자기장에서 전력을 얻는 **수동형**이에요. 누가 NFC 작동 원리를 물으면 제가 매번 돌아가는 핵심이 바로 이거예요.

Apple Pay로 결제할 때는 결제 단말기가 능동형 리더기예요. 단말기가 13.56MHz 무선 자기장을 만들어요. iPhone은 그 자기장 안에서 비접촉 카드처럼 행동하면서(카드 에뮬레이션) 자신을 알리고, 단말기와 소량의 암호화 데이터를 주고받아요. 카드 정보는 **보안 요소(Secure Element)**, 즉 휴대폰 안에 하드웨어로 격리된 전용 칩 밖으로 절대 나가지 않아요. 밖으로 나가는 건 일회용 토큰이에요.

포스터에 붙은 NFC 스티커에 휴대폰을 갖다 대면 역할이 뒤바뀌어요. 포스터의 태그는 배터리가 없는 수동형이에요. 이번엔 iPhone이 리더기가 돼서 태그에 전력을 공급하고, 태그는 저장된 NDEF 레코드로 응답해요. 그러면 iOS가 무엇을 할지 정해요(URL 열기, 앱 실행, 연락처 카드 보여 주기, 단축어 실행). 이 두 번째, 태그 쪽 이야기가 NFC.cool이 사는 곳이에요. 아무것도 설치하지 않고 직접 보고 싶다면 Android에서 [브라우저로 바로 NFC 태그를 읽어](/ko/online-nfc-reader/) 보세요.

---

## NDEF: 모두가 쓰는 공용어

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-on-iphones-insider-look/ndef-record-440w.webp" alt="NFC.cool Tools에서 읽은 명함 레코드와 그 아래 원본 vCard 내용: Anna Miller의 BEGIN:VCARD, VERSION:3.0, N, FN"><p><strong>열어 본 NDEF 레코드.</strong> NFC.cool이 보여 주는 연락처 레코드와, 그 아래 원본 vCard예요.</p></li>
</ol>
</figure>

NFC 무선 통신 위에 올라가는 데이터 계층이 **NDEF**(NFC Data Exchange Format)예요. 저는 스스로를 설명하는 작은 레코드 형식이라고 소개해요. 태그 하나에 레코드가 하나 이상 들어 있고, 레코드마다 종류(URI, 텍스트, vCard, Wi-Fi 정보, 사용자 지정 MIME)와 데이터가 있어요.

NFC를 지원하는 세상의 모든 휴대폰이 NDEF를 알아들어요. 그래서 Android 기기에서 프로그래밍한 태그를 iPhone에서도 문제없이 읽고, 그 반대도 마찬가지예요. 모바일에서 iOS와 Android가 진짜로 같은 표준을 쓰는 몇 안 되는 영역이에요. 솔직히 기능을 만들 때 이 호환성이 가장 고마워요. 특정 플랫폼이 아니라 형식에 맞춰 쓰면 되니까요. 레코드를 직접 써 보고 싶다면 [iPhone으로 NFC 태그 쓰기](/ko/blog/write-nfc-tags-iphone/)에서 하나씩 안내해 뒀어요.

---

## 개인정보 보호와 보안

짚어 볼 만한 방어 장치가 두 가지 있어요. 제가 가장 자주 설명하게 되는 것들이기도 해요.

- **거리.** 몇 센티미터 거리의 통신은 눈에 띄는 안테나 없이는 가로채기 어려워요. NFC가 처음 설계될 때부터 염두에 둔 위협 모델이 바로 이거예요.
- **토큰화.** Apple Pay는 실제 카드 번호를 절대 보내지 않아요. 거래마다 기기 계정 번호와 보안 요소 안에서 만든 일회용 보안 코드를 써요. 단말기가 해킹당하더라도 그 값을 다시 써먹을 수 없어요.

태그를 읽을 때는 위협의 성격이 달라요. 이때 믿어야 하는 대상은 태그 자체거든요. 태그 내용을 직접 관리한다면(내 집 자동화나 [내 명함](/ko/business-card/)처럼) 걱정할 게 없어요. 공공장소에서 모르는 태그에 휴대폰을 갖다 대더라도 무슨 일이 일어나기 전에 iOS가 확인 메시지를 먼저 띄워요. 태그가 비밀을 가리키기만 하는 게 아니라 비밀을 직접 담아야 할 때는 저는 암호화 기능이 있는 태그를 써요. 그 이야기는 [암호화한 NFC 태그에 비밀 정보를 안전하게 보관하기](/ko/blog/nfc-safe-encrypted-secrets/)에서 다뤘어요.

---

## 이게 왜 중요할까요

NFC는 제대로 작동할 때 존재감이 사라지는 프로토콜이에요. 그래서 저는 그 위에 뭔가를 만드는 게 즐거워요. 개찰구, 결제 단말기, 명함, 스마트 스피커에 휴대폰을 갖다 대면 무언가가 일어나요. 페어링도, PIN도, 앱 실행도 없어요. 특정한 주고받기 하나를 허락하는 의도적인 몸짓 하나뿐이에요.

그래서 [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-on-iphones-insider-look-ko&mt=8)를 만들었어요. 프로토콜을 먼저 공부하지 않아도 NFC의 NDEF 기능을 전부 쓸 수 있게요. 어떤 태그든 읽고, 어떤 레코드든 쓰고, 다 쓰면 태그를 잠그세요. iPhone에서도, [Android](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-nfc-on-iphones-insider-look-ko)에서도요.
