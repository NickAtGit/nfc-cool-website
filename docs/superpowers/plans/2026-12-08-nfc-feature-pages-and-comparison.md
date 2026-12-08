# NFC Feature Pages and the NFC Tools Comparison Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Six new NFC feature pages, the NFC Reader & Writer page as their hub, 3D-scene pictures for all of them, and a `/vs/nfc-tools/` comparison, in English.

**Architecture:** Feature pages are YAML in `Content/Data/Features/` rendered by `FeaturePageRenderer` (registered in its `slugs`); cards on `/` and `/features/` come from the same YAML, with live scenes mapped in `Sources/Site/Helpers/FeatureCards.swift`. Scenes are built in `~/Developer/NFCcoolScenes`, exported to `Content/StaticFiles/scenes/` by `Scripts/scenes/build.sh`, stills rendered by `Scripts/scenes/render-poster.mjs`. The comparison is a Markdown page with a `{{PRICING_TABLE:...}}` mount, like `Content/Pages/business-card-vs-blinq.md`.

**Tech Stack:** Swift SiteKit (`swift run Site build|serve|i18n-check`), YAML, Blender 5.2 via NFCcoolScenes, Node 22 + Chrome for stills.

**Spec:** `docs/superpowers/specs/2026-12-08-nfc-feature-pages-and-comparison-design.md`; facts: `docs/superpowers/specs/2026-12-08-nfc-feature-pages-research.md`.

## Global Constraints

- Every claim about NFC.cool holds on main, per platform and plan, as in the research file; nothing from branches (Skylanders, Chameleon Ultra) or hidden code ("require password to read", dynamic variables).
- Public copy never says what NFC.cool lacks or where a rival wins; no rows where NFC Tools has something NFC.cool lacks (Tasks/conditions, emulation, Flipper export, OpenTag3D/OpenSpool).
- A rival cell for a feature its pages don't state is "–", never "✗"; the sources note says "not listed on its App Store page or wakdev.com on <date>".
- Copy: no em dashes (periods, colons), Nico's plain voice, the maker note on the comparison ("I build NFC.cool, so read this with that in mind.").
- English only, except the hub's two factual fixes, which go into all 14 hub files.
- New English-only files go under `enOnly.files` in `i18n.yaml`.
- Pictures: brand blue #0A84FF only on screens and NFC moments, no brands or logos, phone screens without words (NFCcoolScenes `docs/agent-brief.md`).
- Every picture and every changed page is looked at (Read the image / screenshot) before it is committed.
- The shared checkout has other people's uncommitted files (`Theme/`, `TODO.md`, `Scripts/scenes/phone-figures.mjs`, `Content/StaticFiles/scenes/phone-figures.mjs*`): `git add` only this plan's files, never `-A`.
- Nothing is pushed to main without Nico's go (push to main deploys nfc.cool).

## Review Focus

1. A Platinum feature shown without "Platinum" reads as free: every new page's Free vs Platinum table matches the gating in the research file (Task 3–5 check step).
2. A feature on one platform shown on both: each section's `platforms` and each comparison cell matches the research file (App Blocker iOS only, crypto Android only, Alarm iOS 26+, e-ink iOS, IC card per Task 4's Android check).
3. Four columns on a 390 px phone overflow: the comparison table is checked at 390x844 (Task 8).
4. A locale page still showing the old crypto/Smart Poster claim: grep all 14 built hubs (Task 1).
5. A new page missing from `/de/features/` etc. is expected (English only); a new page breaking a locale build is not: `i18n-check` 0 errors and the `de` build has no dead `/features/<new>/` card links (Task 2).

---

### Task 1: Hub factual fixes in all 14 languages

**Files:**
- Modify: `Content/Data/Features/nfc-reader-writer.yaml` and its 13 `.<lang>.yaml` siblings

- [ ] **Step 1:** In each file, set the "Cryptocurrency on a Tap" subsection's `platforms` to `"Android"` and make its body say it is written in the Android app (Bitcoin, Ethereum, Litecoin; drop Solana and Lightning, which the code doesn't write). In the "Record Types" spec group, remove the "Smart Poster (composite)" item.
- [ ] **Step 2:** Run `swift run Site i18n-check` → `0 error(s)`; `swift run Site build`; then `grep -l "Smart Poster" _Site/*/features/nfc-reader-writer/index.html _Site/features/nfc-reader-writer/index.html` → no output.
- [ ] **Step 3:** Commit `fix(features): crypto writing is Android only, Smart Poster is not written` (the 14 YAML files only).

### Task 2: Room for six pages: slugs, scene map, English-only

**Files:**
- Modify: `Sources/Site/Renderers/FeaturePageRenderer.swift:14-22`, `Sources/Site/Helpers/FeatureCards.swift` (`featureCardScenes`), `i18n.yaml` (`enOnly.files`)

**Interfaces:**
- Produces: slugs `passport-reader`, `ic-card-reader`, `ntag-424-dna`, `nfc-app-blocker`, `nfc-alarm`, `amiibo` (in this order after `nfc-reader-writer`, before `qr-scanner`); scene keys `passport`, `iccard`, `ntag424`, `appblocker`, `alarm`, `amiibo`.

- [ ] **Step 1:** Add the six slugs to `FeaturePageRenderer.slugs` in the order above. Add the six entries to `featureCardScenes` with frame `0` as a placeholder (Task 7 sets the real poster frame). Cards keep their YAML image until the still exists (existing behaviour).
- [ ] **Step 2:** Add `Content/Data/Features/<slug>.yaml` for each of the six to `enOnly.files`, with a comment `# NFC feature pages, English first (spec 2026-12-08); translate in the second round.`
- [ ] **Step 3:** Commit together with Task 3 (a slug without a YAML is skipped, so this alone changes nothing visible).

### Task 3: Passport & ID Reader, NFC Alarm, Amiibo pages (scenes already designed)

**Files:**
- Create: `Content/Data/Features/passport-reader.yaml`, `nfc-alarm.yaml`, `amiibo.yaml`

**Interfaces:**
- Consumes: Task 2's slugs. Model: `Sources/Site/Models/FeatureData.swift` (`card`, `hero`, `capabilities`, `subsections` with `platforms`, `specs`, `pricing`, `faq`, `relatedReading`).

- [ ] **Step 1:** Write each YAML from the research file and its blog guide (`Content/Blog/2026-07-20-read-passport-nfc-chip.md`, `2026-09-24-nfc-alarm-clock.md`, `2026-07-02-amiibo-iphone-android-read-collect-backup.md`): card (short), hero, 3–5 capabilities, 2–4 subsections with `platforms`, a `pricing` table `columns: ["Free", "Platinum"]` from the research file's gating, 3–5 FAQ, `relatedReading` linking the guide and `/features/nfc-reader-writer/`. Images: point at the blog guide's cover until Task 7 replaces them.
  - Passport: Free = MRZ by camera or by hand, chip photo and data; Platinum = genuineness check, documents wallet, PDF report. Platforms "iOS · Android"; note iPhone needs built-in NFC.
  - NFC Alarm: Free. Platforms "iOS · Android"; iOS 26 or later.
  - Amiibo: Free = identify, collection; Platinum = backup, restore to a blank NTAG215 with keys you import. Say nothing that reads as supplying keys.
- [ ] **Step 2:** Check every sentence against the research file; any claim not in it is removed or verified in code first.
- [ ] **Step 3:** `swift run Site build` → `_Site/features/{passport-reader,nfc-alarm,amiibo}/index.html` exist, the home and `/features/` grids have the three cards, `/de/` has none of them. `swift run Site i18n-check` → 0 errors.
- [ ] **Step 4:** Screenshot each page at 1280x900 and 390x844 with `swift run Site serve` running; Read the screenshots.
- [ ] **Step 5:** Commit `feat(features): Passport & ID Reader, NFC Alarm and Amiibo pages` (Task 2's files + three YAMLs).

### Task 4: IC Card Reader page (after an Android check)

**Files:**
- Create: `Content/Data/Features/ic-card-reader.yaml`

- [ ] **Step 1:** In `~/Developer/NFC-Android` (origin/main, read only: `git show origin/main:<path>`) and `~/Developer/NFCService-Android`, find which of transit balance/trips, EMV card type, DESFire browser and security keys the Android app offers, and whether any is Platinum. Append the result to the research file's IC cards line.
- [ ] **Step 2:** Write the YAML as in Task 3 from that and `Content/Blog/2026-11-22-check-transit-card-balance-iphone.md`, with per-subsection `platforms`.
- [ ] **Step 3:** Build, i18n-check, screenshots as in Task 3.
- [ ] **Step 4:** Commit `feat(features): IC Card Reader page` (YAML + research file).

### Task 5: NTAG 424 DNA & ICODE and NFC App Blocker pages

**Files:**
- Create: `Content/Data/Features/ntag-424-dna.yaml`, `nfc-app-blocker.yaml`

- [ ] **Step 1:** Write both as in Task 3. NTAG 424 page covers NTAG 424 DNA, ICODE and NTAG 5, originality checks and CSV chip provisioning; guides `2026-07-24-ntag-424-dna-counterfeit-proof-nfc-tags.md`, `2026-10-04-nxp-icode-3-slix-ntag-5.md`. App Blocker: platforms "iOS" only, not on Mac; Platinum to lock, unlocking stays free; guide `2026-12-06-nfc-app-blocker-iphone.md`.
- [ ] **Step 2:** Build, i18n-check, screenshots as in Task 3.
- [ ] **Step 3:** Commit `feat(features): NTAG 424 DNA & ICODE and NFC App Blocker pages`.

### Task 6: Hub sections (English)

**Files:**
- Modify: `Content/Data/Features/nfc-reader-writer.yaml`

- [ ] **Step 1:** Add subsections, each with `platforms` and a link: one short section per new page (linking `/features/<slug>/`), e-ink phone cases (iOS, guide `2026-10-12-nfc-e-ink-phone-case-iphone.md`), Digital Product Passport (read Free, write Platinum, guide `2026-02-09-eu-digital-product-passport-2026.md`), x-callback-url read-uid (iOS, `/x-callback-url/`), widgets and Control Center (iOS), multi-record writing. Fix the "Write 25+ Message Types" capability to the real lists (iOS 26 types; Android adds App Launch, crypto, 18 social platforms).
- [ ] **Step 2:** Add the new rows to `pricing` (Free/Platinum from the research file).
- [ ] **Step 3:** Build, screenshot the hub, commit `feat(features): the NFC page links the new pages and gains six sections`.

### Task 7: Scenes: export the three designed ones, build three new ones

**Files:**
- NFCcoolScenes: `scenes/passport.blend`, `alarm.blend`, `amiibo.blend` (exist); new `iccard`, `ntag424` (story exists in `catalog.json`), `appblocker`
- Website: `Scripts/scenes/build.sh` (`SCENES`), `Content/StaticFiles/scenes/<key>.*`, `Content/Assets/images/Features/Scenes/<key>-v1.webp`, `Sources/Site/Helpers/FeatureCards.swift` (frames)

- [ ] **Step 1:** Add `passport alarm amiibo` to `SCENES` in `build.sh`; run `Scripts/scenes/build.sh` (through the shared build gate, memory `shared-build-lock`); check the GLB/JSON/MP4 exist.
- [ ] **Step 2:** For `iccard`, `ntag424`, `appblocker`: write the story into `catalog.json` (problem, tap, payoff) and show it to Nico before modelling; then build each by `docs/agent-brief.md` (`scripts/scenes.py render <key> --target still`, Read the stills), get Nico's look approval, export as in Step 1.
- [ ] **Step 3:** With `swift run Site serve`, render each card still: `node Scripts/scenes/render-poster.mjs http://localhost:8080/features/ Content/Assets/images/Features/Scenes/<key>-v1.webp 960 <view index>`; pick the frame, set it in `featureCardScenes`; Read every still.
- [ ] **Step 4:** Point each page's `hero.heroImagePath` and `card.imagePath` at its still. Build, screenshot home, `/features/` and each page.
- [ ] **Step 5:** Commit per scene in NFCcoolScenes; one website commit `feat(features): live scenes for the six NFC pages`.

### Task 8: Section stills from scenes

**Files:**
- Create: `Content/Assets/images/Features/<slug>-<section>.webp` (1200x900, like the existing stills)

- [ ] **Step 1:** List each new subsection and the scene and frame that shows it (existing scenes first: `sonicare`, `openprinttag`, `safe`, `safevault`, `csvbatch`, `productpassport`, `tapcounter`, `widgets`, `siri`; the Task 7 scenes for the new pages). Show the list to Nico.
- [ ] **Step 2:** Render each with `render-poster.mjs ... 1200x900 <view>` from a page that carries the scene; Read every still.
- [ ] **Step 3:** Set each subsection's `imagePath`/`imageAlt`; build, screenshot, commit `feat(features): scene stills for the NFC sections`.

### Task 9: `/vs/nfc-tools/`

**Files:**
- Create: `Content/Pages/vs-nfc-tools.md` (slug `vs/nfc-tools`), `Content/Data/Pricing/vs-nfc-tools.yaml`
- Modify: `i18n.yaml` (`enOnly.files`, both files)

- [ ] **Step 1:** Re-read the wakdev sources listed in the research file (App Store, wakdev.com pages; try Google Play again); update the research file and its date.
- [ ] **Step 2:** Write the YAML: `columns: ["NFC.cool iPhone", "NFC.cool Android", "NFC Tools iPhone", "NFC Tools Android"]`, rows grouped by area (reading, writing, tag security, NTAG 424 and ICODE, passports and cards, automation, special tags, platforms), only rows NFC.cool has; cells "✓", "✓ Platinum", "✓ Pro", "–". Header comment with sources and date, like `business-card-vs-blinq.yaml`.
- [ ] **Step 3:** Write the page like `business-card-vs-blinq.md`: maker note, The Short Version (why pick NFC.cool; NFC Tools credited as long established with a large user base), the table, the sources note with date, one short section per area linking the feature pages and guides, NFC.cool Tools store buttons with `ct=web-vs-nfc-tools-en` / `utm_campaign=web-vs-nfc-tools-en`, FAQ.
- [ ] **Step 4:** Build, i18n-check; screenshot at 1280x900 and 390x844. If the four-column table overflows at 390 px, make it scroll inside its box in the pricing-table CSS (one rule), not a new component.
- [ ] **Step 5:** Commit `feat(vs): NFC.cool Tools vs NFC Tools`.

### Task 10: Hand over

- [ ] **Step 1:** Full `swift run Site build` and `i18n-check`; list the commits.
- [ ] **Step 2:** Send Nico the screenshots and ask before pushing to main.
