---
id: nfc-blog-011
title: "OpenPrintTag: 휴대폰으로 3D 프린팅 스마트 스풀 읽고 쓰기"
date: 2026-03-29
tags: ["nfc-tags", "automation"]
summary: "OpenPrintTag은 스마트 필라멘트 스풀을 위한 개방형 표준이에요. 작동 방식과 저장되는 데이터, 그리고 휴대폰 하나로 OpenPrintTag NFC 태그를 읽고 쓰는 법을 알아보세요."
image: "/assets/images/Blog/covers/openprinttag-read-write-nfc-spools-phone.webp"
imageAlt: "NFC 태그가 붙은 주황색 3D 프린팅 필라멘트 스풀과 소재 정보를 보여 주는 iPhone"
metaTitle: "OpenPrintTag: 휴대폰으로 3D 프린팅 스마트 스풀 읽고 쓰기"
metaDescription: "OpenPrintTag과 NFC로 3D 프린팅 필라멘트 스풀을 관리하세요. 전용 앱 없이 iPhone이나 Android로 소재 데이터를 읽고, 쓰고, 추적해요."
ogTitle: "OpenPrintTag: NFC로 만드는 3D 프린팅 스마트 스풀"
ogDescription: "휴대폰으로 OpenPrintTag NFC 스풀을 읽고 쓰는 완벽 가이드. 어떤 프린터, 어떤 필라멘트 브랜드에서도 돼요."
---
3D 프린팅을 한다면 아마 이런 경험이 있을 거예요. 선반 가득 쓰다 만 스풀이 있는데 각각 필라멘트가 얼마나 남았는지 모르고, 라벨 없는 스풀 하나는 PETG인지 PLA인지 시험 출력을 해 보기 전에는 알 길이 없죠. 저도 겪어 봤어요. 작지만 자꾸 반복되는 이런 불편이야말로 NFC가 정말 잘 해결하는 문제예요.

OpenPrintTag이 바로 그 일을 해요. [Prusa Research](https://www.prusa3d.com)가 만든 오픈 소스 NFC 표준으로, 호환되는 NFC 태그라면 무엇이든 필라멘트 스풀용 스마트 라벨로 바꿔 줘요. 소재 종류, 브랜드, 색상, 남은 무게가 모두 스풀에 바로 저장되고, 휴대폰을 잠깐 갖다 대면 읽을 수 있어요.

클라우드도, 폐쇄적인 생태계도, 인터넷도 필요 없어요. 저는 NFC 태그를 읽고 쓰는 앱 NFC.cool을 오랫동안 만들어 왔는데, 이런 표준을 정말 좋아해요. 데이터를 태그에 담아 두고 어디서든 작동하게 하니까요. 원리가 무엇인지, 그리고 제가 휴대폰 하나로 OpenPrintTag 스풀을 어떻게 읽고 쓰는지 소개할게요.

---

## OpenPrintTag이란?

OpenPrintTag은 3D 프린팅 소재를 위한 범용 개방형 데이터 형식이에요. 제조사마다 서로 호환되지 않는 스마트 스풀 시스템을 따로 만드는 대신, 누구나 쓸 수 있는 표준 하나를 정해요. 제조사마다 따로 노는 상황은 NFC 세계의 다른 곳에서도 숱하게 봐 왔어요. 필라멘트 제조사, 프린터 제조사, 슬라이서 소프트웨어, 그리고 NFC.cool 같은 앱까지 누구나 이 표준을 쓸 수 있어요.

핵심 원칙이자, 제가 주목할 만하다고 보는 이유는 이래요.

- **오픈 소스:** MIT 라이선스로 공개돼 있어서 누구나 무료로 구현할 수 있고 라이선스 비용도 없어요
- **처음부터 오프라인:** 모든 데이터가 태그 자체에 있어서 클라우드 서비스가 필요 없어요
- **다시 쓰기 가능:** 출력하면서 남은 필라멘트 양을 업데이트하고, 태그를 새 스풀에 다시 쓸 수 있어요
- **범용:** 브랜드와 생태계를 가리지 않고 작동해요
- **FFF(필라멘트)와 SLA(레진) 모두 지원**

Prusament, Voron, Fillamentum, 3DXTech, SimplyPrint, PrintedSolid를 비롯해 22곳이 넘는 기업과 단체가 관심을 보였어요. 전체 사양은 [specs.openprinttag.org](https://specs.openprinttag.org)에서 볼 수 있어요.

---

## OpenPrintTag에는 어떤 데이터가 저장될까?

제 마음을 사로잡은 부분이 여기예요. OpenPrintTag은 이름 하나 적힌 라벨이 아니에요. 스풀에 관해 알고 싶은 거의 모든 항목을 담은, 제대로 구조화된 데이터 형식이에요. 실제로 출력을 해 본 사람들이 사양을 썼다는 게 확실히 보여요.

**소재 식별:**
- 소재 분류(필라멘트 또는 레진)
- 소재 종류(PLA, PETG, ABS, TPU, ASA, PC, PA6 외 30여 가지)
- 소재 이름(예: “PLA Galaxy Black”)
- 브랜드 이름(예: “Prusament”)
- 소재 속성 태그: 연마성, 전도성, 야광, 식품 안전, ESD 안전, 유연성 등 68가지가 넘는 속성

**무게와 길이 추적:**
- 공칭 무게(표시된 값, 예: 1000g)
- 실제 무게(이 스풀을 직접 잰 값)
- 필라멘트 길이(공칭값과 실제값, mm 단위)
- 빈 스풀 무게(스풀 무게를 재서 남은 소재를 계산할 수 있어요)
- 사용한 무게(출력하면서 업데이트해요. 스풀을 진짜 “스마트”하게 만드는 항목이에요)

**색상:**
- RGBA 형식의 기본 색상
- 보조 색상 최대 5개(멀티컬러, 갤럭시, 그러데이션 필라멘트용)
- 투과 거리(불투명도 값, [HueForge](https://shop.thehueforge.com/) 작업에 유용해요)

**메타데이터:**
- 제조일과 유통 기한
- 원산지
- 브랜드, 소재, 개별 스풀의 UUID
- 쓰기 보호 설정

사양에는 레진 전용 항목도 있어요. 예를 들어 `last_stir_time`은 출력 전에 레진을 마지막으로 저은 시각을 기록해요. 이런 세부 사항을 보면, 사양을 만든 사람들이 젓지 않은 레진 때문에 실제로 고생해 봤다는 게 느껴져요.

---

## 태그: 흔한 NFC 스티커와는 달라요

뭔가 사기 전에 꼭 짚고 넘어갈 기술적인 부분이 있어요. **OpenPrintTag은 ISO 15693(NFC-V) 태그용으로 설계됐고**, 구체적으로는 **NXP ICODE SLIX와 ICODE SLIX2** 칩을 대상으로 해요. NFC Forum Type 5 태그로, 일반 NFC-A 태그보다 인식 거리가 훨씬 길어요. 전용 리더기를 쓰면 최대 1.5m까지 읽혀요. 대부분의 프로젝트에 쓰는 저렴한 NTAG 스티커만 사 봤다면, 이건 전혀 다른 계열의 태그예요. 태그의 전체 지형은 [iPhone용 NFC 태그 종류](/ko/blog/nfc-tag-types-for-iphones/)에서 정리했어요.

왜 NFC-V일까요? 프린터에 내장된 NFC 리더기는 스풀이 어느 방향으로 돌아가 있든 감지해야 해요. NFC-V는 인식 거리가 길어서 태그 위치를 정확히 맞추지 않아도 되거든요. 영리한 설계예요.

**일반 NTAG 스티커는 어떨까요?** OpenPrintTag 데이터 형식은 NDEF 기반이라, NFC.cool 같은 휴대폰 앱은 NTAG213/215/216을 포함해 어떤 NFC 태그에든 OpenPrintTag 데이터를 읽고 쓸 수 있어요. 저도 해 봤고, 휴대폰끼리 읽는 데는 문제없어요. 하지만 **프린터 하드웨어와 Prusa 앱 같은 앱은 NFC-V 태그만 인식해요**. 그러니 태그를 붙인 스풀을 프린터 내장 리더기에서도 쓰고 싶다면 ICODE SLIX2 태그를 쓰세요. 아마 많은 분이 저지를 실수인데, 이 용도로 NTAG213을 한 봉지 사지는 마세요.

빈 태그를 산다면 꼭 **ICODE SLIX2**나 **ISO 15693**이라고 적힌 걸 찾으세요. 호환 태그는 [Amazon 미국](https://amzn.to/3LTh1fT)이나 [Amazon 유럽](https://amzn.to/4oJpQr4)에서 구할 수 있어요(제휴 링크).

---

## 휴대폰으로 OpenPrintTag 읽고 쓰는 법

<figure class="phone-figure" data-layout="float">
<ol>
<li><img src="/assets/images/Blog/screens/openprinttag-read-write-nfc-spools-phone/write-440w.webp" alt="NFC.cool Tools의 OpenPrintTag 화면. Northline Filaments PLA Matte, 1.75mm, 필라멘트(FFF)로 채워져 있어요"><p><strong>스풀 태그 쓰기.</strong> 소재 정보를 입력하고 NFC 버튼을 탭한 다음 태그를 휴대폰에 갖다 대세요.</p></li>
</ol>
</figure>

OpenPrintTag을 다루는 데 Prusa 프린터나 특별한 하드웨어는 필요 없어요. 휴대폰 하나면 돼요. 제가 가장 만들고 싶었던 게 이 부분이에요. 주머니 속 휴대폰만큼 쉽게 쓸 수 있는 NFC 리더기는 없으니까요.

NFC.cool Tools는 [iOS](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-openprinttag-read-write-nfc-spools-phone-ko&mt=8)와 [Android](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-openprinttag-read-write-nfc-spools-phone-ko) 모두에서 OpenPrintTag을 기본으로 지원하고, 이 기능은 완전히 무료로 만들었어요.

**태그 읽기:**
1. NFC.cool Tools를 여세요
2. 스풀의 NFC 태그에 휴대폰을 가까이 대세요
3. NFC.cool이 OpenPrintTag 형식을 자동으로 알아봐요
4. 소재, 브랜드, 색상, 무게, 길이, 속성 등 구조화된 데이터를 확인하세요

**태그 쓰기:**
1. 빈 ICODE SLIX2 태그를 스풀에 붙이세요
2. NFC.cool을 열고 NFC 앱 섹션에서 OpenPrintTag으로 가세요
3. 종류, 브랜드, 색상, 무게, 길이 등 소재 정보를 입력하세요
4. 탭해서 쓰세요

**남은 소재 업데이트하기:**
출력이 끝나면 태그의 사용한 무게 항목을 업데이트하세요. 다음에 스캔하면 필라멘트가 정확히 얼마나 남았는지 알 수 있어요. 짐작할 필요도, 무게를 잴 필요도 없어요. 스마트 스풀을 신기한 장난감에서 제가 진짜로 믿고 쓰는 도구로 바꿔 주는 게 바로 이 부분이에요.

내부가 궁금하다면 전문가 모드에서 원시 NDEF 레코드를 살펴볼 수 있어요. 태그를 디버깅하거나 데이터 구조를 검증할 때 유용해요. 태그 쓰기 자체가 처음이라면 [iPhone으로 NFC 태그 쓰는 법](/ko/blog/write-nfc-tags-iphone/)에서 기초를 설명해요.

---

## 왜 휴대폰을 쓸까?

Prusa 프린터에는 NFC 리더기가 내장되기 시작했고, [SpoolSense](https://github.com/SpoolSense)(ESP32 기반 오픈 소스 리더기) 같은 프로젝트도 전용 하드웨어를 내놓고 있어요. 그런데 왜 굳이 휴대폰일까요? 제 생각은 이래요.

- **어떤 프린터든 돼요:** Voron, Bambu Lab, Creality, Ender, 뭘 쓰든 상관없어요
- **어떤 필라멘트에든 태그를 쓸 수 있어요:** Prusament는 태그가 붙어서 나오지만, Fillamentum, eSUN, Hatchbox 등 다른 브랜드도 직접 태그를 붙이면 돼요
- **프린터에서 떨어진 곳에서도 재고를 관리해요:** 책상에서, 보관함에서, 메이커 스페이스에서 스풀을 스캔하세요
- **태그를 디버깅해요:** 프린터가 태그를 못 읽을 때 휴대폰으로 스캔해서 실제로 뭐가 들어 있는지 확인하세요. 제가 가장 많이 쓸 용도예요
- **추가 하드웨어가 필요 없어요:** 휴대폰에는 이미 NFC 리더기가 있고, 그게 핵심이에요

---

## 실제 활용 사례

**개인 재고 관리:** 가진 스풀마다 태그를 붙이세요. 출력을 계획할 때 상자를 하나도 열지 않고 스풀을 스캔해서 소재 종류, 남은 길이, 색상을 확인할 수 있어요.

**남은 필라멘트 추적:** 출력 전후로 스풀 무게를 재서 태그의 사용한 무게를 업데이트하세요. “이 스풀로 14시간짜리 출력이 될까?” 하는 불안은 이제 끝이에요.

**메이커 스페이스나 팀에서:** 스풀에 소재 정보를 담은 태그를 붙여 두면 작업실의 누구든 스캔해서 알아볼 수 있어요. 정체불명의 필라멘트는 이제 없어요.

**필라멘트 테스트 메모:** 특정 스풀에 딱 맞는 온도를 찾았나요? 다음을 위해 태그에 메모를 남겨 두세요.

**멀티컬러와 특수 소재:** OpenPrintTag은 스풀 하나에 최대 6가지 색상과 68가지가 넘는 속성 태그를 지원해요. 탄소 섬유가 든 야광 PETG에도 마침내 연마성 표시까지 빠짐없이 제대로 된 라벨을 붙일 수 있어요.

---

## 생태계가 커지고 있어요

OpenPrintTag은 아직 초기 단계지만, 기세는 진짜예요.

- **Prusament**는 모든 스풀에 OpenPrintTag NFC 태그를 붙여서 출고해요
- **Prusa 프린터**에 NFC 리더기가 기본으로 들어가고 있어요
- SpoolSense(ESP32 기반) 같은 **오픈 소스 하드웨어 리더기**가 커뮤니티에서 나오고 있어요
- **22곳이 넘는 기업**이 이니셔티브에 참여했어요
- **NFC.cool**은 iOS와 Android 모두에서 OpenPrintTag을 완전히 지원하는 유일한 범용 NFC 앱이에요. 제가 직접 쓰고 싶어서 넣었어요

3D 프린팅 업계에 스마트 스풀용 개방형 표준이 필요하다는 건 몇 년째 지켜봐 왔고, 폐쇄적인 시도가 몇 번 나왔다 사라지는 것도 봤어요. OpenPrintTag은 제가 본 것 중 가장 믿음이 가요. 대형 제조사가 밀고 있고, 완전한 오픈 소스이고, 이미 실제 제품에 실려 나오고 있어요. 이런 조합은 흔치 않아서, 저라면 여기에 걸겠어요.

---

## 시작하기

**준비물:**
- iPhone 7 이후 모델, 또는 NFC가 있는 Android 휴대폰
- NFC.cool Tools([App Store](https://apps.apple.com/app/apple-store/id1249686798?pt=106913804&ct=blog-openprinttag-read-write-nfc-spools-phone-ko&mt=8) / [Google Play](https://play.google.com/store/apps/details?id=cool.nfc&referrer=utm_source%3Dnfc.cool%26utm_medium%3Dblog%26utm_campaign%3Dblog-openprinttag-read-write-nfc-spools-phone-ko)), 무료이고 OpenPrintTag 포함
- 빈 ICODE SLIX2 / ISO 15693 NFC 태그([Amazon 미국](https://amzn.to/3LTh1fT) / [Amazon 유럽](https://amzn.to/4oJpQr4), 제휴 링크)
- 태그를 붙일 필라멘트 스풀 몇 개

이게 전부예요. 5분이면 첫 스풀이 스마트 스풀이 될 수 있어요. NFC 자체가 처음이라면 [NFC 태그 입문 가이드](/ko/blog/nfc-tags-beginners-guide/)부터 보시길 권해요. NFC.cool Tools가 OpenPrintTag 말고도 무엇을 할 수 있는지는 [NFC 읽기 및 쓰기 기능 페이지](/ko/features/nfc-reader-writer/)에서 확인하세요.

*OpenPrintTag은 Prusa Research의 오픈 소스 이니셔티브예요. NFC.cool은 이 표준을 독립적으로 지원해요. 자세한 내용은 [openprinttag.org](https://openprinttag.org)에서 확인하세요.*
