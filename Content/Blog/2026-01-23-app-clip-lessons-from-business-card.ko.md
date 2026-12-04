---
id: "app-clip-lessons-2026-01"
title: "좋은 App Clip 경험 만들기: NFC.cool Business Card에서 배운 것"
date: "2026-01-23"
tags: ["business-cards", "networking", "iphone"]
summary: "프라하 mDevCamp 2025에서 발표한 NFC.cool Business Card App Clip 구조 이야기를 정리했어요."
metaDescription: "NFC.cool Business Card App Clip을 만들며 배운 구조, 용량 제한, 한 번에 연락처 저장하기. 프라하 mDevCamp 2025 발표를 정리했어요."
author: "Nicolo Stanciu"
image: "/assets/images/Blog/app-clip-mdevcamp.webp"
imageAlt: "프라하 mDevCamp 2025에서 발표하는 모습"
---

2025년에 처음으로 콘퍼런스 무대에 섰어요. 주제는 몇 년 동안 붙들고 살았지만 사람들 앞에서 설명해 본 적은 없는 것으로 골랐어요. [NFC.cool Business Card](/ko/business-card/) 뒤에 있는 App Clip이 실제로 어떻게 돌아가는지예요. 발표 장소는 프라하의 mDevCamp 2025였고, 제목은 이 글과 같아요.

App Clip을 아직 못 보셨다면, NFC 태그에 갖다 대거나 QR 코드를 스캔하면 바로 열리는 iOS 앱의 작은 조각이에요. App Store를 거치지도, 설치하지도 않아요. 휴대폰을 맞대고 1초쯤 지나면 상대가 아무것도 받지 않고 NFC.cool 명함을 보게 되는 것도 App Clip 덕분이에요. 이걸 즉각적으로 느끼게 하면서도 공유한 명함 데이터를 안전하게 지키고, 누구에게도 가입을 강요하지 않으려면 겉보기보다 훨씬 많은 설계 결정이 필요해요. 발표에서는 그 결정을 하나씩 짚었어요. App Clip을 어떤 구조로 짰는지, SwiftUI가 어디서 제값을 하는지, 백엔드가 명함 데이터를 어떻게 다루는지요.

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/app-clip-lessons-from-business-card/app-clip-440w.webp" alt="갖다 댄 뒤 열린 NFC.cool Business Card App Clip: Baptiste Electrical의 Devon Baptiste 명함과 웹사이트, Facebook, YouTube 링크, 연락처 저장 버튼"><p><strong>App Clip.</strong> 갖다 대고 1초쯤 지나면 설치 없이 열리는 화면이에요.</p></li>
</ol>
</figure>

무대에서 설명해 본 건 저에게 좋은 경험이었어요. 대부분 감으로 내렸던 결정을 하나하나 근거로 설명해야 했거든요. 발표 뒤에 받은 질문은 어떤 코드 리뷰보다 날카로웠어요. 같은 문제와 씨름해 본 게 분명한 iOS 개발자들이었으니까요. 제가 자리 잡은 구조, 즉 SwiftUI로 만든 App Clip과 안전한 백엔드 API는 그 검증을 버텨 냈어요. 복도에서 나눈 이야기에서 나온 제안 몇 가지는 벌써 앱에 들어갔고요.

전체 발표는 [Slideslive](https://slideslive.com/39043369/building-a-great-app-clip-experience-lessons-from-nfccool-business-card)에서 볼 수 있어요.
