---
id: "nfc-tag-types-2025-05"
title: "NFC 태그 종류 총정리, 그리고 iPhone에서 되는 태그"
date: "2025-05-20"
tags: ["nfc-tags", "guides", "iphone"]
summary: "Type 1부터 Type 5까지, 누가 만드는지, 그리고 iPhone 프로젝트에 NTAG 시리즈(Type 2)가 가장 무난한 이유를 정리했어요."
metaDescription: "NFC 태그 Type 1~5의 차이와 칩 제조사, 그리고 iPhone에서 가장 무난하고 호환성 좋은 선택이 NTAG 시리즈(Type 2)인 이유."
author: "Nicolo Stanciu"
image: "/assets/images/Blog/covers/nfc-tag-types-for-iphones.webp"
imageAlt: "흰색 계단에 놓인 NFC 태그 7종: 카드, 키링, 둥근 스티커, 코일이 보이는 태그, 손목 밴드"
---

NFC 태그는 정보를 저장하는 작은 집적 회로예요. 휴대폰처럼 NFC를 지원하는 기기라면 무엇이든 그 정보를 읽을 수 있죠. 그런데 누가 좀 더 일찍 알려 줬으면 좋았겠다 싶은 게 있어요. NFC 태그라고 다 같은 게 아니에요. 제조사마다 온갖 종류가 있고 저마다 특이한 점이 있어서, iPhone에 맞는 태그를 고르는 게 생각보다 까다로워요.

저는 NFC 태그를 읽고 쓰는 앱 NFC.cool을 몇 년째 만들고 있는데, “iPhone에 쓰려면 어떤 태그를 사야 하나요?”는 제가 가장 많이 받는 질문 중 하나예요. 그래서 제가 늘 하는 답을 여기 정리해요. NFC 태그의 다섯 가지 유형, 실제로 누가 만드는지, 그리고 그중 하나가 거의 모든 iPhone 프로젝트에서 무난한 선택인 이유를 차례로 짚어 볼게요. NFC가 완전히 처음이라면 [NFC 태그 입문 가이드](/ko/blog/nfc-tags-beginners-guide/)부터 읽어 보세요. 이 글은 거기서 한 단계 더 들어가요.

---

## NFC 태그 유형 이해하기

NFC 태그는 Type 1, Type 2, Type 3, Type 4, Type 5의 다섯 가지 유형으로 나뉘어요. 이 분류는 제조사가 임의로 만든 게 아니라, 표준을 정하는 업계 협의체인 NFC Forum에서 나왔어요. 유형마다 메모리 용량과 속도가 다르고, 읽기·쓰기가 둘 다 되는 것도 있고 읽기 전용도 있어요.

저는 태그 사양서를 볼 때마다 이 기준으로 보는데, 하나씩 살펴볼게요.

---

## Type 1과 Type 2: Topaz와 MIFARE Ultralight®

Type 1(Broadcom의 Topaz)과 Type 2([NXP Semiconductors](https://nxp.com)의 MIFARE Ultralight®)는 저렴하고 부담 없는 쪽이에요. 포스터나 명함처럼 단순한 용도에 잘 맞아요. 메모리 용량은 48바이트에서 2KB 정도로 작지만, 제 경험상 대부분 사람들이 실제로 원하는 URL이나 짧은 텍스트를 담기에는 충분해요.

---

## Type 3: FeliCa™

FeliCa™라고도 부르는 Type 3 태그는 Sony가 개발했어요. 주로 아시아에서 대중교통 승차권이나 전자화폐에 쓰여요. 속도가 빠르고 메모리도 크지만(최대 1MB), 값이 더 비싸고 특정 지역용 서비스에 묶여 있어서 쓰임새는 꽤 제한적이에요. 그런 용도가 아니라면 저는 거의 쓰지 않아요.

---

## Type 4: MIFARE DESFire®

역시 NXP Semiconductors가 만드는 MIFARE DESFire® 태그는 Type 4예요. 보안 수준과 용량이 높은 선택지로, 보안 출입 통제나 대중교통 시스템처럼 복잡한 용도를 위해 만들어졌어요. 최대 8KB까지 저장해요. 프로젝트에 정말로 암호화 보호가 필요하다면 저는 이 계열을 살펴봐요. 보안 쪽 이야기는 [암호화한 NFC 태그에 비밀 정보를 안전하게 보관하기](/ko/blog/nfc-safe-encrypted-secrets/)에서 더 자세히 다뤘어요.

---

## Type 5: ISO 15693

Type 5 태그는 ISO 15693 표준을 따르고, NFC 생태계에서는 비교적 새로운 편이에요. 주로 산업 현장에서 쓰이고, 가장 큰 특징은 다른 유형보다 인식 거리가 길다는 점이에요. 창고 전체의 재고를 추적할 때는 유용하지만, 냉장고에 붙여 둘 태그로는 별 의미가 없어요.

---

## iPhone에는 어떤 NFC 태그를 골라야 할까요?

가장 중요한 부분이에요. iPhone 7 이후의 iPhone([내 휴대폰은 어떤지 확인하기](/ko/tools/does-my-phone-have-nfc/))은 NFC Forum의 다섯 가지 유형 모두에서 NDEF를 읽을 수 있어요. 그리고 iOS 13부터는 제 앱 같은 앱이 일반 NDEF를 넘어 Type 3, 4, 5 태그와 직접 통신할 수도 있어요. 그래도 가장 매끄럽고 예측 가능한 건 여전히 Type 2이고, 저는 거의 모든 프로젝트에 Type 2를 추천해요. Type 2 NFC 태그가 바로 NXP Semiconductors의 [NTAG 시리즈](https://www.nxp.com/products/wireless-connectivity/nfc-hf/ntag-for-tags-and-labels:NTAG-TAGS-AND-LABELS)예요.

이 시리즈에서 가장 인기 있는 모델은 NTAG213, NTAG215, NTAG216이고, iPhone과 아주 잘 맞아요. 제가 매일 테스트에 쓰는 것도 이 태그예요. 메모리(144~888바이트)는 대부분의 실용적인 프로젝트에 충분하고, NFC를 지원하는 iPhone이라면 어느 기종이든 읽고 쓸 수 있어요. 다시 쓸 수도 있어서 내용을 몇 번이든 바꿔도 돼요.

제가 헛고생을 많이 덜게 해 준 실용적인 팁이 하나 있어요. 태그와 안테나가 클수록 NFC 리더기가 더 안정적으로 인식해요. 안정성이 중요한 프로젝트라면 너무 싸고 얇은 스티커는 피하세요. 몇 푼 아끼려다 세 번째에야 겨우 읽히는 태그를 쓰게 되면 손해예요.

iPhone이 NFC로 주로 하는 일은 NDEF(NFC Data Exchange Format) 메시지를 읽는 거예요. URL, 일반 텍스트, vCard([디지털 명함](/ko/business-card/)) 같은 것들이죠. NDEF를 지원하는 태그라면, 그리고 NTAG 시리즈 태그는 대부분 지원하는데, iPhone 사용자에게 든든한 선택이에요. 태그에 실제로 데이터를 넣을 준비가 됐다면 [iPhone으로 NFC 태그 쓰기](/ko/blog/write-nfc-tags-iphone/)에 단계별로 정리해 뒀어요.

---

## 정리

iPhone에서 쓸 NFC 태그를 찾고 있다면 제 솔직한 추천은 간단해요. NXP Semiconductors의 NTAG 시리즈, 즉 Type 2 태그예요. 값이 싸고, iPhone에서 NFC로 대부분 하고 싶어 하는 일에 가장 좋은 호환성과 기능을 갖췄어요. NTAG215 스티커 한 묶음만 사 두면 거의 모든 용도에 대비할 수 있어요.

NFC는 계속 발전하고 있으니 새로운 소식이나 태그 사양에도 가끔 눈길을 주면 좋아요. 더 알고 싶다면 예전에 쓴 [iPhone NFC 깊이 들여다보기](/ko/blog/nfc-on-iphones-insider-look/)를 읽어 보세요. 태그에 뭐가 들어 있는지만 보고 싶다면 [브라우저에서 바로 NFC 태그를 읽을 수도 있어요](/ko/online-nfc-reader/).

즐겁게 태그해 보세요!
