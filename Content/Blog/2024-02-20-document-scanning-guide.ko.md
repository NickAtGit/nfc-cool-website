---
id: nfc-blog-024
title: "주머니 속 문서 스캐너, NFC.cool Tools"
date: 2024-02-20
tags: ["guides", "iphone"]
summary: "NFC.cool 문서 스캐너 실전 가이드. 선명하게 찍는 법, 후처리 단계가 중요한 이유, OCR로 스캔을 검색 가능한 텍스트와 PDF로 바꾸는 법을 정리했어요."
metaTitle: "NFC.cool Tools 문서 스캔 실전 가이드"
metaDescription: "NFC.cool Tools로 문서를 스캔하고, 후처리하고, OCR을 돌려 검색 가능한 PDF로 내보내는 법. 조명과 모서리 인식 요령도 담았어요."
ogTitle: "주머니 속 문서 스캐너, NFC.cool Tools"
ogDescription: "NFC.cool Tools로 문서를 스캔하고 OCR을 돌려 검색 가능한 PDF로 내보내는 법."
image: "/assets/images/Blog/covers/document-scanning-guide.webp"
imageAlt: "나무 탁자 위의 서명된 문서와 그 옆에서 페이지 가장자리를 인식하는 iPhone"
---
요즘 iPhone은 카메라와 처리 성능이 충분해서, 문서 스캔은 더 이상 프린터에 딸린 기능이 아니에요. 탭 한 번이면 끝나죠. NFC.cool Tools의 문서 스캐너는 Apple의 Vision 프레임워크로 만들었어요. 그래서 촬영이 빠르고, 가장자리를 자동으로 찾아 주고, OCR도 전부 기기 안에서 돌아가요.

잘 쓰는 방법을 정리해 볼게요.

---

## 촬영: 흔들리지 않게, 조명이 중요해요

NFC.cool Tools를 열고 문서 아이콘을 탭한 다음 화면에 페이지를 담으세요. 스캐너가 페이지 가장자리라고 판단한 곳에 노란 사각형을 그려요. 대부분은 맞아요. 안 맞으면 모서리를 끌어서 맞추세요.

<figure class="phone-figure" data-layout="stage">
<figcaption>종이 문서에서 검색 가능한 PDF까지</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/document-scanning-guide/1-capture-440w.webp" alt="NFC.cool Tools의 문서 카메라가 임대 계약서를 인식하고 모서리를 표시한 모습"><p><strong>촬영.</strong> 페이지를 찾아 모서리까지 알아서 맞춰 줘요.</p></li>
<li><img src="/assets/images/Blog/screens/document-scanning-guide/2-text-440w.webp" alt="청구서에서 인식한 텍스트와 텍스트 공유, 클립보드에 텍스트 복사 버튼"><p><strong>텍스트 읽기.</strong> OCR이 스캔을 복사하거나 공유할 수 있는 텍스트로 바꿔요.</p></li>
<li><img src="/assets/images/Blog/screens/document-scanning-guide/3-search-440w.webp" alt="저장된 문서에서 Portland를 검색해 청구서, 영수증, 임대 계약서를 찾은 모습"><p><strong>나중에 찾기.</strong> 문서 안의 아무 단어로나 검색하면 찾아 줘요.</p></li>
<li><img src="/assets/images/Blog/screens/document-scanning-guide/4-pdf-440w.webp" alt="PDF로 내보내기 화면과 공유, 파일에 저장 버튼"><p><strong>내보내기.</strong> 검색 가능한 PDF로 공유하거나 파일 앱에 저장하세요.</p></li>
</ol>
</figure>

결과물을 확실히 좋게 만드는 요령 몇 가지예요.

- **천장 조명보다 자연광.** 사무실 천장 조명은 휴대폰 그림자를 페이지 위에 드리워요. 창가의 햇빛이나 페이지를 비스듬히 비추는 스탠드가 더 좋아요.
- **평평한 바닥.** 페이지가 휘면 글자도 휘어서 OCR이 헷갈려요.
- **반사 피하기.** 광택지에 하얀 사각형 반사가 생기면 휴대폰을 살짝 기울이세요.
- **여러 페이지 문서.** 한 장씩 이어서 스캔하면 앱이 문서 하나로 묶어 줘요.

---

## 후처리: 모서리 맞추고 색 조정하기

촬영이 끝나면 후처리 단계로 넘어가요. 여기서 쓸 만한 건 두 가지예요.

- **모서리 조정.** 자동 인식은 좋지만 완벽하진 않아요. 페이지와 바닥의 대비가 낮으면 모서리를 정확히 끌어다 맞추세요.
- **색상 모드.** 컬러(사진, 컬러 문서), 회색조(흰 종이에 인쇄된 글자, OCR 결과가 가장 선명해요), 흑백(손글씨, 영수증, 가장 깔끔해요) 세 가지가 있어요.

청구서, 영수증, 계약서 같은 서류 대부분은 회색조가 파일 크기와 OCR 정확도 사이에서 가장 균형이 좋아요.

---

## OCR: 스캔 이미지를 검색 가능한 텍스트로

스캔 이미지 아래의 **인식된 텍스트 표시**를 탭하면 OCR이 돌아가요. 텍스트가 패널에 뜨고, 거기서 복사하거나 검색하거나 저장할 수 있어요.

OCR 품질은 이미지 선명도, 조명, 글꼴 세 가지에 달려 있어요. 깨끗한 흰 바탕에 인쇄된 글자는 거의 100%에 가깝게 인식돼요. 손글씨는 더 어려워요. Vision의 손글씨 인식은 또박또박 쓴 정자체는 꽤 잘 읽지만 필기체는 힘들어해요. 스캔 결과가 이상하게 나왔다면 OCR 결과와 씨름하기보다 조명을 바꿔 다시 스캔하는 게 대개 가장 빠른 해결책이에요.

---

## 내보내기: 검색 가능한 PDF

스캔을 오래도록 쓸모 있게 만드는 비결은 **검색 가능한 PDF**로 내보내는 거예요. 각 페이지는 스캔 이미지 그대로지만, 그 아래에 OCR 텍스트가 보이지 않게 깔려 있는 PDF예요. 겉보기엔 이미지인데 검색 엔진(그리고 macOS Spotlight와 Finder)이 안에 든 단어를 찾을 수 있죠.

NFC.cool Tools에서 **페이지를 PDF로 공유**를 누르면 OCR 레이어가 자동으로 함께 들어가요. PDF를 평소 쓰는 보관 폴더에 넣어 두면, 석 달 뒤에 “invoice 2024-02 acme corp”로 검색해도 바로 그 문서가 나와요.

---

## 사진 말고 스캔을 써야 하는 이유

그냥 문서 사진을 찍어도 되긴 해요. 그래도 스캐너를 쓰는 게 나은 이유가 있어요.

- **가장자리 자르기.** 스캔은 페이지에 딱 맞게 잘려요. 사진에는 책상과 커피잔, 고양이까지 찍혀요.
- **원근 보정.** 평평하게 든다고 해도 휴대폰은 조금씩 기울어 있어요. 스캐너가 이걸 보정해서 “비스듬히 찍은 사진”이 아니라 “스캔한 문서”처럼 보이게 해 줘요.
- **여러 페이지 묶기.** 사진 다섯 장은 카메라 롤에 파일 다섯 개예요. 스캔 다섯 장은 PDF 하나예요.
- **검색 가능한 텍스트.** OCR 결과가 내보낸 파일에 그대로 들어가요.

영수증, 계약서, 서명한 서류, 업무 문서라면 사진 말고 스캔하세요.

문서 스캔은 [iPhone용 NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-document-scanning-guide-ko&mt=8)에 들어 있어요(Android 버전은 NFC에 집중하고 있고, 문서 스캐너에는 Apple의 Vision 프레임워크가 필요해요).
