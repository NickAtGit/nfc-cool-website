#!/usr/bin/env python3
"""
Deterministic lint for the Korean (`ko`) locale.

`swift run Site i18n-check` gates what is checkable for every locale at once:
missing siblings, leftover ⟦TODO⟧ markers, em dashes, per-locale quote styles.
This script covers the tells that are specific to Korean.

`ko` shipped without a native reviewer, so the defects a Korean reader spots in
the first sentence are enforced mechanically. In Korean tech copy those are, in
order: the wrong particle after a Latin word (`iPhone를`, `NFC을`), spacing
(`할수 있어요`, `안되요`), a translated "you" (`당신`), and the register sliding
between 해요체 and 합니다체 inside one page.

  errors
    - a particle that does not match how the Latin word before it is SAID.
      `iPhone` ends in a consonant (아이폰) and takes `을/이/은/과/으로`; `NFC`
      ends in a vowel (엔에프씨) and takes `를/가/는/와/로`; `URL`, `Apple`,
      `NFC.cool` end in ㄹ and take `을/이/은/과` but `로`. Table in LATIN_SOUND,
      style guide §4.2.
    - a space before a particle (`NFC 를`) or none before a noun (`NFC태그`).
    - bound-noun spacing: `할수 있어요`, `수있`, `하는것`, `읽을때`, `할줄 알아요`.
    - `안되요` / `되요` / `됬` / `되서`, `할께요`, `할 꺼예요`, `몇일`, `금새`,
      `웬지`, `왠만`, `어떻해`, `역활`, `있슴`, `아니예요`, `앱예요`. §4.3.
    - loanword misspellings (`컨텐츠`, `메세지`, `비지니스`, `어플`) and
      off-glossary words (`디바이스`, `유저`, `아이폰`). §4.4.
    - `당신`, `너는/네가`, `그녀`, and `-습니까` / `-십시오`. This locale is 해요체
      with the pronoun dropped.
    - the double passive (`되어지다`, `보여지다`, `읽혀지다`).
    - `NFC-태그` / `QR-코드` (Korean spaces these, it does not hyphenate).
    - full-width `，。！？：；` (Japanese and Chinese habits; Korean is half-width).
    - em / en dashes and `―`, banned house-wide.
    - `«»`, `„“`, `「」` (another locale's quotes) and an ASCII `"` in a YAML
      value or markdown frontmatter, which i18n-check's quote rule does not reach.
    - a spaced number and counter (`3 개`, `13 가지`).
    - glossary: `태그를 탭` (the NFC gesture is `갖다 대다`), `3D 개체`,
      `잠금 태그` (copied from the app's own mistranslation), Amiibo `복제`.

  warnings (per hit, with a line number - most are real)
    - a `-ㅂ니다` / `-습니다` sentence ending: the anchors have none. Fine inside
      a quoted review, so this cannot be an error.
    - a `-다.` plain-style sentence ending (`한다.`, `있다.`), the register of
      newspapers and theses.
    - `에 의해`, `을/를 가지고 있`, `것이 가능`, `가장 … 중 하나`: calques.
    - plural `-들` on the nouns this site uses (`태그들`, `앱들`, `사용자들`).
    - `내가` / `나는`: Nico is `저`/`제가`. (`나는` is also the verb `나다`, so
      this stays a warning.)
    - `암호` for a password (pinned to `비밀번호`; `암호화` is fine).
    - ` - ` standing in for a dash.

  warnings (density, per 100 words)
    - `수 있` "you can" fatigue, `여러분`, `그것`, and the `에 대해 / 을 통해 /
      에 있어 / 로부터` padding.

Prose only. Identifier frontmatter, fenced and inline code, HTML tags and
attributes, and URLs are stripped before matching - but prose-bearing
frontmatter (`title`, `summary`, `imageAlt`, `metaDescription`, …) is KEPT.

The register, glossary and calque traps this cannot check are in
`Scripts/korean-style-guide.md`.

Usage:
    python3 Scripts/lint-korean.py               # every *.ko.md / *.ko.yaml
    python3 Scripts/lint-korean.py <path>...     # only these files
    python3 Scripts/lint-korean.py --quiet       # errors only, no warnings
    python3 Scripts/lint-korean.py --selftest    # check the rules themselves
    python3 Scripts/lint-korean.py --app-glossary   # app,english,korean TSV from the apps

Exit code is non-zero when any error is found; warnings never fail the run.
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
H = "가-힣"
# Nouns that end in 이 themselves, so `차이예요` is right where `태그이예요` is not.
I_NOUNS = "차이|사이|아이|나이|종이|놀이|길이|높이|깊이|넓이|오이"


# --- Hangul arithmetic --------------------------------------------------------
# A precomposed syllable is 0xAC00 + (initial * 21 + medial) * 28 + final.
# final 0 = no batchim, 8 = ㄹ, 17 = ㅂ.
def batchim(syllable: str) -> int:
    code = ord(syllable) - 0xAC00
    return code % 28 if 0 <= code < 11172 else -1


# --- Particles after Latin words ---------------------------------------------
# How each word is SAID decides the particle. C = ends in a consonant other than
# ㄹ, V = ends in a vowel, L = ends in ㄹ (takes the consonant forms except `로`).
LATIN_SOUND = {
    "NFC": "V", "iPhone": "C", "iPad": "V", "Mac": "C", "MacBook": "C",
    "Android": "V", "NFC.cool": "L", "URL": "L", "Wi-Fi": "V", "QR": "L",
    "App Store": "V", "AirDrop": "C", "NameDrop": "C", "Amiibo": "V",
    "Tools": "V", "Business Card": "V", "Apple": "L", "Google": "L",
    "iOS": "V", "Galaxy": "V", "Samsung": "C", "Bluetooth": "V",
    "App Clip": "C", "Siri": "V", "Wallet": "C", "PDF": "V", "CSV": "V",
    "UID": "V", "ID": "V", "API": "V", "JSON": "C", "HTML": "L",
    "Chrome": "C", "Safari": "V", "iCloud": "V", "GitHub": "V", "Pro": "V",
    "Plus": "V", "Notion": "C", "Slack": "C", "Excel": "L", "HomeKit": "C",
    "CarPlay": "V", "Face ID": "V", "Apple Pay": "V", "SMS": "V",
    "vCard": "V", "Shopify": "V", "Zapier": "V", "Matter": "V",
    "Home Assistant": "V", "Google Play": "V", "Play Store": "V",
}
# Wrong particle per sound class. Ordered longest first within each class so
# `으로` is seen before `로` and `이에요` before `이`.
WRONG_PARTICLE = {
    "C": ["예요", "를", "가", "는", "와", "로"],
    "V": ["이에요", "으로", "을", "은", "과", "이"],
    "L": ["예요", "으로", "를", "가", "는", "와"],
}
RIGHT_FOR = {
    "C": "을/이/은/과/으로/이에요", "V": "를/가/는/와/로/예요", "L": "을/이/은/과/로/이에요",
}


def particle_errors(prose: str) -> list[tuple[int, str, str]]:
    """(offset, matched text, explanation) for every mismatched particle."""
    found = []
    for word, sound in LATIN_SOUND.items():
        pattern = re.compile(
            rf"(?<![A-Za-z0-9.\-]){re.escape(word)}(?![A-Za-z0-9])(?P<rest>[{H}]{{1,3}})")
        for m in pattern.finditer(prose):
            rest = m.group("rest")
            # `로` after a C word is only wrong when it is not `으로`'s tail;
            # `으로` starts with `으`, so a C word followed by `으로` never
            # matches `로` at position 0. Same logic for every other pair.
            for bad in WRONG_PARTICLE[sound]:
                if rest.startswith(bad):
                    # `이` after a V word: `이에요` is handled above; a bare `이`
                    # is still wrong (`NFC이` for `NFC가`).
                    found.append((
                        m.start(), m.group(0),
                        f"`{word}` is said ending in "
                        f"{ {'C': 'a consonant', 'V': 'a vowel', 'L': 'ㄹ'}[sound] }, "
                        f"so it takes {RIGHT_FOR[sound]} (style guide §4.2)"))
                    break
    return found


# --- Bound-noun spacing --------------------------------------------------------
def spacing_errors(prose: str) -> list[tuple[int, str, str]]:
    found = []
    # `할수 있어요`: a ㄹ-final modifier glued to `수` before 있/없.
    for m in re.finditer(rf"([{H}])수(?=\s*(?:있|없))", prose):
        if batchim(m.group(1)) == 8:
            found.append((m.start(), m.group(0) + "…",
                          "bound noun `수` takes a space: `할 수 있어요` (§4.1)"))
    # `수없이` ("countless") is one word and stays.
    for m in re.finditer(r"수(?:있|없)(?!이)", prose):
        found.append((m.start(), m.group(0), "`수 있다` / `수 없다` take a space (§4.1)"))
    # `하는것`, `읽을것`: a ㄴ/ㄹ-final modifier glued to `것`.
    for m in re.finditer(rf"([{H}])것", prose):
        word_start = prose.rfind(" ", 0, m.start()) + 1
        word = prose[word_start:m.end()]
        if batchim(m.group(1)) in (4, 8) and not re.search(r"(?:별것|날것|헌것|들것)$", word):
            found.append((m.start(), m.group(0), "bound noun `것` takes a space: `하는 것` (§4.1)"))
    # `읽을때`, `할때마다`.
    for m in re.finditer(rf"([{H}])때", prose):
        if batchim(m.group(1)) == 8:
            found.append((m.start(), m.group(0), "`때` takes a space: `읽을 때` (§4.1)"))
    # `할줄 알아요`.
    for m in re.finditer(rf"([{H}])줄(?=\s*(?:알|몰))", prose):
        if batchim(m.group(1)) == 8:
            found.append((m.start(), m.group(0), "`줄` takes a space: `쓸 줄 알아요` (§4.1)"))
    # `할께요`, `할껄요`.
    for m in re.finditer(rf"([{H}])(?:께요|껄요|께\b)", prose):
        if batchim(m.group(1)) == 8:
            found.append((m.start(), m.group(0), "`-ㄹ게요` / `-ㄹ걸요`, never `께`/`껄` (§4.3)"))
    # `앱예요`, `태그이예요`: 예요 after a batchim, or the copula 이 before 예요. A noun that
    # itself ends in 이 (`차이예요`, `사이예요`) is correct, and looks the same as `태그이예요`
    # to a regex, so those nouns are listed in I_NOUNS.
    for m in re.finditer(rf"([{H}])예요", prose):
        noun_i = m.group(1) == "이" and re.search(rf"(?:{I_NOUNS})$", prose[:m.start() + 1])
        if (m.group(1) == "이" and not noun_i) or m.group(1) == "니" or batchim(m.group(1)) > 0:
            found.append((m.start(), m.group(0),
                          "after a consonant it is `이에요` (`앱이에요`), after a vowel `예요`; "
                          "`아니에요`, never `아니예요` (§4.3)"))
    return found


# --- Register (per-hit warnings) ----------------------------------------------
def hamnida_hits(prose: str) -> list[tuple[int, str]]:
    hits = []
    for m in re.finditer(rf"([{H}])니(?:다|까)(?=[.!?\s]|$)", prose):
        if batchim(m.group(1)) == 17 or m.group(1) == "습":
            hits.append((m.start(), m.group(0)))
    return hits


ERROR_RULES: list[tuple[str, str, str, int]] = [
    ("dangsin", r"당신|(?<![가-힣])(?:너는|네가|너의|너를|너에게)(?![가-힣])",
     "a translated \"you\" - Korean drops the pronoun; the verb ending already "
     "addresses the reader (`iPhone을 갖다 대세요`)", 0),
    ("third-person", r"그녀",
     "`그녀` is translated English - name the person or drop the pronoun", 0),
    ("formal-register", r"습니까|십시오|십시요",
     "this locale is 해요체 - `-나요?` / `-세요`, never `-습니까` / `-십시오`", 0),
    ("double-passive", r"되어지|되어져|되어진|보여지|보여져|보여진|읽혀지|읽혀져|쓰여지|쓰여져|"
     r"잊혀지|잊혀져|여겨지|여겨져|만들어지게",
     "double passive - `되다`, `보이다`, `읽히다` are already passive", 0),
    ("hyphenated-noun", r"(?:NFC|QR|RFID)-(?:태그|코드|칩|리더|카드|스티커)",
     "Korean spaces these: `NFC 태그`, `QR 코드`", 0),
    ("latin-glued-noun", r"(?:NFC|QR)(?=태그|코드|칩|리더|카드|스티커|스캐너)",
     "a space between a Latin word and a Korean noun: `NFC 태그` (§4.1)", 0),
    ("space-before-particle",
     r"(?<=[A-Za-z0-9]) (?:을|를|은|는|으로|과|와|에서)(?![가-힣])",
     "a particle attaches with no space: `NFC를`, `iPhone에서` (§4.1)", 0),
    ("neg-spacing", r"(?<![가-힣])안(?:되|돼|됐|됩)",
     "negation `안` is a separate word: `안 돼요` (§4.1)", 0),
    ("doe-dwae", r"되요|되서(?![가-힣]*니)|됬",
     "`돼요`, `돼서`, `됐` - `돼` is the contraction of `되어` (§4.3)", 0),
    ("orthography", r"몇일|금새|웬지|왠만|어떻해|역활|있슴|없슴|아니예요|꺼예요|껀가요|할꺼",
     "spelling: `며칠`, `금세`, `왠지`, `웬만`, `어떡해`, `역할`, `있음`, `아니에요`, `거예요` (§4.3)", 0),
    ("loanword", r"컨텐츠|컨텐트|메세지|비지니스|(?<!에)어플|악세사리|악세서리|엑세스|셋팅|캐쉬|플래쉬|"
     r"타겟|컨셉|인터렉티브|써드파티|밧데리|런칭",
     "loanword spelling: `콘텐츠`, `메시지`, `비즈니스`, `앱`, `액세서리`, `액세스`, "
     "`설정`, `캐시`, `플래시`, `타깃`, `콘셉트`, `인터랙티브`, `서드파티`, `배터리`, `출시` (§4.4)", 0),
    ("glossary", r"디바이스|유저|아이폰|아이패드|안드로이드|피처",
     "glossary: `기기`, `사용자`, and Latin `iPhone` / `iPad` / `Android`; `기능` (§2)", 0),
    ("nfc-tap", r"태그(?:를|에)\s*탭",
     "the NFC gesture is `갖다 대다` (`iPhone을 태그에 갖다 대세요`); `탭` is for UI buttons", 0),
    ("app-mistranslation", r"3D 개체|잠금 태그|비밀번호 보호 NFC 태그|쓰기 NFC",
     "the app's own Korean is wrong here: `3D 객체`, `태그 잠금`, `NFC 태그 비밀번호 보호`, `NFC 쓰기` (§9)", 0),
    ("amiibo-clone", r"Amiibo[^.\n]{0,25}복제|복제[^.\n]{0,25}Amiibo",
     "Amiibo: `백업과 복원`, never `복제` (§7)", 0),
    ("fullwidth-punct", r"[，。！？：；]",
     "Korean uses half-width punctuation: `.` `,` `?` `!` `:` (§4.5)", 0),
    ("dash", r"[—–―]", "em/en dash - restructure the sentence (style guide §5)", 0),
    ("foreign-quote", r"[«»„「」『』]", "another locale's quotation marks - Korean uses “…” and ‘…’", 0),
    ("number-counter-space",
     r"\d (?:개|가지|바이트|번째|개월|시간)(?=[\s.,)을를이가의에도만로와과은는]|$)",
     "an Arabic numeral and its counter are written together: `3개`, `13가지` (§4.1)", re.M),
    ("ascii-quote", r"\"",
     "straight ASCII quote in a value i18n-check does not reach "
     "(YAML scalar or markdown frontmatter) - use “…”", 0),
]

HIT_WARNINGS: list[tuple[str, str, str]] = [
    ("calque-by", r"에 의해(?:서)?|에 의한",
     "`~에 의해` is an English passive - make the agent the subject (§3.4)"),
    ("calque-have", r"[을를] 가지고 있|[을를] 가진|[을를] 가집|[을를] 가져요",
     "English \"have\" - `~이 있어요`, `~이 들어가요` (§3.5)"),
    ("calque-possible", r"것이 가능|것은 가능|것도 가능",
     "`~하는 것이 가능해요` - say `~할 수 있어요` (§3.6)"),
    ("calque-one-of", r"가장 [가-힣]+ [가-힣]+ 중 하나",
     "\"one of the most\" is English rhetoric (§3.7)"),
    ("plural-deul", r"(?:태그|앱|기능|사용자|파일|기기|링크|카드|코드|스캐너|칩|스티커|레코드)들",
     "Korean leaves number implied - drop `들` unless plurality is the point (§3.3)"),
    ("first-person-na", r"(?<![가-힣])(?:내가|나의)(?![가-힣])",
     "Nico is `저` / `제가` / `제`, never `나` (§1)"),
    ("password-amho", r"암호(?!화|학|문|\s?방식|\s?알고리즘|\s?해독|\s?체계)",
     "a password is `비밀번호` on this site (`암호화` = encryption is fine) (§2)"),
    ("hyphen-as-dash", r"(?<=\S) - (?=\S)",
     "Korean prose almost never uses a spaced hyphen - restructure (§5)"),
    ("plain-da", rf"[{H}](?<!니)(?<![까까])다[.!](?=\s|$)",
     "a `-다.` plain-style ending - this locale is 해요체 (§4.6)"),
]

DENSITY_WARNINGS: list[tuple[str, str, float, str]] = [
    ("su-isseo-density", r"수 있", 1.5,
     "\"you can\" fatigue - prefer the imperative or a plain statement (§3.1)"),
    ("yeoreobun-density", r"여러분", 0.4, "`여러분` once or twice per page at most (§1)"),
    ("geugeot-density", r"그것", 0.3, "`그것` is a translated \"it\" - drop it (§3.2)"),
    ("padding-density", r"에 대해|에 대한|[을를] 통해|에 있어|로부터", 1.0,
     "`에 대해 / 을 통해 / 에 있어 / 로부터` padding reads as translation (§3.8)"),
]

# Phrases where a rule hit is legitimate. An escape hatch, not a policy.
ALLOWED_PHRASES = [
    # The brand separator in a page title or image alt, as in every locale.
    " - NFC.cool",
    "NFC.cool - ",
    # A product name with a spaced hyphen; the App Store title.
    "1st Class - Flight Tracker",
]


SELFTEST: list[tuple[str, str | None]] = [
    ("금액은 이전 항목과의 차이예요.", None),
    ("이건 태그이예요.", "spacing"),
    # --- correct Korean: must stay clean -----------------------------------
    ("iPhone을 태그에 갖다 대세요.", None),
    ("NFC를 켜고 NFC로 읽어요.", None),
    ("iPhone으로 읽고 iPad로 써요.", None),
    ("URL을 태그에 쓰면 URL로 열려요.", None),
    ("NFC.cool로 만들었고 NFC.cool을 써요.", None),
    ("Android에서도 Wi-Fi를 공유할 수 있어요.", None),
    ("Apple이 막아 둔 기능이에요.", None),
    ("Mac으로 옮기고 AirDrop으로 보내요.", None),
    ("App Store에서 받으세요.", None),
    ("Amiibo를 백업하고 복원해요.", None),
    ("태그예요. 앱이에요. 아니에요.", None),
    ("읽을 때마다 숫자가 올라가요.", None),
    ("쓰는 것은 간단해요.", None),
    ("별것 아니에요.", None),
    ("갈수록 쉬워져요.", None),
    ("수없이 많은 태그", None),
    ("쓸 줄 몰라도 괜찮아요.", None),
    ("안 돼요. 돼요. 됐어요.", None),
    ("며칠 걸려요. 금세 끝나요.", None),
    ("콘텐츠, 메시지, 비즈니스", None),
    ("504바이트, 3개, 13가지", None),
    ("“태그”라고 불러요.", None),
    ("데이터는 암호화돼요.", None),
    ("함께요.", None),
    ("에어플레인 모드를 켜세요.", None),
    ("이것, 그것도 돼요.", None),
    ("NFC 태그와 QR 코드", None),
    ("가장 많이 묻는 질문", None),
    ("iPhone 15 이상에서 돼요.", None),
    ("보안 설정", None),
    ("영수증이 안 나와요", None),
    ("NFC.cool - 태그 읽기", None),
    ("iOS 26 개발자 베타", None),
    # --- defects: each must be caught --------------------------------------
    ("iPhone를 갖다 대세요.", "particle"),
    ("NFC을 켜세요.", "particle"),
    ("iPhone로 읽어요.", "particle"),
    ("URL으로 열려요.", "particle"),
    ("NFC.cool를 써요.", "particle"),
    ("Android은 지원해요.", "particle"),
    ("Mac가 필요해요.", "particle"),
    ("NFC이에요.", "particle"),
    ("Apple는 막았어요.", "particle"),
    ("할수 있어요.", "spacing"),
    ("할 수있어요.", "spacing"),
    ("하는것이 좋아요.", "spacing"),
    ("읽을때 나와요.", "spacing"),
    ("할줄 알아요.", "spacing"),
    ("제가 할께요.", "spacing"),
    ("앱예요.", "spacing"),
    ("아니예요.", "spacing"),
    ("당신의 iPhone", "dangsin"),
    ("너는 몰라도 돼요", "dangsin"),
    ("그녀는 말했어요", "third-person"),
    ("확인하십시오.", "formal-register"),
    ("읽혀지는 태그", "double-passive"),
    ("NFC-태그", "hyphenated-noun"),
    ("NFC태그", "latin-glued-noun"),
    ("NFC 를 켜요", "space-before-particle"),
    ("안되요", "neg-spacing"),
    ("이렇게 되요.", "doe-dwae"),
    ("됬어요.", "doe-dwae"),
    ("몇일 걸려요", "orthography"),
    ("금새 끝나요", "orthography"),
    ("컨텐츠", "loanword"),
    ("메세지", "loanword"),
    ("비지니스 카드", "loanword"),
    ("어플을 받으세요", "loanword"),
    ("디바이스", "glossary"),
    ("아이폰", "glossary"),
    ("태그를 탭하세요", "nfc-tap"),
    ("3D 개체 스캔", "app-mistranslation"),
    ("잠금 태그", "app-mistranslation"),
    ("Amiibo를 복제해요", "amiibo-clone"),
    ("좋아요。", "fullwidth-punct"),
    ("태그 — 칩", "dash"),
    ("«태그»", "foreign-quote"),
    ("3 개", "number-counter-space"),
    ("13 가지 형식", "number-counter-space"),
    ("**NFC 쓰기(Write)**를 탭하세요", "bold-flanking"),
    ("이건**“NFC”**예요", "bold-flanking"),
    ("**NFC 쓰기**를 탭하세요", None),
    ("**EU 디지털 제품 여권**(DPP)은 2027년부터예요", None),
    ("**설정** > **NFC**", None),
    ("(**굵게**) 써요", None),
]


def compiled_error_rules():
    return [(name, re.compile(p, flags), why) for name, p, why, flags in ERROR_RULES]


# --- Bold that CommonMark will not close ------------------------------------
# A `**` closes bold only when it is right-flanking: a `**` after punctuation and
# before a letter is not, and Korean writes exactly that shape all the time, as a
# particle glued to a bolded label that ends in `)` or `”` (`**NFC 쓰기(Write)**를`).
# The page then shows literal asterisks. The mirror case breaks an opener
# (`이건**“NFC”**`). Pairs are read per line, the way inline emphasis is parsed.
_PUNCT = r"""!"#$%&'()*+,./:;<=>?@[\]^_`{|}~“”‘’…·"""


def bold_errors(prose: str) -> list[tuple[int, str, str]]:
    found = []
    for line_match in re.finditer(r"[^\n]+", prose):
        line, base = line_match.group(0), line_match.start()
        marks = [m.start() for m in re.finditer(r"(?<!\*)\*\*(?!\*)", line)]
        for i, pos in enumerate(marks):
            before = line[pos - 1] if pos > 0 else " "
            after = line[pos + 2] if pos + 2 < len(line) else " "
            word = lambda c: c.isalnum()
            if i % 2 == 1 and before in _PUNCT and word(after):
                found.append((base + pos, line[max(0, pos - 6):pos + 4],
                              "this `**` follows punctuation and precedes a letter, so it does not "
                              "close the bold - restructure so the particle is not glued to "
                              "`)`/`”`, e.g. `**EU 디지털 제품 여권**(DPP)은`"))
            if i % 2 == 0 and word(before) and after in _PUNCT and after != "*":
                found.append((base + pos, line[max(0, pos - 4):pos + 6],
                              "this `**` follows a letter and precedes punctuation, so it does not "
                              "open the bold - put a space before it or move the punctuation inside"))
    return found


def special_errors(prose: str) -> list[tuple[int, str, str, str]]:
    out = [(o, "particle", t, why) for o, t, why in particle_errors(prose)]
    out += [(o, "bold-flanking", t, why) for o, t, why in bold_errors(prose)]
    out += [(o, "spacing", t, why) for o, t, why in spacing_errors(prose)]
    return out


def selftest() -> int:
    failures = 0
    rules = compiled_error_rules()
    for prose, expected in SELFTEST:
        hits = {name for name, pattern, _ in rules if pattern.search(prose)}
        hits |= {name for _, name, _, _ in special_errors(prose)}
        if expected is None and hits:
            print(f"  [SELFTEST] false positive on correct Korean: {prose!r} -> {sorted(hits)}")
            failures += 1
        elif expected is not None and expected not in hits:
            print(f"  [SELFTEST] missed {expected} on {prose!r} -> {sorted(hits) or 'nothing'}")
            failures += 1
    print(f"lint-korean selftest: {len(SELFTEST)} case(s), {failures} failure(s)")
    return 1 if failures else 0


FENCED = re.compile(r"```.*?```", re.S)
INLINE_CODE = re.compile(r"`[^`\n]*`")
SCRIPT_STYLE = re.compile(r"<(script|style)\b[^>]*>.*?</\1\s*>", re.S | re.I)
PRE_CODE = re.compile(r"<(pre|code)\b[^>]*>.*?</\1\s*>", re.S | re.I)
HTML_TAG = re.compile(r"<[^>\n]+>")
URL = re.compile(r"https?://\S+|\b[\w.-]+\.(?:com|org|net|io|cool|dev|kr|de)/\S*")
MD_LINK_TARGET = re.compile(r"\]\([^)\n]*\)")
PATH_LIKE = re.compile(r"/[A-Za-z0-9._~%-]+(?:/[A-Za-z0-9._~%-]*)+")
YAML_COMMENT = re.compile(r"^\s*#.*$", re.M)

ID_KEYS = (
    r"slug|id|date|author|tags|url|image|ogImage|platforms|values|columns|"
    r"[A-Za-z]*[Pp]ath|[A-Za-z]*URL|[A-Za-z]*[Ii]con|badge|rating|count|"
    r"width|height|order|layout|type|theme|color|ctaApps|columnPills"
)
ID_VALUE = re.compile(rf"^\s*-?\s*(?:{ID_KEYS})\s*:.*$", re.M)
QUOTED_SCALAR = re.compile(r'^(\s*(?:-\s*)?(?:[\w.]+\s*:\s*)?)"(.*)"(\s*)$', re.M)


def blank(match: re.Match) -> str:
    """Replace a span with same-length whitespace so offsets stay put."""
    return re.sub(r"\S", " ", match.group(0))


def unquote_scalars(text: str) -> str:
    return QUOTED_SCALAR.sub(lambda m: f"{m.group(1)} {m.group(2)} {m.group(3)}", text)


def strip_structure(text: str, path: Path) -> str:
    if path.suffix == ".yaml":
        return unquote_scalars(ID_VALUE.sub(blank, YAML_COMMENT.sub(blank, text)))
    if not text.startswith("---\n"):
        return text
    end = text.find("\n---\n", 4)
    if end == -1:
        return text
    head = unquote_scalars(ID_VALUE.sub(blank, text[: end + 1]))
    return head + text[end + 1 :]


def prose_of(path: Path) -> tuple[str, int]:
    text = path.read_text(encoding="utf-8")
    body = strip_structure(text, path)
    for pattern in (SCRIPT_STYLE, PRE_CODE, FENCED, INLINE_CODE, HTML_TAG, URL,
                    MD_LINK_TARGET, PATH_LIKE):
        body = pattern.sub(blank, body)
    # A markdown list bullet or a YAML `- ` item is not a dash.
    body = re.sub(r"(?m)^(\s*)- ", lambda m: m.group(1) + "  ", body)
    return body, len(body.split())


def line_of(text: str, index: int) -> int:
    return text.count("\n", 0, index) + 1


def check(path: Path, quiet: bool) -> tuple[list[str], list[str]]:
    prose, words = prose_of(path)
    rel = path.relative_to(ROOT) if path.is_relative_to(ROOT) else path
    errors, warnings = [], []

    allowed = [(m.start(), m.end()) for phrase in ALLOWED_PHRASES
               for m in re.finditer(re.escape(phrase), prose)]

    def is_allowed(start: int, end: int) -> bool:
        return any(a <= start and end <= b for a, b in allowed)

    for name, pattern, why in compiled_error_rules():
        for m in pattern.finditer(prose):
            if not is_allowed(m.start(), m.end()):
                errors.append(f"  [ERROR] {rel}:{line_of(prose, m.start())} [{name}] "
                              f"\"{m.group(0).strip()}\" - {why}")
    for offset, name, text, why in special_errors(prose):
        errors.append(f"  [ERROR] {rel}:{line_of(prose, offset)} [{name}] \"{text}\" - {why}")

    if quiet:
        return errors, warnings

    for offset, text in hamnida_hits(prose):
        warnings.append(f"  [WARN ] {rel}:{line_of(prose, offset)} [hamnida] \"{text}\" - "
                        "a 합니다체 ending; this locale is 해요체 (fine inside a quoted review)")
    for name, pattern, why in HIT_WARNINGS:
        for m in re.finditer(pattern, prose, re.M):
            if not is_allowed(m.start(), m.end()):
                warnings.append(f"  [WARN ] {rel}:{line_of(prose, m.start())} [{name}] "
                                f"\"{m.group(0).strip()}\" - {why}")
    if words >= 150:
        for name, pattern, per_hundred, why in DENSITY_WARNINGS:
            hits = len(re.findall(pattern, prose))
            rate = hits * 100 / words
            if rate > per_hundred:
                warnings.append(f"  [WARN ] {rel} [{name}] {hits} hits in {words} words "
                                f"({rate:.1f} per 100, threshold {per_hundred}) - {why}")
    return errors, warnings


def app_glossary() -> int:
    """Print app<TAB>english<TAB>korean for every string the apps translate."""
    dev = ROOT.parent
    sources = {
        "tools": [dev / "nfcreader/nfcing", dev / "nfcreader/NFCcoolIntentsExtension",
                  dev / "NFCService/Sources"],
        "bizcard": [dev / "DigitalBusinessCardApp/DigitalBusinessCardApp",
                    dev / "DigitalBusinessCardApp/DigitalBusinessCardAppClip"],
    }
    seen = set()
    for app, roots in sources.items():
        for root in roots:
            for f in sorted(root.glob("**/*.xcstrings")) if root.exists() else []:
                try:
                    strings = json.loads(f.read_text(encoding="utf-8")).get("strings", {})
                except (ValueError, OSError):
                    continue
                for key, entry in strings.items():
                    loc = entry.get("localizations", {})
                    ko = loc.get("ko", {}).get("stringUnit", {}).get("value")
                    en = loc.get("en", {}).get("stringUnit", {}).get("value") or key
                    if ko and (app, en, ko) not in seen:
                        seen.add((app, en, ko))
                        print(f"{app}\t{' '.join(en.split())}\t{' '.join(ko.split())}")
    if not seen:
        print("lint-korean: the app repos were not found next to this one", file=sys.stderr)
        return 1
    return 0


def targets(argv: list[str]) -> list[Path]:
    paths = [Path(a) for a in argv if not a.startswith("-")]
    if paths:
        return [p if p.is_absolute() else ROOT / p for p in paths]
    return sorted(ROOT.glob("Content/**/*.ko.md")) + sorted(ROOT.glob("Content/**/*.ko.yaml"))


def main() -> int:
    if "--selftest" in sys.argv:
        return selftest()
    if "--app-glossary" in sys.argv:
        return app_glossary()
    quiet = "--quiet" in sys.argv
    files = targets(sys.argv[1:])
    if not files:
        print("lint-korean: no .ko files found")
        return 0

    all_errors, all_warnings = [], []
    for path in files:
        if not path.exists():
            all_errors.append(f"  [ERROR] {path}: no such file")
            continue
        errors, warnings = check(path, quiet)
        all_errors += errors
        all_warnings += warnings

    for line in all_errors + all_warnings:
        print(line)
    print(f"\nlint-korean: {len(files)} file(s), "
          f"{len(all_errors)} error(s), {len(all_warnings)} warning(s)")
    if all_errors:
        return 1
    print("✓ Korean lint clean")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
