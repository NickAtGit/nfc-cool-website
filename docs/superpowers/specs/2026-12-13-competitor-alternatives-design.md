# Competitor "Alternative" Pages and Listings: Design

Date: 2026-12-13. Status: draft for Nico's approval; Nico chose all three parts and answered the directory questions.

## Why

Nico searched for "<competitor> alternative" and NFC.cool did not show up. On 2026-12-13 the
results for "NFC Tools alternative", "Blinq alternative" and "Popl alternatives" were held by:

1. **Directories**: AlternativeTo, G2, Capterra, SourceForge, Software Advice, GetApp. Each has a
   "Top alternatives to X" page. NFC.cool is on none of them as an alternative. AlternativeTo has an
   old "NFC for iPhone" listing, which may be NFC.cool's old name.
2. **Competitors' roundups**: Wave's "Best Blinq Alternative: 6 Platforms to Switch To (2026)",
   Blinq's "best HiHello alternatives". Vendors win these searches with a roundup that lists
   several apps and puts their own first.

The site has four one-to-one comparison pages (`/vs/nfc-tools/`, `/business-card/vs/blinq/`,
`/business-card/vs/hihello/`, `/business-card/vs/popl/`), all English-only, all a few days old, and none says "alternative" in
its title or heading. Google treats "X vs Y" and "X alternative" as different searches.

Success: NFC.cool appears for "<competitor> alternative(s)" searches, on our own pages or on the
directory pages that already rank. Measured in Search Console (queries containing "alternative",
impressions and position, from the publish date) and by checking the directory pages by hand.

## Approaches considered

1. **Roundup pages on nfc.cool**: "Best <Competitor> Alternatives", 5 or 6 apps each, honest,
   NFC.cool first and disclosed. The format that ranks today.
2. **Retitle the existing vs pages** to name "alternative".
3. **Directory listings**: AlternativeTo, G2, Capterra, SourceForge, Product Hunt.

Claude recommended 1 and 3 and skipping 2, so the vs pages and the roundups would not compete
for the same search. **Nico chose all three.** To keep them apart, each targets a different
search (see Keyword split).

## Goals

- One roundup page per competitor, aimed at "best <competitor> alternatives".
- The four vs pages also answer "<competitor> alternative" (singular).
- Ready-to-paste listing copy for every directory, for Nico to submit.

## Non-goals

- No translations in this round. Like the vs pages, the new pages are English-only (`enOnly` in
  `i18n.yaml`); the competitors' searches are overwhelmingly English.
- No new vs pages for the extra competitors (Wave, Mobilo, V1CE).
- No Linq page and no Linq in any list: Linq stopped selling digital business cards, and the
  2026 roundup post already dropped it on 2026-12-02 ("Linq has pivoted").
- Claude does not submit to directories or create accounts; Nico does.
- No Reddit replies or roundup outreach (that is Part 3 of the 2026-11-11 ranking spec, separate).

## Anti-goals (would make this a failure even if it ships)

- A roundup that trashes competitors or states a fact we did not check. Every price and feature
  claim is read off the competitor's own page and dated, as on the vs pages.
- Pages that look like doorway pages: six near-identical texts with the name swapped. Each roundup
  must start from why people leave that particular competitor.
- Pricing talk where it does not belong: Tools pages follow the feature-post rule (no Pro/paid).
  Business Card roundups may name prices, as the vs pages and the 2026 roundup post do.

## Keyword split

| Search | Page |
| --- | --- |
| "nfc tools alternative", "nfc tools vs …" | `/vs/nfc-tools/` (retitled) |
| "best nfc tools alternatives", "apps like nfc tools" | `/alternatives/nfc-tools/` (new) |
| "blinq alternative", "nfc.cool vs blinq" | `/business-card/vs/blinq/` (retitled) |
| "best blinq alternatives", "apps like blinq" | `/business-card/alternatives/blinq/` (new) |

Same for HiHello and Popl. Each roundup links to its vs page ("the full comparison") and the vs
page links back ("other alternatives to Blinq"), so Google sees two related pages, not two
copies.

## Part 1: Roundup pages (new)

**Pages and URLs** (Claude's call, mirroring the vs URL scheme):

- Tools: `/alternatives/nfc-tools/` (`Content/Pages/alternatives-nfc-tools.md`).
- Business Card: `/business-card/alternatives/<slug>/` for `blinq`, `hihello`, `popl`, `wave`,
  `mobilo`, `v1ce` (`Content/Pages/business-card-alternatives-<slug>.md`).

Up to seven pages. The four with a vs page first (NFC Tools, Blinq, HiHello, Popl), then Wave,
Mobilo, V1CE.

**Research gate** (Claude's call): before writing a page, collect at least two dated, sourced
reasons people leave that competitor (its pricing page, App Store reviews, G2 reviews). A
competitor that does not reach two is dropped from this round rather than padded, so no page
is a name-swapped copy.

**Copy review** (Claude's call, following Nico's standing rule that marketing copy is settled
with him): Blinq is the pilot. Nico reviews it, with options for the hero line and the "why
people leave" framing; the rest are written to the approved pattern and reviewed together in
one batch before publishing. URLs and the competitor list are frozen once this doc is approved.

**Rendered by** `MarketingPageRenderer` like the vs pages: the same `page-hero` with the product's
store buttons (`ct=web-alt-<competitor>-en`), the same `page-cards-grid` cards, the FAQ block, the
newsletter form. No new renderer, no new CSS unless a list layout genuinely needs one
(reuse first).

**Structure of each roundup**:

1. Hero: H1 "Best <Competitor> Alternatives in 2026", the disclosure line ("I build NFC.cool, so
   read this with that in mind"), one sentence on what this page is for.
2. "Why People Look for a <Competitor> Alternative": two or three reasons specific to that
   competitor, taken from its own pricing page, App Store reviews or G2 reviews (for example
   Popl's demo-only pricing, Blinq's five-seat minimum for teams). Dated and sourced.
3. "The Short Version": a small table, one row per app: who it suits, starting price (BC only),
   platforms.
4. One card per alternative, NFC.cool first: what it does well, where it falls short, who should
   pick it. Five or six apps; the competitor itself is not in its own list.
5. "Full Comparison": link to the vs page where one exists.
6. FAQ (3 to 5 questions: "Is there a free <X> alternative?", "Which works without an app on the
   other phone?").
7. "How I Checked": date, sources, the rule that we list apps we would actually suggest.

**Candidate apps** (the builder verifies each before it goes in):

- Instead of NFC Tools: NFC.cool Tools, NXP TagInfo, NXP TagWriter, GoToTags, Simply NFC or
  NFC TagWriter-like iOS apps, MIFARE Classic Tool (Android). Only apps still on the stores today.
- Instead of a BC app: drawn from NFC.cool, Wave, Blinq, HiHello, Popl, Mobilo, V1CE (not Linq).
  `Content/Blog/2026-02-02-best-digital-business-card-apps-2026.md` already holds facts checked
  2026-11-05; re-read the competitors' pages and use today's date.

**Structured data**: breadcrumb, `ItemList` of the apps (`SoftwareApplication` items, name and
URL only, no ratings of other people's apps), and the page's FAQ. Neither exists for marketing pages today (`ItemList` is only built for
the features index in `StructuredData.swift`; FAQ only for tools, Business Card, Teams and the
online reader), so a small Swift change recognises the `alternatives/` slugs and emits both. No `Review` markup on competitors.

**Discoverability**: linked from the matching vs page, from the 2026 roundup blog post, and from
`/business-card/` and `/features/nfc-reader-writer/` where those already link the vs pages. In the
sitemap and `llms.txt` like the vs pages.

**Conventions**: English Title Case headings, first-person developer voice, no em/en dashes, no
emojis, exactly one `---` rule only where the page type already uses it. Store campaign ids end
in `-en` (`i18n-check` enforces it).

## Part 2: Retitle the four vs pages

Only the frontmatter `title`, `description`, the H1 subline and one new short section. The tables
and the body stay.

- Title pattern: "<Competitor> Alternative: NFC.cool vs <Competitor> Compared" (Business Card),
  "NFC Tools Alternative: NFC.cool Tools vs NFC Tools" (Tools).
- H1 stays "NFC.cool vs <Competitor>"; the first paragraph adds the words "an alternative to
  <Competitor>" naturally.
- New closing section "Other <Competitor> Alternatives" linking to the roundup.

## Part 3: Directory listings (copy only)

A single file, `docs/marketing/directory-listings.md`, with paste-ready copy per site:

- **AlternativeTo**: find out whether "NFC for iPhone" is NFC.cool's old listing. If yes, ask to
  rename it to NFC.cool Tools and update it; if no, a new listing. A separate listing for NFC.cool
  Business Card. Then suggest each as an alternative to: NFC Tools, NXP TagInfo, TagWriter
  (Tools); Blinq, HiHello, Popl, Wave, Mobilo, V1CE (Business Card).
- **G2** (Business Card, category Digital Business Cards; G2 feeds Capterra-family sites only
  partly, so Capterra separately), **SourceForge**, **Product Hunt** (Business Card).
- **What already exists (Nico, 2026-12-13)**: AlternativeTo's "NFC for iPhone" is NFC.cool's old
  listing, so the copy is a rename-and-update request to NFC.cool Tools, not a new listing. Nico has
  accounts on G2 and Product Hunt: claim and update steps there. Capterra (with GetApp and
  Software Advice) and SourceForge are new submissions. Product Hunt is listing text only, no
  launch day.
- Per site: name, tagline within the site's limit, description, categories, tags, platforms,
  pricing model, links with `utm_source=<site>`, screenshots to use (existing files), and the
  steps Nico takes.

## Constraints

- Facts about competitors are read from their own pages on the day of writing and dated on the
  page. If a fact cannot be found, it is left out, not guessed.
- `swift run Site i18n-check`, `swift run Site build` and the Scripts test suites pass.
- Public repo: no private data in the listings file.

## Left to the builder

- Exact wording, within Nico's voice and the rules above (marketing copy is settled with Nico
  through options before publishing, per his standing preference).
- Whether the Short Version table uses `PricingTableRenderer` (a YAML file per page) or a plain
  Markdown table.
- Which existing screenshots go to the directories.

## Calls to check (Claude's, not yet Nico's)

- English-only pages.
- The seven competitors: NFC Tools, Blinq, HiHello, Popl, Wave, Mobilo, V1CE (Linq dropped, pivoted).
- Research gate and the Blinq pilot for copy review.
- URL scheme `/alternatives/…` and `/business-card/alternatives/…`.
- Business Card roundups name prices; the Tools roundup does not.
