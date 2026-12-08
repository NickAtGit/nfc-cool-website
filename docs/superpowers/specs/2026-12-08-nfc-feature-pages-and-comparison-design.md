# NFC Feature Pages and the NFC Tools Comparison

Date: 2026-12-08. Decided with Nico, one question at a time.

## Why

Nico wants comparison pages that show how much richer NFC.cool Tools is in NFC features than
its rivals, starting with NFC Tools (wakdev), the app people search for (rank 1 for "nfc" on the
US App Store, 15,280 ratings; NFC.cool is rank 2 with 6,872). Price is not the argument: NFC
Tools is basically free (Pro is $3.99).

Building the comparison showed that the site itself undersells the app: the one NFC feature
page (`Content/Data/Features/nfc-reader-writer.yaml`) leaves out passports, IC cards, NTAG 424
DNA, ICODE, App Blocker, NFC Alarm, Amiibo and more. So the feature pages come first, and the
comparison links to them.

## Goals

1. Six new feature pages under `/features/`, each able to rank on its own searches.
2. The NFC Reader & Writer page becomes the hub: fixed, extended, linking to the six.
3. A comparison page at `/vs/nfc-tools/`, the template for later rivals.

## Non-goals

- Scanners (QR, barcode, document, 3D, room) on the comparison: NFC features only.
- Business Card comparisons: a later, separate round.
- Translations in this round: English first (see Languages).
- Features that exist only on branches (Skylanders, Chameleon Ultra) or are hidden
  ("require password to read"): never shown until they ship on main.

## Anti-goals

- Public copy never says what NFC.cool lacks or where a rival wins (memory
  `never-talk-against-us`). The comparison leaves out rows where NFC Tools has something
  NFC.cool does not (Tasks with conditions, tag emulation, Flipper export, OpenTag3D/OpenSpool).
  The rival gets fair, factual credit (long established, large user base).
- No claim about the rival that its own pages do not support. Every rival row is sourced and
  dated; "not listed" means not stated on its App Store page or wakdev.com, checked on a date.
- No claim about NFC.cool that the code on main does not support, per platform.

## Decisions (Nico)

| Question | Answer |
|---|---|
| Layout | Own pages for the six + the NFC page as hub |
| Smaller features | Sections on the hub, linking their blog guides |
| Pictures | New images per page |
| Image style | An NFCcoolScenes 3D scene per page (card + hero) and section stills in the existing style |
| Languages | English first; translate in a second round |
| Plans | A Free vs Platinum table on every new page; the hub's table gains the new rows |
| Comparison | A page at `/vs/nfc-tools/` in the style of the Business Card vs pages |
| Home page | All 13 feature cards on the home grid (no code change) |
| Section stills | Rendered in Blender from NFCcoolScenes, like the cards and heroes |
| Comparison table | Split by platform: NFC.cool iOS, NFC.cool Android, NFC Tools iOS, NFC Tools Android |

## The six new pages

Each is a `Content/Data/Features/<slug>.yaml` (the existing feature model: `card`, `hero`,
`capabilities`, `subsections`, `specs`, `pricing`), rendered by `FeaturePageRenderer`, listed by
`FeaturesIndexRenderer`. Facts come from the inventory of 2026-12-08 (iOS `nfcreader`,
`NFCService`, Android `NFC-Android`, `NFCService-Android`, main branches) and from the blog guide
named, which is linked from the page.

| Slug (proposed) | Covers | Platforms | Blog guide | Scene |
|---|---|---|---|---|
| `passport-reader` | MRZ by camera or by hand, chip photo and data; Platinum: genuineness check (CSCA), documents wallet, PDF report | iOS (iPhone with NFC), Android | read-passport-nfc-chip | `passport` (exists) |
| `ic-card-reader` | Transit and e-money balance and trips (Suica, PASMO, Octopus, Clipper, Opal, Navigo, Lisboa Viva, OV-chipkaart and more), payment card type, DESFire browser, security keys (FIDO, OATH, PIV) | iOS, Android: per-feature check needed | check-transit-card-balance-iphone | new |
| `ntag-424-dna` | NTAG 424 DNA: deep read and originality free; SUN/SDM verification (AES, LRP), tamper status, counter, keys, access rights, encrypted vault; ICODE and NTAG 5 configuration; CSV chip provisioning; originality checks | iOS, Android | ntag-424-dna-counterfeit-proof-nfc-tags, nxp-icode-3-slix-ntag-5 | new |
| `nfc-app-blocker` | Screen Time shield on chosen apps, unlocked by a tag; schedules, breaks, emergency unlock, Live Activity, widget, Focus filter | iOS only (not Mac) | nfc-app-blocker-iphone | new |
| `nfc-alarm` | The alarm stops only when the tag is scanned | iOS 26+, Android | nfc-alarm-clock | `alarm` (exists) |
| `amiibo` | Identify, collection; Platinum: backup, restore to a blank NTAG215 with keys the user imports | iOS, Android | amiibo-iphone-android-read-collect-backup | `amiibo` (exists) |

The IC card row needs a per-feature platform check on Android (Nico confirmed IC cards are on
Android; payment cards, DESFire and security keys per platform are still to confirm in code).

## The hub (`nfc-reader-writer.yaml`)

- Fixes: "Cryptocurrency on a Tap" is Android only; Smart Poster comes off the written record
  types (no platform writes it); the record-type list follows the real lists (iOS 26 types,
  Android incl. App Launch, crypto, 18 social platforms).
- New sections: e-ink phone cases (iOS), Digital Product Passport (read free, write Platinum),
  x-callback-url read-uid (iOS, links `/x-callback-url/`), widgets and Control Center (iOS),
  multi-record writing, NFC Alarm, App Blocker; each new page gets a short section with a link.
- The Free vs Platinum table gains the new rows.

## The comparison (`/vs/nfc-tools/`)

A page in the style of `business-card-vs-blinq.md`: the maker note, "The Short Version", one
table through `{{PRICING_TABLE:vs-nfc-tools}}` (four columns, NFC.cool iOS / NFC.cool Android /
NFC Tools iOS / NFC Tools Android; ✓ where it exists, a Platinum or Pro note where a plan is
needed; rows grouped by area: reading,
writing, tag security, NTAG 424 and ICODE, passports and cards, automation, special tags,
platforms), the date the rival was checked with its sources, then a short section per area that
links to the feature pages. Store buttons for NFC.cool Tools. Rows only where NFC.cool has the
feature; shared features shown as both checked. Builder's call: a rival cell for a feature its
pages don't state is a dash, not a cross, and the sources note says "not listed on its App Store
page or wakdev.com on 8 December 2026". The table must stay readable on a phone at four columns
(check `PricingTableRenderer` and its CSS; adjust only if it overflows).

## Images

- Card, hero and section stills all come from `~/Developer/NFCcoolScenes` (Nico). The existing
  AI-looking stills (`nfc-reader-writer-*.webp`) stay as they are in this round.
- Card and hero: a 3D scene from `~/Developer/NFCcoolScenes`, exported like the existing feature
  cards (transparent still + animation, see commit f32e254). Existing scenes are reused where
  they fit (`passport`, `alarm`, `amiibo`); three new scenes: IC card, NTAG 424, App Blocker.
- Every picture is looked at before it is published (memory `look-before-showing-ui`).

## Languages

English only in this round, with one exception (builder's call): the hub's two factual fixes
(crypto is Android only, Smart Poster off the written types) go into all 14 hub files now, since
they are removals and platform badges, so no language keeps an untrue claim. The six new pages and the comparison go under `enOnly` in
`i18n.yaml` so the translation check passes; the second round translates them and the hub
changes into the 13 languages and removes them from `enOnly`.

## Order of work

1. Hub fixes and the six pages' copy (English), with Free vs Platinum tables.
2. Scenes and stills.
3. The comparison page.
4. Translation round (separate).

## Research

The NFC.cool inventory (per platform, Free/Platinum, file paths) and the dated NFC Tools check
(sources per claim) are in `2026-12-08-nfc-feature-pages-research.md` next to this file. Before
the comparison is written, the IC card features on Android are checked per feature, and the
wakdev pages are read again and the date updated.

## Open

- Slugs above are proposals.

## Left to the builder

Section order on each page, copy in Nico's voice (no em dashes, no talking against NFC.cool),
which blog screenshots inform the stills, exact table rows.
