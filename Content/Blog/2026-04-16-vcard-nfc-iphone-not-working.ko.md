---
id: nfc-blog-013
title: "vCard NFC 태그가 iPhone에서 안 되는 이유 (그리고 실제로 되는 방법)"
date: 2026-04-16
tags: ["nfc-tags", "business-cards", "guides", "iphone"]
summary: "vCard NFC 명함이 Android에서는 되는데 iPhone에서는 안 되나요? iOS가 vCard 데이터를 무시하는 이유와 모든 휴대폰에서 통하는 간단한 해결책을 알려 드려요."
image: "/assets/images/Blog/covers/vcard-nfc-iphone-not-working.webp"
imageAlt: "파란색 NFC 카드와 흰색 NFC 태그, 디지털 명함을 보여 주는 iPhone"
metaTitle: "vCard NFC 태그가 iPhone에서 안 되는 이유 | NFC.cool"
metaDescription: "vCard NFC 명함이 iPhone에서만 안 되나요? iOS가 태그의 vCard를 조용히 무시하는 이유와 모든 휴대폰에서 통하는 해결책을 정리했어요."
ogTitle: "vCard NFC 태그가 iPhone에서 안 되는 이유"
ogDescription: "iPhone은 NFC 태그의 vCard 데이터를 조용히 무시해요. 그 이유와 대신 실제로 통하는 방법을 알려 드려요."
---
저는 몇 년째 NFC 앱을 만들고 있어요. 그런데 매주 빠짐없이 누군가 이런 내용의 메일을 보내와요.

> “안녕하세요, NFC 명함을 샀어요. vCard를 써 넣었고요. 친구 Android 폰에서는 잘 되는데, 제 iPhone에 갖다 대면 아무 반응이 없어요. 명함이 고장 난 걸까요?”

명함은 고장 나지 않았어요.

iPhone이 NFC 태그의 vCard를 지원하지 않을 뿐이에요. 앞으로도 아마 지원하지 않을 거고요.

왜 그런지, 그리고 대신 무엇이 실제로 통하는지 설명할게요.

---

## vCard NFC 태그가 iPhone에서 안 되는 이유

vCard 데이터가 든 NFC 태그에 휴대폰을 갖다 대면 이런 일이 일어나요.

**Android:** 연락처 앱이 열려요. 연락처 정보가 보이고, 저장을 탭하면 끝이에요. 깔끔하죠.

**iPhone:** 아무 일도 없어요. 정말 아무것도요. 팝업도, 오류 메시지도 없이 iPhone은 가만히 사용자를 무시해요.

콘퍼런스에서 이 장면을 처음 봤을 때, 명함에 휴대폰을 갖다 댄 분이 고장 난 게 *저*라는 듯이 저를 쳐다봤어요.

**왜 이런 일이 생길까요?**

Apple 개발자 문서에 따르면, iPhone의 백그라운드 NFC 태그 읽기는 정해진 데이터 형식만 지원해요.

- ✓ 웹 URL (http://, https://)
- ✓ 전화번호 (tel:)
- ✓ 문자 메시지 링크 (sms:)
- ✗ vCard 연락처 파일, **지원 안 함**

iPhone은 vCard 데이터가 든 NFC 태그를 감지하면 그냥 무시해요. 대체 동작도, 도움이 되는 오류 안내도 없이 그냥 아무 일도 없어요.

Android는 vCard를 기본으로 처리해요. Google이 그게 맞다고 판단했으니까요. Apple은 URL이면 충분하다고 판단했고요.

규칙은 제가 정하는 게 아니에요. 저는 그 규칙에 맞춰 만들 뿐이에요.

---

## 잠깐, 앱으로는 iPhone에서 vCard를 읽을 수 있지 않나요?

엄밀히 말하면 읽을 수 있어요. iPhone에 [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-vcard-nfc-iphone-not-working-ko&mt=8) 같은 NFC 리더 앱을 설치하거나 Android에 [Android용 NFC.cool Tools](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-vcard-nfc-iphone-not-working-ko)를 설치하면, 태그의 원본 데이터를 vCard 레코드까지 읽어서 연락처 정보를 보여 줘요. Android에서는 [NFC.cool Tools](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-vcard-nfc-iphone-not-working-ko)가 태그에서 vCard를 감지하면 자동으로 이렇게 해 줘요.

문제는 여기에 있어요. **명함을 읽는 사람이 그 앱을 이미 설치해 둬야 해요.**

네트워킹 행사에서라면 이런 말을 해야 하는 셈이에요. *“제 명함을 읽기 전에 App Store에 가서 NFC 앱을 검색하고, 다운로드하고, 설치를 기다리고, 열고, NFC 권한을 허용한 다음에 다시 대 주실래요?”*

그쯤이면 상대는 이미 자리를 떠났어요. 마법은 사라진 거죠.

NFC의 핵심은 *갖다 대면 끝*이라는 거예요. 단계를 하나라도 더하는 순간 진 거예요.

NFC.cool Tools는 NFC 태그를 읽고 쓰는 데는 훌륭해요. 바로 그 용도로 제가 만들었으니까요. 하지만 처음 만난 사람에게 연락처를 건넬 때는 상대 쪽에 앱이 없어도 되는 방법이 필요해요.

---

## 해결책: URL 기반 NFC 명함

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/vcard-nfc-iphone-not-working/profile-440w.webp" alt="갖다 댄 뒤 열린 디지털 프로필: Meridian Systems의 Rin Nakashima와 웹사이트, 블로그, Reddit, Bluesky 링크, 연락처 저장 버튼"><p><strong>대고, 보고, 저장.</strong> 태그의 링크가 이 프로필을 열고, 한 번 탭하면 연락처가 저장돼요.</p></li>
</ol>
</figure>

NFC 명함을 살 때 아무도 알려 주지 않는 사실이 있어요.

**연락처 데이터는 태그에 아예 저장하지 않는 게 맞아요.**

대신 디지털 프로필을 가리키는 URL을 저장하세요.

[NFC.cool Business Card](https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=blog-vcard-nfc-iphone-not-working-ko&mt=8)가 하는 일이 바로 이거예요. iPhone이 무시해 버리는 vCard 데이터를 태그에 욱여넣는 대신, 디지털 프로필로 연결되는 스마트 링크를 저장해요.

**누군가 명함에 휴대폰을 갖다 대면:**

- iPhone → 링크가 열리고 → 깔끔한 프로필이 뜨고 → 한 번 탭하면 연락처 저장
- Android → 똑같이 → 완벽하게 작동
- 어떤 스마트폰이든 → 모두 호환

명함을 받는 사람은 앱이 필요 없어요. 사용법을 설명할 필요도, 번거로운 과정도 없어요.

대고, 보고, 저장하면 끝이에요.

---

## 디지털 프로필이 vCard보다 나은 이유

처음 이 방법을 만들었을 때는 Apple의 제약을 피해 가는 우회책일 뿐이라고 생각했어요.

그러다 깨달았어요. 이 방식이 vCard보다 정말로 *더 낫다*는 걸요.

**vCard에 담기는 것:** 이름, 전화번호, 이메일, 어쩌면 직함. 그게 전부예요. 2005년식 고정 데이터죠.

**URL 기반 디지털 프로필에 담기는 것:**

▸ **모든 링크를 한곳에**
LinkedIn, Twitter, Instagram, 포트폴리오, Calendly 예약 링크까지 한 번 대면 전부 열 수 있어요.

▸ **스마트 네트워킹 기능**
누군가를 만나 연락처를 저장했는데, 2주 뒤에 “John 콘퍼런스”라는 이름만 보고 John이 누구였는지 하나도 기억나지 않았던 적 있으시죠?

NFC.cool에서는 그때의 맥락을 함께 남겨요. 어디서 만났는지, 무슨 이야기를 했는지, 후속 조치 메모까지요. 한 달에 $50씩 내지 않아도 되는 CRM 같은 거예요.

▸ **Apple 지갑 연동**
디지털 명함이 Apple 지갑에 들어가요. 실물 NFC 명함을 집에 두고 왔다면 휴대폰을 보여 주면 돼요.

▸ **언제든 업데이트**
이직했거나 전화번호가 바뀌었나요? 프로필을 한 번만 고치면 링크를 받아 둔 모든 사람에게 새 정보가 바로 보여요. 명함을 다시 인쇄할 필요도, 태그에 다시 쓸 필요도 없어요.

vCard로는 이 중 아무것도 못 해요. 써 넣는 순간 그대로 굳어 버리거든요.

▸ **모든 휴대폰에서 작동**
vCard와 달리 URL 기반 프로필은 iPhone, Android는 물론 브라우저만 있는 오래된 기기까지 모든 스마트폰에서 작동해요. iOS의 [NFC.cool Business Card 앱](https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=blog-vcard-nfc-iphone-not-working-ko&mt=8)은 [App Clip](https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=blog-vcard-nfc-iphone-not-working-ko&mt=8)을 써서 받는 사람이 아무것도 설치하지 않아도 돼요. Android에서는 [NFC.cool Business Card](https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-vcard-nfc-iphone-not-working-ko)가 웹 프로필을 바로 열어 줘요.

---

## 자주 묻는 질문

**Apple이 언젠가 NFC 태그의 vCard를 지원할까요?**

몇 년이 지났지만 Apple은 이 동작을 바꾸지 않았어요. iPhone XS 이후로 백그라운드 NFC 읽기는 계속 URL, 전화번호, 문자 메시지 링크로 제한돼 있어요. 바뀔 거라고 기대하지는 않는 게 좋아요.

**모든 iPhone이 그런가요?**

네. 백그라운드 NFC 읽기를 지원하는 모든 iPhone(iPhone XS 이후 모델, iOS 13 이상)은 NFC 태그의 vCard 데이터를 무시해요.

**iPhone에서 vCard NFC 태그를 읽을 방법이 아예 없나요?**

NFC 리더 앱을 설치해야만 읽을 수 있어요. iPhone의 [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-vcard-nfc-iphone-not-working-ko&mt=8)와 [Android용 NFC.cool Tools](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-vcard-nfc-iphone-not-working-ko) 모두 NFC 태그의 vCard 데이터를 읽어서 보여 줘요. Android는 앱 없이도 기본으로 읽지만, iPhone은 앱이 있어야 해요. 그래도 명함을 주고받는 용도라면 받는 쪽에 앱이 필요 없는 [NFC.cool Business Card](https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=blog-vcard-nfc-iphone-not-working-ko&mt=8)가 더 나은 길이에요.

**디지털 명함에는 어떤 NFC 태그가 가장 좋나요?**

NTAG213이나 NTAG215라면 어떤 태그든 잘 돼요. 저장하는 건 URL 하나뿐이라 메모리가 많이 필요하지 않아요. 내 태그에 들어갈 정확한 바이트 수는 제 [태그 용량 계산기](/ko/tools/nfc-tag-size-calculator/)가 보여 줘요.

**iPhone으로 NFC 태그에 쓸 수 있나요?**

네. [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-vcard-nfc-iphone-not-working-ko&mt=8)로 iPhone에서 바로 NFC 태그에 URL과 다른 데이터를 쓸 수 있어요. 흔히 쓰는 NDEF 레코드 형식을 모두 지원하고, 어떤 NTAG 태그와도 작동해요.

---

## 결론

NFC 명함에 vCard 데이터가 들어 있다면, 상대의 절반에게는 보이지도 않는 명함이에요. iPhone은 앱 없이는 읽지 못하고, 새로 만나는 사람마다 앱을 설치해 달라고 할 수는 없으니까요.

해결책은 우회책이 아니라 근본적으로 더 나은 방식이에요.

1. 연락처 데이터 대신 URL을 저장하세요
2. 그 URL이 풍부한 디지털 프로필을 가리키게 하세요
3. 연락처 저장, 링크 공유, 그 밖의 모든 건 프로필에 맡기세요

[NFC.cool Business Card](/ko/business-card/)가 하는 일이 바로 이거예요. 저도 콘퍼런스, 밋업, 네트워킹 행사마다 이걸 써요.

제가 대면, 상대가 저장해요. 그리고 둘 다 각자 할 일로 돌아가요.

**원래 이렇게 돼야 하는 거예요.**

*NFC.cool Business Card는 [App Store](https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=blog-vcard-nfc-iphone-not-working-ko&mt=8)와 [Google Play](https://play.google.com/store/apps/details?id=cool.nfc.businesscard&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-vcard-nfc-iphone-not-working-ko)에서 받을 수 있어요. 태그 리더이자 라이터인 NFC.cool Tools는 [App Store](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-vcard-nfc-iphone-not-working-ko&mt=8)와 [Google Play](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-vcard-nfc-iphone-not-working-ko)에서 받을 수 있어요.*
