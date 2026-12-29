---
id: nfc-blog-022
title: "URL만이 아니에요: QR 코드에 담을 수 있는 것들"
date: 2024-02-17
tags: ["qr-codes", "business-cards"]
summary: "QR 코드는 URL 전용이 아니에요. Wi-Fi 정보, 캘린더 일정, 위치, vCard, 일반 텍스트까지 인코딩만 되면 무엇이든 담아요. NFC.cool의 QR 코드 생성기와 스캐너로 할 수 있는 걸 한눈에 정리했어요."
metaTitle: "QR 코드에 담을 수 있는 것: URL 그 너머"
metaDescription: "QR 코드에는 URL 말고도 Wi-Fi 정보, 연락처, 캘린더 일정, 위치를 담을 수 있어요. 데이터 종류별로 언제 쓰면 좋은지 정리한 실전 가이드예요."
ogTitle: "URL만이 아니에요: QR 코드에 담을 수 있는 것들"
ogDescription: "QR 코드에는 URL 말고도 Wi-Fi, 연락처, 캘린더, 위치를 담을 수 있어요."
image: "/assets/images/Blog/covers/tap-scan-thrive.webp"
imageAlt: "컵이 놓인 선반이 있는 카페에서 탁자 위 QR 코드를 스캔하는 iPhone"
---
QR 코드는 결국 바이트를 담는 그릇이에요. 가장 흔히 담는 건 단연 URL이지만, 규격은 무엇을 담든 신경 쓰지 않아요. Wi-Fi 정보, 캘린더 일정, 지도 위치, 연락처 카드, 일반 텍스트는 물론, 앱이 해석할 줄 아는 사용자 지정 데이터까지 다 들어가요.

NFC.cool의 QR 코드 생성기는 이 모두를 지원해요. 종류마다 스캔하면 실제로 무슨 일이 일어나는지 살펴볼게요.

---

## URL

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/tap-scan-thrive/types-440w.webp" alt="NFC.cool Tools의 QR 코드 만들기 화면: 웹 링크, Google 리뷰 링크, 텍스트, 명함, 전화번호, 이메일, SMS, 위치, FaceTime, 이벤트"><p><strong>목록 하나에 모든 종류.</strong> 링크, Wi-Fi, 연락처, 장소, 일정 모두 여기서 시작해요.</p></li>
</ol>
</figure>

가장 기본적인 경우예요. `https://example.com`을 인코딩하고 아무 카메라로나 스캔하면 기기가 링크를 열지 물어봐요. 지난 10년 사이에 나온 휴대폰이라면 다 돼요.

짧은 링크를 쓰는 것도 좋은 방법이에요. 분석용 파라미터가 잔뜩 붙은 URL이라면 짧게 줄인 주소로 QR 코드를 만드세요. 모듈 수가 줄어 덜 빽빽해지니 코드 크기가 작아지고, 멀리서도 더 잘 스캔돼요.

---

## Wi-Fi 정보

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/tap-scan-thrive/1-wifi-form-440w.webp" alt="NFC.cool Tools의 Wi-Fi QR 코드 입력 화면: 네트워크 이름, 암호, WPA/WPA2 인증, 숨겨진 네트워크"><p><strong>네트워크 정보 입력.</strong> 이름, 비밀번호, 보안 방식을 넣으세요.</p></li>
<li><img src="/assets/images/Blog/screens/tap-scan-thrive/2-wifi-code-440w.webp" alt="Guest WiFi라는 이름이 붙은 완성된 Wi-Fi QR 코드와 꾸미기용 QR 코드 스튜디오"><p><strong>코드 공유.</strong> 손님은 스캔만 하면 접속돼요. 입력할 필요가 없어요.</p></li>
</ol>
</figure>

SSID, 비밀번호, 보안 방식(WPA2, WPA3, 개방형)을 표준 형식인 `WIFI:T:WPA;S:...;P:...;;`로 인코딩해요. iOS, Android, 최신 Windows 모두 이 형식을 알아보고 접속할지 물어봐요.

손님방에 작은 카드로 인쇄해 두거나, 공유기 뒷면에 붙이거나, 카페 벽에 붙여 두세요. 손님은 스캔하고 접속하면 끝이에요. 24자짜리 비밀번호를 칠 필요가 없죠.

---

## 캘린더 일정

일정을 `BEGIN:VEVENT` 블록(iCalendar 형식)으로 인코딩해요. 스캔하면 시작 시간, 종료 시간, 장소, 설명까지 담긴 일정을 기기의 캘린더 앱에 추가할지 물어봐요.

행사 포스터, 콘퍼런스 안내판, 날짜를 미리 알리는 초대 카드에 쓰기 좋아요. 받는 사람이 웹사이트에서 일정을 찾아볼 필요 없이, 한 번 탭하면 캘린더에 들어가요.

---

## 위치

위도와 경도를 담은 `geo:` URI를 인코딩해요. 스캔하면 기본 지도 앱이 그 위치를 열어요. iOS에서는 Apple 지도, Android 휴대폰 대부분에서는 Google 지도가 열리죠.

식당, 행사장, 모임 장소 전단지나 초대장에 작은 QR 코드를 붙여 두면, 받는 사람은 탭 한 번으로 길 안내를 받아요.

---

## vCard(연락처)

URL 다음으로 흔한 형식이에요. 이름, 전화번호, 이메일, 회사, 주소, URL, 사진까지 담은 vCard를 통째로 인코딩하면 기기가 연락처로 저장할지 물어봐요.

QR 명함은 기본적으로 이렇게 작동해요. vCard QR 코드가 별도 앱 없이 어떤 휴대폰에서나 되는 것도 그래서예요. vCard는 운영체제가 이미 알고 있는 30년 된 표준이거든요.

NFC.cool 명함 방식과 비교하면 단점도 있어요. vCard QR 코드는 수정할 수 없어요. 한 번 인쇄하면 연락처 정보가 그대로 굳어 버려요. 나중에 고칠 수 있는 “하나의 원본”을 원한다면, 실시간으로 바뀌는 명함 페이지의 URL을 대신 인코딩하세요. [NFC.cool Business Card](https://apps.apple.com/app/apple-store/id6502926572?pt=106913804&ct=blog-tap-scan-thrive-ko&mt=8)가 바로 그렇게 작동하고, 진지하게 인맥을 쌓으려면 vCard QR 코드보다 이쪽을 추천하는 이유도 그거예요. [NFC.cool 디지털 명함 앱으로 할 수 있는 것](/ko/business-card/)도 확인해 보세요.

---

## 일반 텍스트

스캔했을 때 메시지, 쿠폰 코드, 수수께끼 같은 문자열을 보여 주기만 하면 된다면 일반 텍스트를 인코딩하세요. 스캐너 앱은 대부분 텍스트를 보여 주고 복사하거나 공유할지 물어봐요.

---

## 사용자 지정 데이터

어떤 앱은 사용자 지정 URL 스킴(`myapp://...`)을 등록해 두고, 그 스킴으로 인코딩된 QR 코드를 알아봐요. NFC.cool 스캐너도 이를 존중해요. 데이터를 읽은 뒤 등록된 앱에 넘겨주는데, iOS나 Android가 유니버설 링크를 처리하는 방식과 같아요.

---

## 스캔하는 쪽에서는

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/tap-scan-thrive/scanner-440w.webp" alt="인쇄된 카드에서 코드를 찾은 NFC.cool Tools QR 스캐너와 완료 버튼"><p><strong>스캔.</strong> 카메라를 비추면 앱이 데이터를 읽고 알맞은 동작을 제안해요.</p></li>
</ol>
</figure>

NFC.cool 스캐너는 위의 형식을 모두 읽고 각각에 맞는 동작으로 연결해요. URL은 브라우저에서 열고, vCard는 저장할지 묻고, Wi-Fi는 접속할지 묻고, 위치는 지도에서 열어요. 모든 스캔 기록을 기기에 남겨 두기 때문에, 콘퍼런스에서 메뉴판 30개를 스캔한 뒤 그중 하나를 다시 보고 싶을 때도 편해요.

QR 코드 생성기와 스캐너는 [iPhone용 NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-tap-scan-thrive-ko&mt=8)와 [Android용 NFC.cool Tools](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-tap-scan-thrive-ko)에 모두 들어 있어요.
