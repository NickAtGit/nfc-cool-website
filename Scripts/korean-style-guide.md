# NFC.cool - Korean (`ko`) translation style sheet

The `ko` locale has NO existing corpus. These rules ARE the register. Follow them literally;
inconsistency between files is what makes a site read as machine-translated, more than any
single awkward sentence. `Landing.ko.yaml` and `About.ko.md` were translated first as the
anchors: when this sheet is silent, match them.

Decisions already settled with Nico (do not relitigate):
- **Register: 해요체 everywhere.** Landing, feature pages, marketing pages, pricing, blog,
  UI strings: one voice, the friendly-polite one modern Korean app makers (Toss, Kakao,
  Apple Korea's support pages in places) use. A `-습니다`/`-ㅂ니다` sentence ending in prose is a
  lint WARNING, `-습니까` and `-십시오` are ERRORS. Noun-ending labels (`NFC 태그 읽기`) are fine
  for headings, buttons, table cells and list items that are not sentences.
- **Never `당신`, never `너`/`네가`.** `당신` in marketing copy reads as a translated
  "you" (in real Korean it is intimate or confrontational). Korean drops the pronoun; the
  verb ending already addresses the reader. Hard error.
- **Quotes: `“…”`**, nested `‘…’`. `ko` IS listed in `i18n.yaml`'s `lint.quoteStyle`, so an
  ASCII `"` in prose is a hard error.
- **No em dash, en dash or `―`.** Korean uses dashes rarely anyway; restructure (§5).
- **Spacing (띄어쓰기) is the single loudest native tell.** §4.1. Korean, unlike Japanese and
  Chinese, separates words with spaces, and the rules are strict.

---

## 1. The voice

Nico writes in first person as the actual developer: "I built", "I've seen", "I sent in a
gripe". Korean keeps that with the humble `저`: `제가 만들었어요`, `저는 이렇게 써요`,
`제 경험으로는`. Never `나`/`내가` (too casual for 해요체 to a stranger), never `우리`/`저희`
for Nico alone (he is one person; `저희` only where the English says "we" about a team).

Address the reader WITHOUT a pronoun. The imperative is `-세요`, a suggestion `-해 보세요`,
a statement `-할 수 있어요` (sparingly, see §3.1). Where English contrasts "your data, not
mine", say `데이터는 여러분 기기에만 남아요` or rephrase; `여러분` is acceptable in the blog,
once or twice per post at most.

Not corporate, not breathless. No exclamation marks unless the English has one, and even
then often a `요.` is enough. No decorative emojis in any locale, ever. No internet slang
(`ㅋㅋ`, `꿀팁`, `갓성비`, `찐`).

---

## 2. Glossary - these renderings are FIXED across every file

The apps' own Korean strings are dumped (English to Korean) by the command in §9. Use them
to name a SCREEN or BUTTON the reader will see. They are machine-made in places and
inconsistent (`객체`/`개체`, `암호`/`비밀번호`), so for running prose this table wins.

| English | Korean | Notes |
| --- | --- | --- |
| NFC tag / tags | **NFC 태그** | space, no hyphen (`NFC-태그` is an error); Korean does not pluralise: `NFC 태그 세 개`, never `태그들` |
| to read (a tag) | **읽다** / **읽기** | `태그를 읽어요` |
| to write (a tag) | **쓰다** / **쓰기** | matches the app's `쓰기`; `태그에 링크를 써요`. `기록하다` only for logs |
| to scan (camera: QR, barcode, doc, 3D) | **스캔하다** | `QR 코드를 스캔해요`. NFC is read, not scanned, except in the app's own label `스캔` |
| to hold the phone to a tag (the NFC gesture) | **갖다 대다** | `iPhone을 태그에 갖다 대세요`. NEVER `탭하다` for the NFC gesture |
| one NFC tap, a read | **한 번 대기** / **태그할 때마다** | `한 번 대면 끝나요`, `태그할 때마다 숫자가 올라가요` |
| to tap (a UI button) | **탭하다** | Apple Korea's own word: `설정을 탭하세요` |
| app | **앱** | never `어플`, `어플리케이션`; `애플리케이션` only in legal text |
| link | **링크** | |
| to download | **다운로드하다** / **받다** | `App Store에서 받으세요` |
| backup / to back up | **백업** / **백업하다** | |
| restore | **복원** / **복원하다** | Amiibo: `백업과 복원`, never `복제` (§7) |
| digital business card | **디지털 명함** | the app keeps its Latin name: `NFC.cool Business Card` |
| lead capture | **연락처 수집** | not `리드 캡처`; `리드` only where the English is talking sales pipeline |
| Conference Mode | **회의 모드** | the app's own label |
| free | **무료** | |
| subscription | **구독** | |
| feature | **기능** | never `피처` |
| settings | **설정** | |
| to turn on / off | **켜다** / **끄다** | |
| privacy | **개인정보 보호** | the legal page is `개인정보 처리방침` |
| device | **기기** | never `디바이스` in prose |
| user | **사용자** | never `유저` |
| password | **비밀번호** | pinned; the app also says `암호`, do not mix |
| encryption / key | **암호화** / **키** | |
| Shortcuts (the app) | **단축어** | Apple's Korean name; one shortcut = `단축어` too |
| Apple Wallet / Google Wallet | **Apple 지갑** / **Google 월렛** | each company's own Korean name; a pass = `패스` |
| App Store / Google Play | keep Latin | `App Store에서`, `Google Play에서` |
| QR code | **QR 코드** | space, no hyphen |
| barcode | **바코드** | |
| document scanner | **문서 스캐너** | app label |
| room scanner | **룸 스캐너** | app label; in prose `방 스캔` is fine |
| 3D object scanner | **3D 스캐너** | `3D 객체` (never `개체`) in prose |
| Tap Counter | **탭 카운터** | app label for the feature name; in prose `태그 횟수` |
| webhook | **웹훅** | |
| widget | **위젯** | |
| reader (hardware) | **리더기** | `NFC 리더기`; the web page `/online-nfc-reader/` = `온라인 NFC 리더` |
| NFC Reader & Writer (feature) | **NFC 읽기 및 쓰기** | |
| smartphone | **스마트폰** | |
| cloud / server | **클라우드** / **서버** | |
| open source | **오픈 소스** | |
| guide / how-to | **가이드** | the tag chip is `가이드` |
| review (App Store) | **리뷰** | the page `/reviews/` = `리뷰` |
| rating (the number) | **평점** | `평점 4.7` |
| blog tag (the chip) | **태그** | context makes it clear; the page title is `태그` |
| changelog | **업데이트 내역** | |
| terms | **이용약관** | |
| support / contact | **고객 지원** / **문의** | |
| team (Business Card plan) | **팀** | `팀 요금제` |
| Platinum (the subscription) | **플래티넘** | the app's label; `플래티넘 구독` |
| NFC Safe | **NFC 금고** | the app's label |
| batch read / write | **일괄 읽기** / **일괄 쓰기** | the app's labels |
| Action Button | **동작 버튼** | Apple's Korean name |
| Control Center | **제어 센터** | Apple's Korean name |
| lock screen / home screen | **잠금 화면** / **홈 화면** | |
| airplane mode | **에어플레인 모드** | iOS Korean Settings' own label |
| discontinued / end of life | **단종** / **단종(EOL)** | `생산 중` for active |
| business (n.) | **비즈니스** | never `비지니스` (§4.4) |
| content | **콘텐츠** | never `컨텐츠` |
| message | **메시지** | never `메세지` |

Product and brand names are NEVER translated or transliterated: `NFC.cool`, `NFC.cool Tools`,
`NFC.cool Business Card`, `NTAG 424 DNA`, `NTAG 215`, `AES-128`, `iPhone`, `iPad`, `Mac`,
`Android`, `Amiibo`, `Wi-Fi`, `AirDrop`, `NameDrop`, `App Clip`, `Apple Intelligence`. Apple
Korea writes `iPhone` in Latin, so do we: never `아이폰` in our prose.

---

## 3. The calque traps (shared with every locale)

**Adapt, don't calque.** A native reader must not be able to tell this was translated.

1. **"You can" fatigue.** `-할 수 있어요` on every sentence reads like a manual. Prefer the
   imperative or a plain statement.
   - BAD: `링크를 쓸 수 있어요. Wi-Fi도 추가할 수 있어요.`
   - GOOD: `링크든 Wi-Fi든 태그 하나에 담을 수 있어요.` / `링크를 쓰고 Wi-Fi를 추가하세요.`

2. **Possessive and pronoun overuse.** English repeats "your" and "it"; Korean drops both.
   `당신의`, `그것은`, `그것을`, `그녀` are all translated English.
   - BAD: `당신의 iPhone을 당신의 태그에 갖다 대세요.` → GOOD: `iPhone을 태그에 갖다 대세요.`
   - BAD: `그것은 배터리가 필요 없어요.` → GOOD: `배터리가 필요 없어요.`

3. **Plural `-들`.** Korean leaves number implied. `태그들`, `앱들`, `기능들`, `사용자들`,
   `파일들` almost always read as translated; drop `들` unless the plurality is the point
   (`여러분들` is wrong twice: `여러분` is already plural).

4. **Passive and "by" (`~에 의해`).** English passives become a Korean active.
   - BAD: `태그는 앱에 의해 읽혀요.` → GOOD: `앱이 태그를 읽어요.`
   - Double passive `되어지다`, `읽혀지다`, `보여지다` is an error in any context.

5. **"Have" (`~을 가지고 있다`, `~을 가지다`).** English "has" is almost never `가지다` in
   Korean. `이 태그는 504바이트를 가지고 있어요` → `이 태그에는 504바이트가 들어가요`.

6. **"It is possible to" (`~하는 것이 가능하다`)** → `~할 수 있다`.

7. **"One of the most" (`가장 ~한 ~ 중 하나`)** is English rhetoric. Say it once per site,
   if at all; usually `대표적인`, `손꼽히는`, or just the claim.

8. **`~에 대해(서)`, `~을 통해`, `~에 있어(서)`, `~로부터` padding.** Each is legal Korean,
   all of them together is translationese. `NFC에 대해 알아봐요` is fine as a heading;
   `이 기능을 통해 당신은 ~하는 것이 가능합니다` is the whole disease in one line.

9. **`의` chains.** `NFC 태그의 메모리의 크기` → `NFC 태그 메모리 크기`. Korean compounds nouns
   with a space where English uses "of".

10. **Literal idioms.** `하루의 끝에`, `게임 체인저`, `마법처럼`, `자유롭게 ~하세요` ("feel
    free to") are English wearing Hangul. Rewrite the thought.

11. **Headings are rephrased, never calqued.** "Is it genuine?" → `진품인지 확인하는 법`, not
    `그것은 진짜인가요?`. Headings may end in a noun (`~하는 법`, `~ 읽기`) or a 해요 question
    (`~할 수 있나요?`); never `~하는가`, `~인가?` (written-report register).

12. **Word order is topic-first, verb-last; new information goes before the verb.** Long
    English modifiers become a relative clause BEFORE the noun, and a sentence with three of
    them should be split in two.

---

## 4. The Korean traps (linted)

### 4.1 Spacing (띄어쓰기)

- **Bound nouns take a space:** `할 수 있어요` (never `할수`), `하는 것` (never `하는것`),
  `읽을 때`, `쓸 줄`, `한 번` (a single time), `몇 개`, `세 가지`, `열 개`. Linted: `수`, `것`,
  `줄`, `때` glued to a preceding `-ㄹ/-을/-는/-은` form.
- **Negation `안`/`못` is a separate word:** `안 돼요`, `안 읽혀요`, `못 써요`. `안되요` is
  wrong twice (spacing and `되요`).
- **`하다` verbs glue on:** `스캔해요`, `백업하세요`, `탭하면` - no space before `하다`.
- **Latin and Hangul:** a space between a Latin word and a following Korean noun
  (`NFC 태그`, `QR 코드`, `iPhone 화면`), and NO space before a particle (`iPhone을`,
  `NFC로`, `Android에서`). `NFC 를` is an error.
- **Numbers and counters:** `3개`, `5분`, `504바이트`, `13가지` (Arabic numeral + counter,
  no space); `세 개`, `다섯 가지` (Korean numeral + counter, space).

### 4.2 Particles after Latin words and numbers

The particle follows the PRONUNCIATION of the Latin word, and a wrong one is the loudest
"a machine wrote this" sign in Korean tech copy. Linted for the brand and tech words this site
uses most. Ends in a consonant → `이/을/은/과/으로`; ends in a vowel → `가/를/는/와/로`;
ends in `ㄹ` → `이/을/은/과` but `로` (not `으로`).

| Word | Says | Ends | Takes |
| --- | --- | --- | --- |
| NFC | 엔에프씨 | vowel | `NFC가`, `NFC를`, `NFC는`, `NFC로`, `NFC와` |
| iPhone | 아이폰 | consonant | `iPhone이`, `iPhone을`, `iPhone은`, `iPhone으로`, `iPhone과` |
| iPad | 아이패드 | vowel | `iPad가`, `iPad를`, `iPad로` |
| Mac | 맥 | consonant | `Mac이`, `Mac을`, `Mac으로` |
| Android | 안드로이드 | vowel | `Android가`, `Android를`, `Android에서` |
| NFC.cool | 엔에프씨 쿨 | ㄹ | `NFC.cool이`, `NFC.cool을`, `NFC.cool로` |
| URL | 유알엘 | ㄹ | `URL을`, `URL로` |
| Wi-Fi | 와이파이 | vowel | `Wi-Fi를`, `Wi-Fi로` |
| QR | 큐알 | ㄹ | `QR로` (usually `QR 코드를`) |
| App Store | 앱 스토어 | vowel | `App Store에서` |
| AirDrop | 에어드롭 | consonant | `AirDrop으로`, `AirDrop을` |
| Amiibo | 아미보 | vowel | `Amiibo를` |
| Tools | 툴스 | vowel | `NFC.cool Tools를` |
| Business Card | 비즈니스 카드 | vowel | `NFC.cool Business Card를` |
| Apple | 애플 | ㄹ | `Apple이`, `Apple로` |
| Google | 구글 | ㄹ | `Google이`, `Google로` |
| 단축어 (Shortcuts) | 단축어 | vowel | `단축어를`, `단축어로` |
| NTAG 215/216/424 | 이백십오/... | vowel (오, 육) or 사 | `NTAG 215를`, `NTAG 216을` (육 ends in ㄱ), `NTAG 424를` |

Numbers follow the Korean reading: `1을` (일), `2를` (이), `3을` (삼), `4를` (사), `5를` (오),
`6을` (육), `7을` (칠), `8을` (팔), `9를` (구), `10을` (십). When in doubt, add a counter
(`504바이트를`), which removes the problem. A product name ending in a digit (`ICODE 3`, `DESFire EV3`, `Type 2`) may be read
in Korean or in English (`삼` or `three`), and the two take different particles; rephrase so the
digit is followed by a noun or an invariant particle (`Type 3 태그예요`, `ICODE 3에서는`).

### 4.3 Orthography traps

| Wrong | Right |
| --- | --- |
| `되요`, `되서`, `됬어요`, `안되요` | `돼요`, `돼서`, `됐어요`, `안 돼요` (`돼` = `되어`) |
| `할께요`, `할껄요`, `할꺼예요` | `할게요`, `할걸요`, `할 거예요` |
| `몇일` | `며칠` |
| `금새` | `금세` |
| `웬지`, `왠만하면` | `왠지`, `웬만하면` |
| `어떻해` | `어떡해` / `어떻게 해` |
| `역활` | `역할` |
| `~구요` | `~고요` |
| `있슴`, `없슴` | `있음`, `없음` |
| `로써` meaning "as a" | `로서` (`로써` = "by means of") |
| `예요`/`이에요` mismatch: `태그이예요`, `앱예요` | after a consonant `이에요` (`앱이에요`), after a vowel `예요` (`태그예요`); `아니에요`, never `아니예요` |

### 4.4 Loanword spelling (외래어 표기법)

| Wrong | Right |
| --- | --- |
| `컨텐츠`, `컨텐트` | `콘텐츠` |
| `메세지` | `메시지` |
| `비지니스` | `비즈니스` |
| `어플`, `어플리케이션` | `앱` (`애플리케이션` in legal text only) |
| `악세사리`, `악세서리` | `액세서리` |
| `엑세스` | `액세스` |
| `셋팅` | `설정` |
| `캐쉬`, `플래쉬` | `캐시`, `플래시` |
| `타겟` | `타깃` |
| `컨셉` | `콘셉트` |
| `인터렉티브` | `인터랙티브` |
| `써드파티` | `서드파티` |
| `밧데리`, `빳데리` | `배터리` |
| `스티카` | `스티커` |
| `런칭` | `출시` |
| `디바이스` | `기기` |
| `유저` | `사용자` |

### 4.5 Punctuation

Korean uses HALF-WIDTH Western punctuation: `.` `,` `?` `!` `:` `(` `)`. Full-width `，。！？：`
copied over from Japanese or Chinese habits is an error. Ellipsis is `…` (one character).
Headings take no full stop. List items that are sentences end in `.`; list items that are
noun phrases do not.

### 4.6 Register leaks

- `-습니다`, `-ㅂ니다`, `-습니까`, `-십시오` in prose: the anchor files have none. Inside a
  quotation of an App Store review, or a quoted UI string, they are fine.
- `-다.` (plain written style, `한다`, `이다`, `있다`) ending a prose sentence: an error. It is
  the style of newspapers and theses and is jarring next to 해요체.
- `-해라`, `-하자`: never.

---

## 5. The dash rule

The repo bans `—`, `–` and `―` everywhere. The five places English reaches for a dash:

1. **Definition (`An NFC tag — a tiny chip`).** Use `은/는` + a relative clause, or two
   sentences: `NFC 태그는 배터리 없이 작동하는 작은 칩이에요.`
2. **The dramatic pause (`One tap — and it's saved`).** Use `-면` or a comma:
   `한 번 대면 바로 저장돼요.`
3. **Contrast (`iOS gets the 3D scanner — Android doesn't`).** Use `-지만`, `반면`:
   `3D 스캐너는 iOS 전용이지만 NFC 읽기와 쓰기는 Android에서도 똑같이 돼요.`
4. **Parenthetical aside.** Parentheses are native Korean: `앱은 (이게 핵심인데요) 아무것도 서버로 보내지 않아요.`
   Prefer folding it into the sentence.
5. **Ranges.** `2018~2024년` (the wave dash `~` is the Korean range sign), `3~5분`.
   Lists after a colon: `태그에는 링크, Wi-Fi, 연락처 무엇이든 담을 수 있어요.`

` - ` with spaces standing in for a dash is a WARNING: Korean prose almost never does it.

---

## 6. Mechanics

- **No em/en dashes.** Restructure per §5. (Hard gate.)
- **No decorative emojis.**
- **No Title Case** (it does not exist in Hangul). Latin brand names keep their own casing.
- **Numbers:** decimal point, thousands comma, like English: `4.7`, `73,500개`. Large round
  numbers may use `만`: `7만 명` (pick one style per sentence). Korean puts the counter after
  the number: `평점 4.7, 리뷰 7만 3천 개` or `73,500개 평가`.
- **Prices:** `$4.99`, `€4.99` (symbol first). Never `4.99달러` next to a `$` price.
- **Dates:** `2026년 9월 7일`, `9월 7일`. Never `9/7`.
- **Units:** `504바이트`, `4cm`, `13.56MHz` (no space between number and SI unit).
- **Quotes `“…”`** in prose. Straight `"` is a hard error outside code spans, frontmatter,
  HTML attributes and link targets. UI labels the reader should find on screen are better in
  bold than in quotes: `**설정** > **NFC**`.
- **Keep byte-identical:** `id`, `date`, the filename `<slug>`, `image`/`imagePath` paths,
  `tags` slugs, all URLs, image dimensions, `author` handles.
- **Translate:** `title`, `summary`, `imageAlt`, `description`, body prose, link *text*, and
  any `metaTitle`/`metaDescription`/`ogTitle`/`ogDescription` present. A meta description
  stays under about 80 Korean characters (Hangul is wider than Latin in a result snippet).
- **Blog CTA tracking:** `ct=blog-<slug>-ko` and `utm_campaign%3Dblog-<slug>-ko`. Everything
  else in the URL is unchanged.
- **Internal links** need the `/ko/` prefix: `/ko/blog/<slug>/`, `/ko/features/nfc-reader-writer/`.
  SiteKit does not rewrite them, and a bare link lands the reader on the English page.
- **Blog `---` rule:** exactly one `---` before every `## H2` and nowhere else. Preserve the
  English file's structure exactly.
- **Pricing sentinels stay literal English** in `values:` arrays: `"limited"`, `"soon"`,
  `"partial"`, `"~"`, `"✓"`, `"✗"`. Only the row `label:` is translated.
- **App Store review quotes ARE translated**; the `author` handle stays as-is, the `location`
  is translated: `App Store · 미국`, `App Store · 독일`, `App Store · 일본`. Translated quotes
  keep the reviewer's own register: a review may say `-습니다` or be casual, that is THEIR voice.
- **HTML in markdown pages** (`<section>`, `<div>`, `class=`, `src=`, `alt=`) - translate only
  the human-readable text and `alt` values. Never touch tags, classes, or paths.
- **Phone figures** (`<figure class="phone-figure">`): translate the `<figcaption>`, the `alt`
  texts and the `<p><strong>Lead.</strong> Caption.</p>` captions. Keep the structure, no
  blank lines inside.
- Delete the `⟦TODO:ko⟧` banner line when the file is done. It is a hard build error.

Run `python3 Scripts/lint-korean.py <file>` after every file; it must report `0 error(s)`.
Read every warning; most are real.

---

## 7. Product facts that override the English wording

- Amiibo: always **백업과 복원**, never `복제`/`복사`. Keep the "not affiliated with Nintendo"
  disclaimer wherever the English has it (`닌텐도와 관련이 없어요`).
- The QR and barcode scanners and QR Code Studio are on **both** platforms. Android reads 13
  formats to iOS's 19; reading codes from photos and screenshots, Micro QR, Micro PDF417,
  GS1 DataBar, Shortcuts, webhooks and speech on code scans, and iCloud sync stay iOS-only.
  The document, 3D and room scanners are **iOS only**. Android gets NFC read/write and 웹훅
  with full parity, Amiibo included. Never promise a document, 3D or room scanner on Android.
- Business Card is a **separate app** on both platforms. Every Business Card CTA points at the
  standalone app, never at the legacy bundle inside Android Tools.
- Do not add Korea-specific claims the English does not make. One localisation is fair:
  Samsung phones dominate Android in Korea, so `Galaxy` may stand in where the English says
  "an Android phone" generically.

---

## 8. The final pass is monolingual

Close the English. Read the Korean file top to bottom as if it were the original. Anything
that makes you reach for the source to understand it is a defect - rewrite it. The lint
catches spelling, spacing, particles and register; only this pass catches prose that is
technically correct and still obviously translated.

Three things the lint deliberately cannot judge, so give them their own read:

- **Sentence length.** Korean reads well in shorter sentences than English. An English
  sentence with two `which` clauses is two Korean sentences.
- **Ending variety.** Ten `-어요.` in a row is monotonous; mix in `-죠`, `-거든요`, `-네요`
  where the meaning fits (`-죠` for shared knowledge, `-거든요` for a reason the reader did not
  know). Do not overdo `-거든요`; once or twice per post.
- **Particles the lint has no table for.** §4.2 covers the common words; any other Latin
  word needs its pronunciation sounded out.

---

## 9. Looking up the app's own Korean

```bash
python3 Scripts/lint-korean.py --app-glossary > /tmp/app-ko.tsv   # app,english,korean
grep -i $'\tlock tag\t' /tmp/app-ko.tsv
```

These were wrong in the apps' Korean and were corrected there on 2026-12-03; older builds
and cached screenshots may still show them, so they stay banned in prose: `Write NFC` = `쓰기 NFC` (say `NFC 쓰기`), `Lock Tag` = `잠금 태그` (a locked tag; the action
is `태그 잠금`), `비밀번호 보호 NFC 태그` for "Password Protect NFC Tags" (use
`NFC 태그 비밀번호 보호`), `3D 개체` (use `3D 객체`).
