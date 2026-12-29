---
id: "nfc-app-blocker-2026-12"
title: "SNS 앱을 차고에 둔 NFC 태그로 잠가 버렸어요"
date: "2026-12-06"
tags: ["iphone", "nfc-tags", "announcements"]
summary: "NFC.cool Tools의 NFC 앱 차단기는 고른 앱을 Apple 스크린 타임의 차단 화면 뒤에 잠가 두고, NFC 태그를 스캔해야만 다시 열어 줘요. 제 태그는 차고에 있어요. 어떻게 작동하는지, iPhone에서 어떻게 설정하는지 소개할게요."
image: "/assets/images/Blog/covers/nfc-app-blocker-iphone.webp"
imageAlt: "황동 자물쇠와 NFC 태그, 소셜 미디어가 잠겼다고 알려 주는 iPhone"
author: "Nicolo Stanciu"
metaTitle: "iPhone용 NFC 앱 차단기: 아무 NFC 태그로 앱 잠그기"
metaDescription: "NFC 태그를 스캔해야 풀리도록 iPhone의 SNS 같은 앱을 잠가요. 태그는 아무거나 되고, 설정은 1분이면 끝나요. NFC.cool은 어떤 앱인지 몰라요."
ogTitle: "제 SNS를 여는 유일한 열쇠는 차고에 있어요"
ogDescription: "NFC 앱 차단기는 NFC 태그를 스캔할 때까지 자꾸 손이 가는 앱을 잠가요. 태그는 걸어가야 닿는 곳에 두세요."
---
지금 제 SNS 앱은 잠겨 있어요. 하나를 열면 피드 대신 차단 화면이 뜨고, 그 화면을 걷어 낼 수 있는 건 차고에 둔 NFC 태그 하나뿐이에요.

그래서 엄지가 그 아이콘 쪽으로 슬금슬금 갈 때마다 선택해야 해요. 차고까지 걸어가서 태그를 스캔하거나, 휴대폰을 내려놓거나. 대부분은 휴대폰을 내려놓아요. 바로 그게 핵심이에요.

NFC로 딱 이런 일을 하는 앱 차단기가 자꾸 눈에 띄었고, 그 아이디어가 머릿속에서 떠나지 않았어요. 몇백 원짜리 태그를 현실에서 쓸모 있는 물건으로 바꾸는 일은 제가 NFC.cool을 만들면서 가장 즐거워하는 부분이라, 저만의 방식으로 직접 만들어 봤어요. 이름은 **NFC 앱 차단기**이고, iPhone용 [NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-ko&mt=8) 새 버전에 들어 있어요.

---

## 타이머보다 태그가 나은 이유

iPhone에는 이미 스크린 타임 제한이 있어요. 저도 설정해 봤고, 아마 여러분도 해 보셨을 거예요. 문제는 제한을 무시하는 방법이 바로 그 화면에 함께 떠 있다는 거예요. 탭 한 번이면 제한을 넘길 수 있으니, 정작 제한이 필요한 순간에 제한이 지고 말아요.

태그를 쓰면 잠금을 푸는 대가가 달라져요. 더는 탭 한 번이 아니라 직접 걸어가야 하는 일이 되거든요. 그리고 걸어가는 도중 어딘가에서 대개 깨닫게 돼요. 애초에 그렇게까지 스크롤하고 싶었던 건 아니라는 걸요.

과자를 찬장 맨 위 칸에 올려 두는 것과 같은 요령이에요. 먹으려면 얼마든지 꺼내 먹을 수 있어요. 다만 정말 먹고 싶어야 하죠.

이걸 위해 전용 NFC 장치를 따로 사라고 하는 앱 차단기도 있어요. NFC 앱 차단기는 특별한 하드웨어가 필요 없어요. [스티커든 키링이든 카드든](/ko/blog/ultimate-nfc-tag-guide/#폼-팩터와-인식-거리) 어떤 NFC 태그든 돼요. 앱이 태그를 [칩 ID](/ko/blog/ultimate-nfc-tag-guide/#uid)로 알아보기 때문에 태그에 아무것도 쓸 필요가 없어요. 아직 태그가 없다면 [NFC 태그 입문 가이드](/ko/blog/nfc-tags-beginners-guide/)에 어떤 태그를 사면 되는지 정리해 뒀어요.

---

## 1분이면 끝나는 설정

[NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-ko&mt=8)를 열고 NFC 탭으로 가면 **NFC 앱**에서 [NFC 알람](/ko/blog/nfc-alarm-clock/) 바로 옆에 **NFC 앱 차단기**가 있어요.

1. **스크린 타임 접근 허용.** NFC 앱 차단기는 [Apple의 스크린 타임 API](https://developer.apple.com/documentation/familycontrols)로 만들었기 때문에 iOS가 한 번 물어봐요. 허용해 주면 돼요.
2. **프로필 만들기.** 이름을 붙이고(제 프로필은 “SNS”예요), Apple의 선택기에서 잠글 대상을 고르세요. 앱을 하나씩 고를 수도 있고, 카테고리 전체나 웹사이트를 고를 수도 있어요.
3. **태그 등록.** iPhone을 태그에 갖다 대고 이름을 붙이세요. 제 태그 이름은 “차고”예요. 프로필 하나에 태그를 최대 네 개까지 등록할 수 있어요. **잠금 해제에 모든 태그 필요**를 켜지 않는 한, 그중 아무 태그로나 잠금이 풀려요.
4. **잠그기.** 태그를 스캔하면 앱이 잠겨요.

선택해서 쓰는 기능이 하나 더 있어요. 앱이 태그에 잠금 해제 링크를 써 줄 수 있어요. iPhone XS 이후 모델은 [백그라운드에서 태그를 읽기](/ko/blog/nfc-on-iphones-insider-look/) 때문에, 태그에 링크가 들어 있으면 휴대폰을 갖다 대기만 해도 앱을 먼저 열 필요 없이 바로 잠금 해제 화면이 열려요.

<figure class="phone-figure" data-layout="stage">
<figcaption>프로필 하나, 태그 하나</figcaption>
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/1-home-440w.webp" alt="NFC.cool Tools의 NFC 앱 차단기 화면: Social media 프로필, Garage 태그, Off 상태, Add profile 행, 아직 참아낸 기록이 없는 This week"><p><strong>프로필 만들기.</strong> 잠그고 싶은 앱 묶음마다 프로필을 하나씩 만드세요.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/2-profile-440w.webp" alt="Social media 프로필을 위한 Apple 스크린 타임 선택기, Social 카테고리에서 앱 4개를 고른 상태"><p><strong>앱 고르기.</strong> 앱은 Apple의 선택기가 보여 줘요. 어떤 앱을 골랐는지 NFC.cool은 전혀 몰라요.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/3-tag-440w.webp" alt="새 프로필의 열쇠 태그 목록: 칩 ID로 등록된 Garage 태그, Locks itself 옵션, 켜져 있는 Strict mode"><p><strong>태그 등록.</strong> 어떤 NFC 태그든 되고, 칩 ID로 알아봐요.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/4-locked-440w.webp" alt="Social media가 잠긴 화면: 잠금을 해제하려면 Garage 태그를 스캔하라는 안내, 그 아래 잠기는 앱 Threads, Instagram, Facebook, TikTok과 Scan tag 버튼"><p><strong>잠김.</strong> 이제부터는 차고 태그로만 앱을 다시 열 수 있어요.</p></li>
</ol>
</figure>

---

## 잠긴 앱을 열면 생기는 일

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/5-block-screen-440w.webp" alt="Instagram 위에 뜬 차단 화면: Instagram이 잠겨 있고 Social media에 포함되어 있으며 Garage 태그로 잠금을 해제할 수 있다는 안내, Scan tag와 More options 버튼, Dynamic Island의 잠금 타이머"><p><strong>차단 화면.</strong> 프로필과 태그 이름이 나와서 어디로 걸어가야 할지 알 수 있어요.</p></li>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/6-more-options-440w.webp" alt="차단 화면의 More options 메뉴: 5 minute break, Emergency unlock, Not now, Cancel"><p><strong>추가 옵션.</strong> 엄격 모드가 아닌 프로필에서는 휴식이나 긴급 잠금 해제를 고를 수 있어요.</p></li>
</ol>
</figure>

여기서부터가 진짜예요. 잠긴 앱을 탭하면 iOS가 앱 대신 차단 화면을 보여 줘요. 앱 이름, 그 앱이 속한 프로필, 잠금을 푸는 태그가 나오고, 버튼이 세 개 있어요.

- **태그 스캔**을 누르면 바로 스캔할 수 있는 상태로 NFC.cool이 열려요. 그다음엔 태그까지 걸어가면 돼요.
- **나중에**를 누르면 앱이 닫혀요.
- **추가 옵션**에서는 짧은 휴식이나 긴급 잠금 해제를 고를 수 있어요. 엄격한 프로필이 아닐 때만요. 자세한 건 아래에서 이야기할게요.

잠긴 앱을 열었다가 잠긴 채로 둘 때마다 앱이 **참아냄**을 하나씩 세요. 이 숫자가 생각보다 마음에 들어요. 휴대폰을 *덜* 쓸수록 올라가는, 제 휴대폰에서 유일한 숫자거든요.

---

## 스캔하지 않고 잠그기

프로필을 잠그는 가장 확실한 방법은 태그를 스캔하는 거지만, 매번 잊지 않고 챙기기는 어려워요. 그래서 프로필이 알아서 잠기게 할 수도 있어요.

- **일정에 따라.** 요일과 시간대를 고르세요. 예를 들어 평일 9:00~17:00처럼요. 시간대가 끝나면 잠금도 끝나요.
- **집중 모드와 함께.** iOS 설정에서 NFC.cool을 집중 모드 필터로 추가하고 프로필을 고르세요. 그 집중 모드가 켜져 있는 동안 계속 잠겨 있어요.
- **밤새, NFC 알람을 끌 때까지.** 저녁에 정해 둔 시각에 프로필이 잠기고, 아침에 NFC 알람의 마지막 태그를 스캔하면 풀려요. 침대에서 일어나는 것 자체가 열쇠가 되는 셈이에요.
- **iPhone의 다른 곳에서.** 제어 센터, 동작 버튼, 위젯, Siri, 단축어 앱 어디서든 프로필을 잠글 수 있어요. Siri에게 물어보면 잠겨 있는지, 얼마나 오래 잠겨 있었는지도 알려 줘요.

이 모든 걸 하나로 묶는 규칙이 있어요. 잠금을 일찍 끝내려면 언제나 태그가 필요해요. 일정은 시간대가 끝나면, 집중 모드 잠금은 집중 모드가 꺼지면 끝나지만, 그 전에 풀고 싶다면 걸어가야 해요. 프로필이 잠겨 있는 동안에는 잠금 화면의 실시간 현황에 얼마나 오래 잠겨 있었는지 표시돼요.

---

## 엄격 모드와 빠져나갈 길

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/7-emergency-440w.webp" alt="Emergency unlock 화면: 반쯤 입력된 문장 I am unlocking Social media without my tag, 그 아래 Unlock Social media 버튼"><p><strong>긴급 잠금 해제.</strong> 문장을 입력하면 태그 없이 들어갈 수 있어요. 하루에 한 번만요.</p></li>
</ol>
</figure>

새 프로필은 **엄격 모드**로 시작해요. 실제로 효과가 있는 건 이쪽이니까요. 엄격한 프로필이 잠겨 있는 동안에는 휴식도 긴급 잠금 해제도 없고, 휴대폰에서 어떤 앱도 삭제할 수 없어요. NFC.cool도 예외가 아니에요. 열쇠는 태그 하나뿐이에요.

좀 더 느슨한 프로필을 원하면 엄격 모드를 끄세요. 그러면 빠져나갈 길이 두 가지 생겨요.

- **휴식**은 5분, 10분, 15분 중에서 고르고, 하루에 쓸 수 있는 횟수도 정해 둬요. 차단 화면에서 시작하고, 휴식이 끝나면 잠금이 저절로 다시 걸려요.
- **긴급 잠금 해제**는 태그를 잃어버렸거나 정말 미룰 수 없는 일이 생겼을 때를 위한 거예요. “태그 없이 SNS의 잠금을 해제해요.” 같은 문장을 한 글자씩 입력해야 하고, 다음 긴급 잠금 해제는 24시간 뒤에야 쓸 수 있어요.

NFC 알람의 긴급 중단과 같은 생각이에요. 빠져나가는 데 드는 수고가 걸어가는 수고와 비슷해야 해요.

그렇다고 빠져나갈 길이 아예 없는 잠금은 좋은 생각이 아니에요. 그래서 앱에도 분명히 적어 뒀고, 여기서도 똑같이 말할게요. iOS 설정에서는 언제든 NFC.cool의 스크린 타임 접근을 끌 수 있고, 그러면 모든 잠금이 끝나요. Apple이 정한 규칙이고, 저는 옳은 규칙이라고 생각해요. 엄격 모드는 잠깐 게을러지는 순간을 이겨 낼 만큼 잠금을 단단하게 만들어 줄 뿐, 휴대폰 자체보다 강하게 만들지는 않아요.

---

## NFC.cool이 절대 보지 못하는 것

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/nfc-app-blocker-iphone/8-week-440w.webp" alt="NFC 앱 차단기의 This week 화면: 2번 참아냈다는 기록, 참아낸 횟수와 잠금 해제 차트, 잠긴 앱의 스크린 타임 수치"><p><strong>이번 주.</strong> 참아낸 횟수 옆에 iOS가 혼자만 아는 스크린 타임 수치가 나란히 있어요.</p></li>
</ol>
</figure>

어떤 앱을 끊기 힘들어하는지 아는 앱이라면 사용자에 대해 많은 걸 아는 셈이에요. 그래서 이 기능은 최대한 적게 알도록 만들었어요. 앱은 Apple의 선택기에서 고르고, 그 이름을 화면에 보여 주는 것도 iOS예요. 어떤 앱을 골랐는지 NFC.cool은 끝까지 알 수 없어요.

주간 리포트도 마찬가지예요. **이번 주**에서는 잠긴 앱에 쓴 시간과 그 앱을 몇 번이나 열었는지 볼 수 있어요. 이 수치는 iOS가 앱 안에 비공개로 그려 주는 것이라 NFC.cool에는 절대 전달되지 않아요. 그 옆에는 NFC 앱 차단기가 직접 센 횟수가 있어요. 잠금, 태그로 잠금 해제, 휴식, 긴급 잠금 해제, 그리고 참아낸 횟수예요.

---

## 태그는 어디에 둘까

잠금이 얼마나 센지는 결국 태그까지의 거리로 정해져요. 바로 옆 책상 위에 있으면 과속 방지턱 정도예요. 차고에 있으면 정말 마음을 먹어야 하죠. 가기 조금 귀찮은 곳을 고르세요. 다만 너무 귀찮아서 결국 태그를 떼어 주머니에 넣고 다니게 될 정도는 아니어야 해요.

NFC 앱 차단기는 [App Store의 NFC.cool Tools](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-nfc-app-blocker-iphone-ko&mt=8)에 들어 있어요. 제 태그는 차고에 있어요. 여러분은 어디에 두실 건가요?
