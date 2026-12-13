# Competitor Alternatives Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Put NFC.cool into "<competitor> alternative(s)" searches. This adds up to seven English roundup pages, puts "Alternative" in the titles of the four vs pages, and adds paste-ready copy for the directory sites.

**Architecture:** The roundups are Markdown pages rendered by the existing `MarketingPageRenderer`, built from the same hero, card and FAQ blocks as the vs pages. One Swift addition emits `ItemList` + `FAQPage` JSON-LD for `alternatives/` slugs. It reads the page's own cards and FAQ, so the markup always matches what is shown. A Node test checks the built pages.

**Tech Stack:** SiteKit (Swift 6.2), Markdown + raw HTML pages, `node --test` against `_Site/`.

**Spec:** `docs/superpowers/specs/2026-12-13-competitor-alternatives-design.md`

## Global Constraints

- English only. Every new page and its pricing YAML goes under `enOnly.files` in `i18n.yaml`.
- URLs: `/alternatives/nfc-tools/` and `/business-card/alternatives/<slug>/`, where slug is one of `blinq`, `hihello`, `popl`, `wave`, `mobilo`, `v1ce`. Files: `Content/Pages/alternatives-nfc-tools.md` and `Content/Pages/business-card-alternatives-<slug>.md`.
- No Linq anywhere: Linq has pivoted.
- Every competitor fact is read from the competitor's own page (or its App Store or G2 reviews) on the day of writing. The page names the date, and the source is linked. A fact that can't be found is left out.
- Research gate: a competitor needs at least two dated, sourced reasons people leave it, or its page is dropped from this round.
- No `Review` or rating markup for other companies' apps.
- The Tools roundup never mentions Pro, premium or paid. Business Card roundups may name prices.
- First-person developer voice. The disclosure line comes first ("I build NFC.cool …, so read this with that in mind"). English Title Case headings. No em or en dashes. No emojis.
- Store links: App Store `ct=web-alt-<slug>-en`, Play `utm_campaign%3Dweb-alt-<slug>-en`. Tools: id `1249686798`, Play `cool.nfc`. Business Card: id `6502926572`, Play `cool.nfc.businesscard`.
- Copy is settled with Nico. Blinq is the pilot, and nothing after Task 2 starts until he approves it.
- Work on a new branch from `main` (`feat/competitor-alternatives`, in the worktree `.claude/worktrees/feat-competitor-alternatives`), not on `blog/history-of-the-business-card`.

## Review Focus

1. **A roundup whose JSON-LD lists apps the page does not show,** or misses some. The list is read from the cards, and Task 2's test compares the two counts.
2. **A competitor listed in its own roundup** (Blinq on the Blinq page). Task 2's test asserts the page's own competitor is not among the `ItemList` names.
3. **A vs page and its roundup without a link to each other,** so Google sees two unrelated pages. Task 3's test asserts the link in both directions.
4. **A stale or undated fact.** Each page must contain "Checked on <Month D, 2026>". Task 2's test asserts that pattern on every alternatives page.
5. **A store link carrying another page's campaign id.** `i18n-check` checks the language suffix only, so Task 2's test asserts `web-alt-<slug>-en` matches the page's own slug.

---

### Task 1: Research Sheet

**Files:**
- Create: `docs/marketing/alternatives-research.md`

**Interfaces:**
- Produces: one section per competitor (`## Blinq`, `## HiHello`, `## Popl`, `## Wave`, `## Mobilo`, `## V1CE`, `## NFC Tools`). Each section has:
  - `Reasons people leave` (2 or more bullets, each with a source URL and the date checked)
  - `Alternatives to list`: 5 or 6 apps, each with a one-line strength, a one-line weakness, its platforms and, for Business Card only, its starting price, each sourced
  - `Verdict: build | drop`
- Tasks 2 and 4 write only from this sheet.

- [ ] **Step 1:** For each Business Card competitor, read its pricing page, its App Store listing and its G2 reviews. Start from `Content/Blog/2026-02-02-best-digital-business-card-apps-2026.md` (facts from 2026-11-05) and `Content/Data/Pricing/business-card-vs-*.yaml` (facts from 2026-12-02), then re-check them today.
- [ ] **Step 2:** For NFC Tools, check which alternatives are still on the stores: NXP TagInfo, NXP TagWriter, GoToTags, Simply NFC, MIFARE Classic Tool. Facts about NFC Tools itself come from `Content/Data/Pricing/vs-nfc-tools.yaml` (checked 2026-12-10).
- [ ] **Step 3:** Set each section's Verdict by the research gate. Report the verdicts to Nico in one line each.
- [ ] **Step 4: Commit** `docs: research sheet for the competitor alternatives pages`.

### Task 2: Blinq Pilot Page and Its Structured Data

**Files:**
- Create: `Content/Pages/business-card-alternatives-blinq.md`
- Create: `Scripts/alternatives/tests/alternatives.test.mjs`
- Modify: `Sources/Site/StructuredData.swift`: add `alternativesPageGraph`
- Modify: `Sources/Site/Renderers/MarketingPageRenderer.swift`: a new `case` before `default`, matching `slug.hasPrefix("alternatives/") || slug.hasPrefix("business-card/alternatives/")`
- Modify: `i18n.yaml` (`enOnly.files`), `.github/workflows/deploy.yml` (run the new test next to the tools test), `AGENTS.md` (the build/test command list and a Sitemap row)

**Interfaces:**
- Card markup, which the parser reads: `<article class="page-card nfc-feature-card alt-app" data-alt-name="<App>" data-alt-url="<official URL>">`. NFC.cool's card comes first. Its URL is `https://nfc.cool/business-card/` (or `https://nfc.cool/` for Tools).
- `StructuredData.alternativesPageGraph(baseURL: String, homePath: String, pageTitle: String, pagePath: String, apps: [(name: String, url: String)], faq: [FAQItem]) -> String` returns a breadcrumb, an `ItemList` (`ListItem` → `SoftwareApplication` with `name` and `url` only) and an `FAQPage` when `faq` is non-empty.
- `MarketingPageRenderer.altApps(inHTML: String) -> [(name: String, url: String)]` is private static. It sits next to `faqItems(inHTML:)` and uses the same regex style.

- [ ] **Step 1: Write the failing test** in `Scripts/alternatives/tests/alternatives.test.mjs`. Follow the pattern in `Scripts/prices/tests/built-pages.test.mjs` (skip when `_Site/` is missing). Loop over every built `alternatives/*/index.html` and `business-card/alternatives/*/index.html`, plus an explicit `business-card/alternatives/blinq/index.html` that must exist. For each page, assert:
  - the JSON-LD has an `ItemList` whose names equal the page's `data-alt-name` values, in order
  - the first name is `NFC.cool Business Card` (or `NFC.cool Tools` on the Tools page)
  - the page's own competitor (the slug's display name) is not in the list
  - there is an `FAQPage` with as many questions as the page has `details.faq-item` elements
  - the text matches `/Checked on (January|February|March|April|May|June|July|August|September|October|November|December) \d{1,2}, 20\d\d/`
  - every `ct=` and `utm_campaign%3D` value equals `web-alt-<slug>-en`
  - the visible text has no `—` or `–`
  - `<title>` contains `Alternatives`
- [ ] **Step 2:** Run `swift run Site build && node --test "Scripts/alternatives/tests/*.test.mjs"`. Expected: FAIL, because the Blinq page does not exist.
- [ ] **Step 3: Write the page** from the research sheet, following the spec's seven-part structure.
  - Frontmatter: `title: "Best Blinq Alternatives in 2026"`, `slug: "business-card/alternatives/blinq"`, `description` (155 characters or fewer, naming the check date), `image: "/assets/images/BusinessCard/og-business-card.webp"`, `relatedPosts: [best-digital-business-card-apps-2026, nfc-business-card-vs-qr-code, share-digital-business-card-without-app-download]`.
  - The hero, store buttons and FAQ markup copy `Content/Pages/business-card-vs-blinq.md`.
  - The Short Version table is plain Markdown: App | Best for | From | Platforms.
  - Draft two or three options for the hero line and for the "why people leave" framing, for Nico.
- [ ] **Step 4:** Implement `alternativesPageGraph` and `altApps(inHTML:)`, then wire the new `case`.
- [ ] **Step 5:** Run the build, `swift run Site i18n-check` (0 errors) and the new test. Expected: PASS.
- [ ] **Step 6: Nico reviews the pilot.**
  - Serve it with `swift run Site serve` and screenshot `/business-card/alternatives/blinq/`.
  - Put the copy options in front of him with AskUserQuestion, one question at a time.
  - Apply his choices. Write down the approved pattern (hero line shape, section order, tone of the weaknesses) at the bottom of the research sheet.
- [ ] **Step 7: Commit** `feat(alternatives): Best Blinq Alternatives page with ItemList and FAQ markup`.

### Task 3: Put "Alternative" in the vs Pages and Link Each Pair

**Files:**
- Modify: `Content/Pages/vs-nfc-tools.md`, `business-card-vs-blinq.md`, `business-card-vs-hihello.md`, `business-card-vs-popl.md`
- Modify: `Scripts/alternatives/tests/alternatives.test.mjs`

**Interfaces:**
- Consumes: the roundup URLs from Task 2 and Task 4. A link to a roundup that was dropped in Task 1 is not added.

- [ ] **Step 1: Write the failing test.**
  - Each vs page's `<title>` contains `Alternative`.
  - Each vs page links to its roundup if that roundup was built.
  - Each roundup links to its vs page, as an `<a href>` in the built HTML.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3:** Change the four pages:
  - Titles: `"Blinq Alternative: NFC.cool vs Blinq Compared"` (and the same for HiHello and Popl), `"NFC Tools Alternative: NFC.cool Tools vs NFC Tools"`.
  - The `description` gains "alternative to <X>".
  - The first paragraph uses the words "an alternative to <X>" once, naturally.
  - A closing `## Other <X> Alternatives` section, placed before the FAQ, has one sentence and a link to the roundup.
  - The H1, the tables and the body stay as they are.
- [ ] **Step 4:** Run the build, `i18n-check` and the test. Expected: PASS.
- [ ] **Step 5: Commit** `feat(vs): the comparison pages answer "alternative" searches and link their roundups`.

### Task 4: The Remaining Roundups

**Files:**
- Create: `Content/Pages/alternatives-nfc-tools.md` and `Content/Pages/business-card-alternatives-{hihello,popl,wave,mobilo,v1ce}.md`, only those with `Verdict: build`
- Modify: `i18n.yaml` (`enOnly.files`)

**Interfaces:**
- Consumes: Task 2's card markup and the approved pattern; Task 1's sheet.

- [ ] **Step 1:** Write each page from the approved pattern.
  - Its "why people leave" section uses only that competitor's own reasons from the sheet.
  - Its alternatives list leaves out the competitor itself.
  - The Tools page uses the NFC hero scene from `vs-nfc-tools.md`, has no prices, and links `/vs/nfc-tools/`.
- [ ] **Step 2:** Run the build, `i18n-check` and `node --test "Scripts/alternatives/tests/*.test.mjs"`. The Task 2 test covers every built page. Expected: PASS.
- [ ] **Step 3:** Nico reviews all the pages in one batch, as screenshots plus any open copy options. Apply his changes and run Step 2 again.
- [ ] **Step 4: Commit** `feat(alternatives): roundups for <the built list>`.

### Task 5: Make the Roundups Findable

**Files:**
- Modify: `Content/Blog/2026-02-02-best-digital-business-card-apps-2026.md` (line 53, the sentence that already links the vs pages; English only)
- Modify: `Content/Data/Features/nfc-reader-writer.yaml` (next to the `/vs/nfc-tools/` link at line 253)
- Modify: `Content/Pages/business-card.md`, only if it already links a vs page; otherwise leave it alone

- [ ] **Step 1:** Add the roundup links next to the existing vs links.
- [ ] **Step 2:** Build, then check the result:
  - `grep -l "alternatives/" _Site/sitemap*.xml _Site/llms.txt` lists both files.
  - Every built roundup URL appears in the sitemap.
  - `i18n-check` reports 0 errors.
- [ ] **Step 3: Commit** `feat(alternatives): link the roundups from the 2026 roundup post and the NFC page`.

### Task 6: Directory Listing Copy

**Files:**
- Create: `docs/marketing/directory-listings.md`

- [ ] **Step 1:** Write one section per site, each with: action, name, tagline within the site's limit, description, categories, tags, platforms, pricing model, links with `utm_source=<site>`, and screenshots (existing files under `Content/Assets/images/`). The action for each site:

  | Site | Action |
  | --- | --- |
  | AlternativeTo | Rename "NFC for iPhone" to NFC.cool Tools and update it. Add a new NFC.cool Business Card listing. Then "suggest as alternative" for each competitor in the spec. |
  | G2 | Claim and update (Nico has an account). |
  | Product Hunt | Update the listing only, no launch day. |
  | Capterra (also feeds GetApp and Software Advice) | New submission. |
  | SourceForge | New submission. |

- [ ] **Step 2:** Check the file: the copy has no dashes and no emojis, and it contains no private data, because the repo is public.
- [ ] **Step 3: Commit** `docs: directory listing copy for AlternativeTo, G2, Capterra, SourceForge, Product Hunt`.

### Task 7: Final Gates

- [ ] **Step 1:** Run `swift run Site i18n-check`, `swift run Site build`, `node --test "Scripts/alternatives/tests/*.test.mjs"`, `node --test Scripts/tools/tests/*.test.mjs` and `node --test "Scripts/prices/tests/*.test.mjs"`. Expected: all pass, with 0 errors.
- [ ] **Step 2:** Tell Nico what is ready to merge and which competitors were dropped and why. Hand him `docs/marketing/directory-listings.md` with the submission steps. Do not push or merge unless he asks.
