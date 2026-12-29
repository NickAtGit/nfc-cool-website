---
id: nfc-blog-025
title: "iPhone으로 3D 스캔하기: 사진 측량과 LiDAR가 주머니 속에서 해내는 일"
date: 2024-02-21
tags: ["guides", "iphone"]
summary: "NFC.cool Tools는 Apple의 Object Capture API로 iPhone을 3D 스캐너로 바꿔 줘요. 사진 측량과 LiDAR로 만든 모델을 .stl, .obj, .usdz로 내보내 3D 프린팅, AR, 각종 모델링 작업에 바로 쓰세요."
metaTitle: "NFC.cool Tools로 iPhone에서 3D 스캔하기"
metaDescription: "NFC.cool Tools 3D 스캐너의 작동 원리. 사진 측량, LiDAR, Apple Object Capture API를 쓰고 .stl, .obj, .ply, .usdz로 내보내요."
ogTitle: "iPhone으로 3D 스캔하기: 사진 측량과 LiDAR가 주머니 속에서 해내는 일"
ogDescription: "NFC.cool Tools 3D 스캐너의 작동 원리. 사진 측량, LiDAR, 그리고 .stl, .obj, .usdz 내보내기."
image: "/assets/images/Blog/covers/3d-scan-feature.webp"
imageAlt: "둥근 받침대 위의 오래된 라디오와 그 3D 스캔 결과를 보여 주는 iPhone"
---
몇 년 전만 해도 3D 스캔을 하려면 전자레인지만 한 전용 스캐너가 필요했고, 소프트웨어는 하드웨어보다 비쌌어요. 지금은 LiDAR 센서가 달린 iPhone과 Apple의 Object Capture API만 있으면 사진 몇 장으로 쓸 만한 3D 모델이 나와요.

NFC.cool Tools의 **3D 스캔** 기능은 이 과정을 주머니에 쏙 들어가는 작업 흐름으로 담았어요.

---

## 실제로 일어나는 일

두 가지 기술이 함께 작동해요.

- **사진 측량(Photogrammetry):** 앱이 여러 각도에서 물체 사진을 수십 장 찍어요. 사진 측량 엔진(iOS에서는 Apple의 Object Capture API)이 사진들 사이에서 같은 특징점을 찾고, 삼각 측량으로 3D 메시를 만들어요.
- **LiDAR:** LiDAR 센서가 있는 iPhone(iPhone 12 이후 Pro 모델)에서는 센서가 잰 깊이 값이 프레임마다 더해져요. 덕분에 메시가 두 가지 면에서 확 좋아져요. 크기가 정확해져서 모델이 실제 크기 그대로 나오고, 사진 측량만으로는 실패하는 밋밋한 표면(하얀 벽, 광택 있는 곡면)에도 쓸 만한 형태가 잡혀요.

두 단계 모두 신경 쓸 필요는 없어요. 앱이 촬영을 안내하고, 재구성은 기기 안에서 알아서 돌아가요.

---

## 스캔을 잘하는 법

실전 요령 몇 가지예요.

- **물체 주위를 천천히 돌아요.** 앱은 거의 끊김 없이 이어지는 촬영을 기대해요. 한쪽에서 반대쪽으로 건너뛰지 말고 걸어서 돌아가세요.
- **물체를 화면 안에 두세요.** 물체 주변에 여백이 일정하게 있는 건 괜찮지만, 가장자리가 잘리면 그만큼 데이터를 잃어요.
- **조명은 고르게.** 짙은 그림자는 사진 측량 단계를 헷갈리게 해요. 흐린 하늘, 소프트박스, 실내로 드는 햇빛처럼 퍼지는 빛에서 메시가 가장 깔끔하게 나와요.
- **무늬가 있는 물체가 밋밋한 물체보다 잘 스캔돼요.** 무늬 있는 머그컵은 거의 완벽하게 나와요. 반짝이는 금속 구슬은 정말 어려워요. LiDAR가 도움은 되지만 완전히 해결해 주지는 못해요.
- **각도마다 잠깐씩 멈추세요.** 흔들리면 디테일이 사라져요.

스캔 전체는 20~40초 정도 걷고, 처리에 30~60초가 더 걸려요.

<figure class="phone-figure" data-layout="stage">
<figcaption>물체를 3D로 스캔하기</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/3d-scan-feature/1-scan-object-440w.webp" alt="NFC.cool Tools의 3D 탭과 객체 스캔, 방 스캔 버튼"><p><strong>객체 스캔.</strong> 3D 탭에서 방 스캔 옆에 있어요.</p></li>
<li><img src="/assets/images/Blog/screens/3d-scan-feature/2-walk-around-440w.webp" alt="객체 촬영 화면: 상자 안에 들어간 휴대용 라디오와, 주위를 도는 동안 물체 전체를 상자 안에 두라는 안내"><p><strong>주위를 돌아요.</strong> 천천히 한 바퀴 도는 동안 물체를 상자 안에 두세요.</p></li>
<li><img src="/assets/images/Blog/screens/3d-scan-feature/3-building-440w.webp" alt="3D 모델을 만드는 중이라는 문구와 62퍼센트에서 멈춘 진행 표시"><p><strong>완성될 때까지 기다려요.</strong> 모델은 iPhone 안에서 만들어져요. 처리되는 동안 앱을 열어 두세요.</p></li>
<li><img src="/assets/images/Blog/screens/3d-scan-feature/4-model-440w.webp" alt="객체로 저장된 완성 모델 Vintage Radio"><p><strong>완성된 모델.</strong> 다른 모델과 함께 저장되고, 바로 보거나 내보낼 수 있어요.</p></li>
</ol>
</figure>

---

## 내보내기 형식

NFC.cool Tools는 다음 작업에 실제로 필요한 형식으로 내보내요.

- **.stl:** 3D 프린터용이에요. Bambu Studio, Cura, PrusaSlicer 같은 슬라이서가 모두 받아들여요.
- **.obj:** 범용 3D 형식이에요. Blender, Cinema 4D, Unity, Unreal 등 사실상 모든 모델링 도구로 가져올 수 있어요.
- **.ply:** 꼭짓점 색을 보존하는 메시 형식이에요. UV 매핑한 재질보다 표면 색이 중요할 때 좋아요.
- **.usdz:** Apple의 AR 형식이에요. 훑어보기나 AR 훑어보기에서 열거나 RealityKit에서 쓰세요.
- **.abc(Alembic):** 애니메이션 작업용이에요.
- **.usd:** Universal Scene Description이에요. 요즘 DCC 도구 대부분이 지원해요.

모델은 같아요. 형식은 그 모델을 어떤 도구에서 쓸지 정할 뿐이에요.

---

## 결과물로 할 수 있는 것

사용자가 보여 준 활용법 중에 가장 재미있었던 것들이에요.

- **하나뿐인 복제품을 3D 프린팅하기.** 우연히 발견한 물건을 스캔하고, 슬라이싱하고, 출력하세요.
- **실제 물건을 기록하기.** 유산 정리, 박물관 소장품 목록, “할머니 꽃병이 실제로 어떻게 생겼더라” 같은 기록이요.
- **AR로 공유하기.** iPhone을 쓰는 사람에게 .usdz 파일을 보내면, 받은 사람은 탭 한 번으로 AR 훑어보기를 통해 거실에 떠 있는 물체를 볼 수 있어요.
- **게임 엔진에 넣기.** 3D 아티스트 없이 90초 만에 만든 실물 소품을 Unity 장면에 넣어 보세요.

---

## 잘 되는 경우와 안 되는 경우

사진 측량과 LiDAR가 강한 대상은 이래요.
- 단단하고 불투명한 물체
- 질감이나 무늬가 있는 표면
- 움직이지 않는 대상(스캔하는 동안 가만히 있는 것)

어려워하는 대상은 이래요.
- 투명하거나 빛을 굴절시키는 물체(유리, 물, 렌즈)
- 반사가 심한 금속
- 아주 가느다란 부분(케이블, 철사, 머리카락)
- 움직이는 모든 것

잘하는 대상이라면 결과물은 장난감 수준이 아니라 정말 쓸모 있어요. 나머지는 Blender에서 메시를 손보거나 한계를 받아들여야 해요.

3D 스캔은 [iPhone용 NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-3d-scan-feature-ko&mt=8)에 들어 있어요. Apple의 Object Capture에는 LiDAR 센서가 필요해서 Pro iPhone(iPhone 12 Pro 이후)과 iPad Pro(2020년 이후 모델)에서 돌아가요.
