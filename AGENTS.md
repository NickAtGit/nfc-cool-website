# NFC.cool - website

Multi-page marketing site for the NFC.cool brand in fourteen locales (`en` plus `de`, `ja`, `pt`, `zh`, `id`, `es`, `fr`, `ar`, `it`, `tr`, `ru`, `uk`, `ko` - read the live list from `localization.languages` in `SiteConfig.yaml`), built with [SiteKit](https://github.com/FlineDev/SiteKit-Package). Uses the `blog()` recipe with a set of custom renderers layered on top in `Sources/Site/Main.swift` (landing, per-feature, features index, blog index/post, marketing pages, tag listings, 404, robots.txt, static root files) plus site-specific processors (locale region, OG image, ratings, lang picker, etc.).

## Build & serve

```bash
swift run Site build       # produce static site in _Site/
swift run Site serve       # build + dev server on http://localhost:8080
swift run Site i18n-check   # translation completeness gate (hard, run in CI)
swift run Site validate    # SiteKit's built-in file-presence check (Blog/ + Pages/ only)
python3 Scripts/lint-italian.py   # Italian-only prose lint (see below)
python3 Scripts/lint-turkish.py   # Turkish-only prose lint (see below)
python3 Scripts/lint-turkish.py --selftest   # check the Turkish lint's own rules
python3 Scripts/lint-russian.py   # Russian-only prose lint (see below)
python3 Scripts/lint-russian.py --selftest   # check the Russian lint's own rules
python3 Scripts/lint-ukrainian.py   # Ukrainian-only prose lint (see below)
python3 Scripts/lint-ukrainian.py --selftest   # check the Ukrainian lint's own rules
python3 Scripts/lint-korean.py   # Korean-only prose lint (see below)
python3 Scripts/lint-korean.py --selftest   # check the Korean lint's own rules
node --test "Scripts/fidget/tests/*.test.mjs"   # /fidget/ toy: GLB contract, three bundle, pure modules
node --test "Scripts/scenes/tests/*.test.mjs"   # blog phone figures: step controller, tilt spring, swipe vs scroll
node --test "Scripts/prices/tests/*.test.mjs"   # region-aware prices: data matches the service, region, format
node --test "Scripts/partners/tests/*.test.mjs"   # /business-card/partners/: earnings calculator, founding line
node --test "Scripts/pages/tests/*.test.mjs"   # /business-card/pages/?make=page: store forwarding by device
node --test "Scripts/alternatives/tests/*.test.mjs"   # "Best <X> Alternatives" roundups on the built site: ItemList + FAQ markup match the page, dated, own campaign ids (run after a build, in CI)
node --test Scripts/gift/tests/*.test.mjs   # /gift/: link format, ribbon, 18 themes, languages, app link exception (run in CI)
node --test Scripts/wifi/tests/*.test.mjs   # /wifi/: link format, languages, scripts send nothing, App Clip association (run in CI)
node --test Scripts/taggy/tests/*.test.mjs   # /taggy/: his mouth in every language, corners, the open circle on every screen size (run in CI)
node --test Scripts/tools/tests/*.test.mjs   # /tools/: NDEF sizes match the tag guide, decoder, vCard QR, signature escaping; no browser script hardcodes a page path (run in CI)
node --test "Scripts/log/tests/*.test.mjs"   # /log/ Tag Log viewer: decoder vectors, signature check, page rendering, the page files in every locale, the fragment never sent, /log/join/ reads only its length, AASA routes /log/ to Tools, built pages unlisted with no referrer (run after a build, in CI)
```

`i18n-check` is this repo's own gate (see `Sources/Site/I18n/`, configured by repo-root
`i18n.yaml`). It exits non-zero on any real gap: a missing locale file across ALL
localizable roots (Blog, Pages, Data/Features, Data/Pricing, Landing), a UI-string in
`Strings/Localizable.json` left untranslated for some locale, a leftover `⟦TODO⟧`
scaffold marker, an em/en dash in structured data, a store campaign id (`ct=` /
`utm_campaign`) that does not end in the file's own language (`-fr` in a `.fr.md`; a copied
`-en` counts the page's installs as English), or a straight ASCII `"` in the prose of
a locale that has its own quotation marks (`lint.quoteStyle` in `i18n.yaml`: `de` `„…“`,
`zh` `“…”`, `ja` `「…」`, `fr` `« … »`, `ar` `«…»`, `ru` `«…»`, `uk` `«…»`, `ko` `“…”`; `es`/`pt`/`id`/`it`/`tr` are
deliberately absent because ASCII quotes are idiomatic there). Frontmatter, code spans, `<script>`/`<style>`
blocks, HTML attributes and link targets are exempt from that rule. Structural drift (a
translation missing an optional section the default language has) and "looks untranslated"
content are advisory warnings. CI runs it before every build (`.github/workflows/deploy.yml`).

The gate cannot see links a browser script builds: they never pass through `LocalizedLinksProcessor`, so a script must
take a page's address from a localized link already on the page (or from `location.pathname`),
never write `/tools/...`; `Scripts/tools/tests/localized-links.test.mjs` enforces that in CI.

`Scripts/lint-italian.py` is a second, Italian-only prose gate. `it` was added without a
native reviewer in the loop, so the tells a native reader spots first are enforced
mechanically instead: English plurals on invariable loanwords (`i tags`, `le apps` - it is
`i tag`, `le app`), the `perché` / `qual è` / `po'` / `È` orthography traps, and em dashes.
It also emits advisory warnings on possessive density (`il tuo` repeated where Italian
would drop it) and `puoi` density - the two habits that make translated Italian read as
translated. Prose only: frontmatter, code spans, HTML tags and URLs are stripped first.
Run it on the whole locale, or pass specific files. The register the lint cannot check -
informal `tu`, Apple-Italy vocabulary, the fixed glossary, and the Italian calque traps -
is written down in `Scripts/italian-style-guide.md`; read it before editing any `.it` file.

`Scripts/lint-turkish.py` is the same idea for `tr`, added for the same reason (no native
reviewer). It enforces the tells a Turkish reader spots first: a missing apostrophe before a
suffix on a proper noun or initialism (`iPhone'un`, `Android'de`, `NFC'yi`, `App Store'dan`),
`tag` inflected without an apostrophe or with BACK vowel harmony (the loanword is read /teg/,
so `tag'e`/`tag'i`/`tag'ler`, never `taga`/`tagı`/`taglar`), English plurals on loanwords, the
fixed orthography traps (`herşey`, `hiç bir`, `bir çok`, `yada`, `herkez`, `farketmez`,
`şuan`, `-da ki`), ASCII-folded Turkish (`icin`, `degil`, `ozellik`), and em dashes. Prose
only. Run `--selftest` to check the RULES rather than the content: it pins 27 cases, because
Python's `re.I` folds dotless `ı` onto `i` and twice made a rule flag CORRECT Turkish. Do not
add `re.I` to a rule that distinguishes the two. `bir` density is deliberately NOT linted -
the script says why. The register the lint cannot check (informal `sen`, the fixed glossary,
the Turkish calque traps) is in `Scripts/turkish-style-guide.md`; read it before editing any
`.tr` file.

`Scripts/lint-russian.py` is the third of these, for `ru`, and it carries one rule the
other two do not need. Russian normally puts a dash between a subject and a predicate
noun (`NFC-метка — это чип`), but the house style bans the dash in every locale, so that
whole shape has to be restructured; `copula-eto` finds it. That rule is worth
understanding before editing any `.ru` file, because `это` is also a subject pronoun
(`Для NFC это значение записи NDEF`), an object (`Счётчик касаний это использует`) and a
determiner (`всё это`). It separates them with three signals: what opens the clause, what
sits immediately before `это`, and what follows it. The last two only ever suppress, so a
gap there costs a missed defect rather than a false alarm on correct prose. It found 63
real defects on its first run over the locale.

The rest of the lint covers the usual tells: `вы` register leaks (this locale is `ты`-only),
Latin homoglyphs inside a Cyrillic word (`с o e a p x` look identical and break search,
spellcheck and screen readers), dashes AND the ` - ` substitute, `-тся`/`-ться` after a
modal, a fixed `ё` list, glossary violations (`NFC-тег`, `бэкап`, `гайд`, `тапнуть`),
`является`, English curly quotes and English thousands separators. Prose only. Run
`--selftest` to check the RULES rather than the content: it pins 64 cases, and several of
them exist because a rule once flagged CORRECT Russian - `подключение` and `включена` are
spelled with `е` while only `включён`/`включённый` take `ё`, and the `ё` rule has to
distinguish them. The register the lint cannot check (informal `ты`, the fixed glossary,
the Russian calque traps and the dash-avoidance playbook) is in
`Scripts/russian-style-guide.md`; read it before editing any `.ru` file.

`Scripts/lint-ukrainian.py` is the fourth of these, for `uk`, and it exists for a sharper
reason than the others. Ukrainian's characteristic defect is not awkwardness, it is Russian
showing through in a form a spellchecker accepts, so most of the rules hunt exactly that: the
four letters that are not in the Ukrainian alphabet at all (`ы э ъ ё`), `-тся` where Ukrainian
always writes `-ться`, a word-initial `и`, a curated list of Russian function words spelled
with Ukrainian-legal letters (`если`, `сейчас`, `можно`), surzhyk (`являється`, `включити` for
turn-on, `на протязі`, `в залежності від`, `по` + dative plural, `скачати`), and the active
present participles Russian forms and Ukrainian does not (`існуючий`, `працюючий`, `скануючий`).
It carries the `ru` copula rule too, as `copula-tse`, because Ukrainian puts the same dash
before `це` that Russian puts before `это` and the house style bans it. Two rules are
Ukrainian-only: a missing apostrophe in the fixed list of words that need one (`комп'ютер`,
`об'єкт`, `пам'ять`, `з'єднання`), and the homoglyph check, which matters more here than
anywhere else because Latin `i` and Cyrillic `і` are the same glyph.

Run `--selftest` to check the RULES rather than the content: it pins 95 cases, and three of
them exist because a rule flagged CORRECT Ukrainian on the first pass over the locale. The
apostrophe is not a word character, so `\bявля…` also matched inside `з'являється`; the verbal
noun `включення` ("inclusion") is ordinary Ukrainian and only the device sense of `включити` is
wrong; and the copula's clause boundary used to swallow a blank line, so a colon ending a
`### Heading:` reached into the next paragraph. A fourth case runs the other way: the URL
stripper was blanking the bare brand `NFC.cool`, which hid every `NFC.cool це …` from the
copula rule, on the one subject the site names most, so a schemeless domain is now stripped
only when it carries a path. The register the lint cannot check (informal `ти`, the fixed
glossary, the Ukrainian calque traps, the dash-avoidance playbook, and euphony - `у`/`в` and
`і`/`й`, which need a phonetic model) is in `Scripts/ukrainian-style-guide.md`; read it before
editing any `.uk` file.

`Scripts/lint-korean.py` is the fifth, for `ko`. Its centrepiece is the one defect a Korean
reader spots before any other in tech copy: the wrong particle after a Latin word. The
particle follows how the word is SAID, so `iPhone` (아이폰, consonant) takes `을/이/은/과/으로`,
`NFC` (엔에프씨, vowel) takes `를/가/는/와/로`, and `URL`, `Apple`, `NFC.cool` (ending in ㄹ) take
`을/이/은/과` but `로`; `LATIN_SOUND` is the table for the brand and tech words the site uses.
Next come spacing (`할수 있어요`, `하는것`, `읽을때`, `안되요`, a spaced `3 개`, a hyphenated
`NFC-태그`), detected from the syllable's final consonant by Hangul arithmetic rather than a
word list; the orthography traps (`되요`, `할께요`, `몇일`, `금새`, `앱예요`); loanword spelling
(`컨텐츠`, `메세지`, `비지니스`, `어플`); `당신` and the formal `-습니까`/`-십시오` (this locale is
해요체 with the pronoun dropped); the double passive; full-width `，。！？`; and three
mistranslations in the apps' own Korean that must not leak into prose (`쓰기 NFC`, `잠금 태그`,
`3D 개체`). Warnings, per hit with a line number: a `-습니다` ending (fine inside a quoted
review, so not an error), a plain-style `-다.`, the calques `에 의해` / `을 가지고 있` /
`것이 가능`, and plural `-들` (`태그들`). Run `--selftest` to check the RULES: it pins 77 cases,
including `갈수록`, `수없이`, `별것` and `함께요`, which are correct Korean that a naive spacing
rule flags. `--app-glossary` prints every English/Korean pair from the two apps' string
catalogs, for naming a screen the way the app does. Korea also needed CSS the other
locales did not: `html[lang^="ko"]` in `theme.css` sets `word-break: keep-all` (without it a
browser breaks lines inside a word) and a Hangul font stack behind Titillium Web, and the trust
line glues the count to its counter (`70,660개 평가`, and `70,660件の評価` for `ja` too) via `TrustLine.countSeparator`. The
register, glossary, particle table and calque traps are in `Scripts/korean-style-guide.md`;
read it before editing any `.ko` file.

Requires Swift 6.2+ and macOS 26 locally. CI uses `swift-actions/setup-swift@v2` on Ubuntu.

## Deploy

The site deploys to **GitHub Pages** via `.github/workflows/deploy.yml` (Swift 6.2 on Ubuntu, `swift run Site build`, `actions/upload-pages-artifact` + `actions/deploy-pages`). The repo-root `CNAME` binds it to `nfc.cool`.

Each deploy announces the pages it changed to IndexNow. `Scripts/indexnow.py` compares page fingerprints with `/indexnow-pages.json` on the live site and publishes the new ones; the last step of the deploy job posts the changed URLs. The key file is `Content/StaticFiles/b40aa0ef7a78cd928861721cc3881a9c.txt`, public by design, and must stay at the site root.

GH Pages is a pure static host, which has two known consequences:

- **Newsletter form** posts directly to a shared Cloudflare Worker at `https://mailjet.02mining-hollers.workers.dev/` (the same Worker the iOS apps use - its source lives in the `nfcreader` Swift project's `EmailService` module). The Worker has Mailjet credentials + list ID baked in; the website's form just sends `{ email }` and CORS is wide-open. There is no Pages Function in this repo.
- **Webflow → new-URL redirects** in `redirects.yaml` (70 entries) are emitted to `_Site/_redirects` for hosts that honour it, but GH Pages does not - visitors land on HTML meta-refresh fallback pages emitted by SiteKit's `HTMLRedirectPageRenderer` instead. Slightly slower than a real 301, slightly worse for SEO, but functional.

If we ever move to Cloudflare Pages, the form already works as-is (Worker is host-agnostic) and `_redirects` / `_headers` will start being honoured for free.

## Sitemap (what visitors get)

Every localized page lives under `/<lang>/…` for each locale in `localization.languages` (`/de/`, `/ja/`, `/pt/`, `/zh/`, `/id/`, `/es/`, `/fr/`, `/ar/`, `/it/`, `/tr/`, `/ru/`, `/uk/`, `/ko/`); the table shows the EN path and its source.

| EN path | Source |
| --- | --- |
| `/` | `Content/Data/Landing{.<lang>}.yaml` via `LandingPageRenderer`; the hero (`heroScene: nfctags`) and the Business Card banner (`featureBanner.scene: bizcardroom`) are live 3D scenes (see `/scenes/`) |
| `/features/` | `FeaturesIndexRenderer` (lists all features for the locale); each feature card (here and on the home page) is a live 3D scene in hover mode, see `/scenes/` |
| `/features/{slug}/` | `Content/Data/Features/{slug}{.<lang>}.yaml` via `FeaturePageRenderer` |
| `/business-card/` | `Content/Pages/business-card{.<lang>}.md` via `MarketingPageRenderer`; pricing table from `Content/Data/Pricing/business-card{.<lang>}.yaml` via `PricingTableRenderer`; the hero is a live 3D scene (see `/scenes/`) |
| `/business-card/partners/` | `Content/Pages/business-card-partners{.<lang>}.md` (all 13 locales; linked from every footer and every locale's Teams page). The partner programme page: hero with a **live founding count** (`partners/partners.mjs` fetches `https://business.nfc.cool/partners/founding.json` `{left,total,rate,founding_rate}` and swaps the static sentence for the page's `data-line`, e.g. `<left> of <total> founding deals left: 40% for as long as the team pays`; at `left` 0 or on any fetch error the static sentence stays, and it never names the total, which Nico can raise), an **earnings calculator** (a country of sale picked from a dropdown, the United States at 0% tax to start and never guessed from the browser; teams 1-50 starting at 20, people 2-100 starting at 25, monthly/yearly; the seat price is that country's from `prices.json`; team prices are without VAT since 2026-11-27 (the buyer pays the country's VAT or sales tax on top, so `TAX`, a copy of the service's `web/partners/vat.py`, now only supplies the countries the dropdown offers), Creem takes its 2% partner fee from the price, and the share is taken from what is left, shown per person in the `data-breakdown` sentence; 20% standard and 40% founding, the founding column capped at the places left; the words around the price come from the calculator's `data-per-month`/`data-per-year`, and every figure is written the way the page's `<html lang>` writes numbers, grouping included, mirroring `LocaleNumber.swift`), how it works, eight partner kinds, the kit, questions. Tests: `node --test "Scripts/partners/tests/*.test.mjs"`. Join and demo links point at business.nfc.cool (the demo badge at the guided tour, `/demo/tour/`) |
| `/business-card/pages/` | `Content/Pages/business-card-pages.md` (EN only, `enOnly` in `i18n.yaml`), pricing from `Content/Data/Pricing/business-card-pages.yaml`. **Unlisted until Pages launches:** `noindex, follow`, out of the sitemap and `llms.txt`, linked from nowhere; to launch, drop the unlisting in `MarketingPageRenderer` / `LlmsTxtFeaturesProcessor` and add a nav link. Five live scenes in `Content/StaticFiles/scenes/bc/bc-scenes.mjs` (`PAGES`), props in `scenes/bc/props/` (Poly Haven CC0; `restaurant_table` is Sketchfab CC BY 4.0, credited at the page's foot: keep the credit while the model is used), phone screens in `scenes/bc/s/page-*.webp` captured from the service (the café ones from the demo page on demo@nfc.cool), stills in `scenes/bc/p/` from `render-poster.mjs <url> <out> 1000x800 <view>`. `?make=page` forwards to the Business Card app's store page (`/pages/make-page.mjs`) |
| `/apps/` | `Content/Pages/Apps{.<lang>}.md` via `MarketingPageRenderer` - index of the "other apps" lineup (fully localized), linked from the footer only |
| `/apps/{slug}/` | `Content/Pages/Apps*.md` per-app promo subpages (slugs `moments`, `qr-code-scanner`, `3d-scanner`, `flight-tracker`, `pokemon-quiz`, `ebike-monitor`, `mondego-move`) - EN-only via `enOnly` in `i18n.yaml`, localized URLs get fallback redirects; exception: `moments` (`AppsMoments{.<lang>}.md`) is fully localized; store URLs + JSON-LD ratings live in `Sources/Site/Helpers/AppCatalog.swift` |
| `/tools/`, `/tools/{slug}/` | Free browser tools in every locale: `Content/Pages/Tools{.<lang>}.md` (the hub, linked from every footer as "Free Tools" and from every online reader page) and `Tools*{.<lang>}.md` for `nfc-tag-size-calculator`, `does-my-phone-have-nfc`, `ndef-decoder`, `business-card-qr-code-generator`, `wifi-qr-code-generator`, `business-card-cost-calculator`, `email-signature-generator`, `nfc-gift-maker`. One module, `Content/StaticFiles/tools/tools.mjs`, wires whichever tool is on the page; the logic is pure and tested: `ndef.mjs` (NDEF encoding, chip capacities, the decoder) and `bizcard.mjs` (vCard, QR SVG, signature HTML), `wifi.mjs` (the `WIFI:` QR text) and `costs.mjs` (paper vs digital per year; the seat price comes from `/prices/prices.json` via `prices.mjs`, so it is the visitor's own and before VAT, and the calculator says so when paper comes out cheaper), plus `qrcode.mjs` (qrcode-generator 1.4.4, MIT, vendored and minified with its notice). The chip figures in `ndef.mjs` are the "What fits where" table of the Ultimate NFC Tag Guide, and `Scripts/tools/tests` pins that table row by row: change the two together. The calculator recommends the smallest of the common NTAG213/215/216 first (never a 424 DNA for a vCard). Strings are English defaults in `tools.mjs`; every translated tool page overrides the keys it uses with `<script type="application/json" id="tool-i18n">` right before its module script, so a new string in `DEFAULTS` needs a translation in each locale's page. The phone check's QR code is per locale (`nfc-check-qr-<lang>.svg`, made with segno), because it opens that locale's page. Styles: `Theme/css/tools.css` on top of `nfc-reader.css` (both render-blocking under `/tools/`, see `CSSAsyncLoadProcessor`). JSON-LD: breadcrumb plus the page's own FAQ (`MarketingPageRenderer`). The gift maker (`gift.mjs`, page `ToolsGiftMaker`) writes the `/gift/` link with that page's own `codec.mjs`, has the iOS app's rules (sizes, links, order of the festivities) and hands a gift from a computer to a phone in a QR code of its own address (`#<gift>`), which is why the AASA file keeps it out of the app; that QR code is commented out in the pages until the released apps leave the page to the browser. Its pictures, `Content/Assets/images/Tools/Gift/<theme code>-v1.webp`, are `Scripts/gift/stills.sh` renders (`theme=<code>&to=&zoom=1.22`, 640 px); `og-gift-v1.jpg` and `og-maker-v1.jpg` there are the sharing pictures of the gift page and the maker (1200x630, JPEG so every messenger shows them). Store links carry `ct=web-tool-<tool>-<lang>` |
| `/online-nfc-reader/` | `Content/Pages/NfcReader{.<lang>}.md` (Web NFC widget in `Theme/js/nfc-reader.js`); the old `/nfc-reader/` path redirects here |
| `/about/`, `/developers/`, `/affiliate-links/`, `/reviews/`, `/tap-counter/`, `/contact/`, `/press/` | `Content/Pages/*.md` + `*.<lang>.md` via `MarketingPageRenderer`; the old `/integrations/` path redirects to `/developers/`; the `/affiliate-links/` hero is a live 3D scene (see `/scenes/`) |
| `/alternatives/nfc-tools/`, `/business-card/alternatives/{slug}/` | "Best <X> Alternatives" roundups: `Content/Pages/alternatives-nfc-tools{.<lang>}.md` in every locale (with `/vs/nfc-tools/`, also translated), and `business-card-alternatives-<slug>.md` English-only (`enOnly`) (`blinq`, `hihello`, `popl`, `wave`, `mobilo`, `v1ce`), the Short Version table from `Content/Data/Pricing/<same name>.yaml`. Each alternative is an `<article class="page-card nfc-feature-card alt-app" data-alt-name data-alt-url>` in a `.page-cards-grid`, NFC.cool first; `MarketingPageRenderer` reads those cards and the FAQ into `ItemList` + `FAQPage` JSON-LD (`StructuredData.alternativesPageGraph`), with no ratings of other companies' apps. Facts come from `docs/marketing/alternatives-research.md` and every page says "Checked on <date>"; each roundup links its `/vs/` page where one exists, and back. Store links carry `ct=web-alt-<slug>-en`. Spec: `docs/superpowers/specs/2026-12-13-competitor-alternatives-design.md` |
| `/log/`, `/log/join/` | The Tag Log viewer, a site page in every locale like the free tools: `Content/Pages/Log{.<lang>}.md` and `LogJoin{.<lang>}.md` (generated from the viewer's own strings: the title, the hero lead, the CTA heading), styled by `Theme/css/log.css` on top of `tools.css` and `nfc-reader.css` (all three render-blocking under `/log/`, see `CSSAsyncLoadProcessor`). Unlisted (`MarketingPageRenderer.unlistedSlugs`: `noindex, follow`, out of the sitemap, `llms.txt` and IndexNow), `no-referrer` (`privateAddressSlugs`, a 424 link carries its SUN in the query), no newsletter and no promo pill (`PromoPillProcessor` skips `/log/`). The page ships the hero and an empty `#log` tool card; `Content/StaticFiles/log/log.mjs` puts the item's name and type into the hero and draws the record into the card in the page's language (`<html lang>`; words in `strings.mjs`, draft copy pending review). It decodes `/log/#<record>`, written to an NFC tag by NFC.cool Tools (`record.mjs`, CBOR in `cbor.mjs`, wire format and vectors in `Scripts/log/tests/vectors.json`), checks its ECDSA signature with WebCrypto (`verify.mjs`, loaded lazily so a browser without BigInt still shows the record), and Save as PDF prints the card alone in the app's passport style (the light theme for paper, the logo and the watermark tiled behind). The record lives in the fragment and never reaches a server: the viewer fetches, stores and sends nothing (the site's own scripts keep their theme and language choice). SiteKit's language redirect keeps the query and hash, so `nfc.cool/log/#…` opens in the visitor's language. `/log/join/#<key>` is the access link meant for the iOS app: `join/join.mjs` reads only whether the fragment is empty and then says the link is incomplete; the page offers the App Store only. The Tools app opens both through the AASA's `/*`. Store links carry `ct=web-log-<lang>`. Tests: `node --test "Scripts/log/tests/*.test.mjs"` |
| `/wifi/` | The page a Wi-Fi tag opens on phones without the iOS App Clip, in every locale: `Content/Pages/Wifi{.<lang>}.md`, all of its words included. `Content/StaticFiles/wifi/wifi.mjs` reads the network from the query (`link.mjs`; the App Clip needs it there, so GitHub Pages receives the password with the request and the page must not claim otherwise; its `p` is the password, not a partner code, so `PartnerVisitScriptProcessor` leaves the page out), shows the name and password to copy, and draws a QR code to join with the free tools' `wifi.mjs`, `bizcard.mjs` and `qrcode.mjs`. The iOS app writes the links in `WifiLink.swift`; both sides are tested against `Scripts/wifi/fixtures/wifi-links.json`, so change them together and never change what a field means: written tags keep it. Unlisted, no referrer, no newsletter, no promotion (`MarketingPageRenderer.privateAddressSlugs`, `PromoPillProcessor`), styled by `tools.css` and `nfc-reader.css` (both render-blocking under `/wifi/`). `SmartAppBannerProcessor` names the App Clip `de.nicolo-stanciu.nfcing.Clip` there, and the AASA file lists it under `appclips`. Store links carry `ct=web-wifi-<lang>` |
| `/privacy/`, `/terms/` | `Content/Pages/Privacy.md`, `Terms.md` - English-only (listed under `enOnly` in `i18n.yaml`); localized URLs get a fallback redirect page |
| `/blog/`, `/blog/{slug}/` | `Content/Blog/YYYY-MM-DD-{slug}{.<lang>}.md` via `BlogIndexRenderer` / `BlogPostRenderer` |
| `/tags/`, `/tags/{tag}/` | `TagListingRenderer` over the 11-tag vocabulary (`tagName_*` keys in `Strings/Localizable.json`) |
| `/changelog/`, `/changelog/{slug}/` | `Content/Changelog/*.md` - intentionally EN-only; localized post URLs are not rendered and are kept out of sitemap/feeds by `LocalizedContent.isEmitted` |
| `/feed.xml`, `/<lang>/feed.xml` | SiteKit `RSSFeedRenderer` with `FilteredFeedDataAdapter` |
| `/sitemap.xml`, `/sitemap_index.xml`, `/llms.txt`, `/robots.txt`, `/404.html` | SiteKit (sitemap uses `FeatureSitemapDataAdapter`), `RobotsTxtRenderer`, `CustomErrorPageRenderer` |
| `/app-ads.txt`, `/.well-known/apple-app-site-association` | `Content/StaticFiles/` copied verbatim by `StaticRootFilesRenderer` |
| `/fidget/` | `Content/StaticFiles/fidget/` - a standalone, unlinked, `noindex` 3D toy page (three.js r186 from one vendored bundle + `figure.glb`), copied verbatim. Its `<head data-standalone>` keeps every head-injecting processor out (no Smart App Banner, font preloads or robots meta); runtime files are `.mjs` so `AssetMinifier` leaves them alone. The figure is built by `Scripts/fidget/blender/build_figure.py` (Blender 5.2, headless), the bundle by `Scripts/fidget/vendor-three.sh`; spec in `docs/superpowers/specs/2026-09-26-fidget-figure-design.md` |
| `/gift/` | `Content/StaticFiles/gift/` - the page an NFC gift tag opens: a 3D present with a bow to pull, standalone like `/fidget/` (`<head data-standalone>`, `noindex`, no analytics). The gift sits after the `#` (`codec.mjs`; the iOS app writes the same format in `GiftLink.swift`, both tested against `Scripts/gift/fixtures/gifts.json`, so change them together and never reuse a theme code: written tags keep it). `themes.mjs` holds the 18 looks, `strings.mjs` the page's words in every site language (a new locale goes there too), `fonts/` a full Caveat in two files (the site's own only has ASCII), `present.mjs` and `ribbon.mjs` the scene, all geometry in code. `Scripts/gift/build.sh` rebuilds its three.js bundle; `Scripts/gift/stills.sh` renders fixed positions to look at. The AASA file keeps `/gift/` out of the app. A post shows one as a demo with `<figure class="gift-demo">` and an iframe on `/gift/?lang=<lang>#<gift>` (see the nfc-gift post) |
| `/scenes/` | `Content/StaticFiles/scenes/` - the live 3D scene player (`live-scenes.mjs` on the page and `scene-worker.mjs` in a Web Worker, three.js r186 from its own vendored bundle) and its scene packages (NFCcoolScenes' `bizcardroom`: GLB + manifest + H.264 screen video, plus the shared phone GLB; `cardfan`: GLB + manifest, built by `Scripts/scenes/cardfan.py` from the cards of NFCcoolScenes' batch scene; `nfctags`, the home hero: GLB + manifest + screen video, built by `Scripts/scenes/nfctags.py` with its clock in `nfctags_timeline.py`, its screen frames from `nfctags_screen.py` and its tag textures from `nfctags_textures.py`), copied verbatim. A manifest can name meshes that throw and take no shadow (`shadowless`) and give meshes a colour per site theme (`themeColors`, which follows `data-theme`: nfctags' waves are brand blue in light mode and brand yellow in dark). The seven feature cards use NFCcoolScenes' app scenes (`nfc`, `qrstudio`, `barcode`, `document`, `object3d`, `room`, `webhook`, exported like `bizcardroom`; slug to scene and frame in `featureCardScenes` in `Sources/Site/Helpers/FeatureCards.swift`) with `data-scene-play="hover"`: such a scene rests on its still's frame, plays its whole animation (looping) while the card is hovered, and once the pointer leaves plays on to the still's frame and stops there, screen video included, so it never rests on an empty or half-moved frame (the app's scenes start and end empty); it loads on the first hover (on phones it plays one loop as it scrolls into view), so a grid of them costs nothing until wanted. Their stills are `Content/Assets/images/Features/Scenes/<scene>-v1.webp`, 1120 px, from `render-poster.mjs` (which arms a hover scene via `liveScenes.arm`). Any `<img data-scene=… data-poster-frame=…>` is a still of that scene frame; once the page is idle the still fades out and the scene fades in and plays on from that frame (reduced motion, Save-Data, no WebGL2 in a worker or any failure: the still stays). Everything heavy (three.js, the GLBs, shaders, textures, rendering, `bc/bc-scenes.mjs`) runs in the worker, so a scene can never block a tap; keep it that way: the page's half owns only what a worker cannot reach (the elements, the observers, the theme, the `<video>` whose frames it sends over). `bc/bc-scenes.mjs` therefore has no `document`: OffscreenCanvas for canvases, ImageBitmap for images, and fonts are loaded in the worker, because it does not see the page's CSS fonts. `LiveSceneScriptProcessor` loads the module only on pages with a scene - today the home, Business Card and Affiliate Links heroes and the home page's Business Card banner, in every locale. Those boxes are styled by `.page-hero-visual.is-scene.is-boxed` and `.landing-feature-banner-scene` in `Theme/css/marketing.css`: a small paper stage with a floor shadow, charcoal in dark mode. The player's source is `Scripts/scenes/live-scenes.mjs` and `Scripts/scenes/scene-worker.mjs`: edit them there and run `Scripts/scenes/build.sh --js`, which writes the minified copies (plus source maps for them and the three bundle) into `Content/StaticFiles/scenes/`. The scene assets are rebuilt by `Scripts/scenes/build.sh` (both GLB exporters raise Blender's meshopt precision to 16 bits, 24 for key times: its built-in 8-bit rotations make the cards and the phone tremble); the stills (`Content/Assets/images/BusinessCard/LanyardScene-v2.webp`, `Content/Assets/images/Affiliate/CardFan-v2.webp`, `Content/Assets/images/Landing/NFCTags-v14.webp`) by `Scripts/scenes/render-poster.mjs` against the built page (always in light mode), so it matches the scene's first frame exactly. Give a re-rendered still a new filename: ImageResizer caches its 1x variant by path |
| `/prices/` | `Content/StaticFiles/prices/` - `prices.json` (the web prices of page plans and team seats per tier, the countries in each tier and currency, and how each site language writes a price) and `prices.mjs`, copied verbatim. The JSON mirrors the service's `web/page_plan/tiers.py`; `Scripts/prices/tests` pins its rules, so change the two together. The build writes every `{{PRICE:<product>:<interval>[:<quantity>]}}` as a span with the price a visitor of unknown country sees (tier A, the product's base currency); `prices.mjs` swaps in the visitor's own: the country `https://business.nfc.cool/prices/country/` reads from the IP (DB-IP Lite, CC BY 4.0, credited in `Privacy.md`'s The website; 1500 ms, no cookies), else the browser's language region. A partner's visitor (a valid `?p` in the address, `partners/partner-visit.mjs`) sees Creem's currency on team prices (USD where Stripe charges dollars, else EUR); Page plans stay in Stripe's. `LanguageRedirectQueryProcessor` keeps the query and hash through SiteKit's language redirect, so `?p` survives it. A partner's share link, `/business-card/teams/?p=<code>` (the service's `partners.link.share_url_for`), keeps its code only in the address: the browser stores nothing. `partners/partner-visit.mjs` (loaded by `PartnerVisitScriptProcessor` on every page but `<head data-standalone>` ones) adds that `p` to every link to another nfc.cool page (files and other sites excluded; links drawn later, like the language menu, too) and to `business.nfc.cool/org/start/`, `/org/login/` and the demo (`/demo/...`, which carries it onward), so "Start a team" (`data-team-start`, see `TeamButton.swift`) opens `/org/start/?p=<code>`; the server keeps the code with the account from the sign-up or sign-in on. Tests in `Scripts/partners/tests/partner-visit.test.mjs`. No tracking |
| `/taggy/` | `Content/StaticFiles/taggy/` - Taggy, the floating card in the corner of every page that shows NFC.cool's social media accounts in a circle around him, copied verbatim. `TaggyProcessor` puts a hidden `<div id="taggy">` with his lines (`taggyLabel`, `taggyLine`, `taggyPick` in `Strings/Localizable.json`) and the module on every page with the site footer (not on `<head data-standalone>` or redirect pages); `taggy.mjs` builds him once the page is idle. The accounts are read from the page's own footer (`footer.social` in `SiteConfig.yaml`), so a new account needs its icon in `social.css` and nothing here (`handleOf` in `place.mjs` if its address doesn't end in the handle). He opens on hover, tap or Enter, can be thrown into any corner (`localStorage.taggyCorner`), hides behind the edge while the page scrolls, comes back 3 s later and says his line once per visit (`sessionStorage.taggySpoke`); both are named in `Privacy.md`. `mouth.mjs` (mouth shapes and letters to mouth, for every script the site uses), `place.mjs` (where he stands) are pure: `node --test "Scripts/taggy/tests/*.test.mjs"`, run in CI. Spec: `docs/superpowers/specs/2026-12-30-floating-taggy-design.md` |
| `/video/` | `Content/StaticFiles/video/` - looping illustration videos that follow the site theme, copied verbatim. Today one: the lead pipeline on `/business-card/teams/` (all locales), from NFCcoolScenes' `bcpipeline` scene (landscape render). Markup: a `<figure class="theme-video">` inside the site's feature card (`.feature-subsection--text-only`) with two stills (`img.is-light`, `img.is-dark`, CSS shows the current theme's) and a `<video data-light data-dark>` with no `src`; `theme-video.mjs` loads it near the viewport, plays it while visible, swaps files on a theme switch at the same moment of the loop, and never loads with reduced motion or Save-Data. Each file is the scene's transparent render composited onto the card colour IN RGB (`[0]format=rgba[fg];[1]format=rgb24[bg];[bg][fg]overlay=format=rgb`, then `scale=out_color_matrix=bt709`, tagged BT.709): compositing in YUV shifts the background. Light is `#FFFFFF`; dark is encoded on `#1A1E24`, which Chrome's full-size decoder draws as the card's `#1C2128` (calibrated by screenshot). The dark still is composited on `#1C2128` itself. Clicking the card zooms the video (still playing) with the site's scene zoom (`sceneZoom` in `Theme/js/theme.js`, which treats `.theme-video` as zoomable media and gives it a 16:9 `.scene-zoom.is-wide` panel). Styles: `.theme-video` in `Theme/css/marketing.css`. Give a re-rendered video a new version suffix (`-v3`) |
| `/_redirects` + HTML bridge pages | `redirects.yaml` via SiteKit `RedirectRenderer` (`_redirects` is unused on GH Pages; the HTML fallbacks do the work) |

Feature slugs: `nfc-reader-writer`, `qr-scanner`, `barcode-scanner`, `document-scanner`, `3d-object-scanner`, `room-scanner`, `webhooks`. To add a new feature: append a slug to `FeaturePageRenderer.slugs` in `Sources/Site/Renderers/FeaturePageRenderer.swift` and drop `{slug}.yaml` plus a `{slug}.<lang>.yaml` for every configured locale into `Content/Data/Features/` (`i18n-check` fails on a missing sibling).

## Brand structure (the part visitors care about)

NFC.cool is two products with different platform reach:

- **NFC.cool Tools (iOS)** - full toolkit: NFC, QR, barcode, document, 3D, room scanning. Bundle id `de.nicolo-stanciu.nfcing`, App Store id `1249686798`, short URL `https://ios.nfc.cool`.
- **NFC.cool Tools (Android)** - NFC read/write with the same feature depth as iOS (including Amiibo backup and restore) and webhooks, plus the QR and barcode scanner and QR Code Studio. The Android scanner reads 13 formats (iOS: 19 - no Micro QR, Micro PDF417 or GS1 DataBar), cannot decode codes from photos, and fires no webhooks or speech on code scans; there is no sync. The document, 3D and room scanners are iOS-only. Package `cool.nfc`, short URL `https://android.nfc.cool`. It still carries the legacy bundled Business Card for existing users, but the site never advertises that - every Business Card CTA points at the dedicated app.
- **NFC.cool Business Card** - dedicated standalone app on both platforms. iOS bundle id `io.stanc.DigitalBusinessCardApp`, App Store id `6502926572`, short URL `https://business-card.nfc.cool`; Android package `cool.nfc.businesscard`. The AppClip is iPhone-only; the Wallet pass is Apple Wallet on iPhone and Google Wallet on Android; everything else (lead capture, analytics, Conference Mode, custom colors) ships on both.

The site presents NFC.cool as one brand. The hero + main feature grid focuses on Tools (cross-platform). The `featureBanner` section calls out the standalone Business Card app with dual store badges.

## Source layout

```
SiteConfig.yaml                  ← Site-wide: name, baseURL, nav, footer, social, sections, localization (+ per-locale nav/footer overrides), redirectsFile
redirects.yaml                   ← Webflow / legacy → new URL map (consumed by SiteKit RedirectRenderer)
i18n.yaml                        ← i18n-check config: localizable roots, enOnly, identical-value allowlist, quote styles
Strings/Localizable.json         ← UI chrome strings (nav, tag names, headings, aria-labels) for every locale
Scripts/
├── scaffold-locale.py           ← step 1 of "add a language" (see Customization tips)
├── scenes/                      ← live-scenes.mjs + scene-worker.mjs (the scene player's source: the page's half and the worker's), build.sh (minified player, three bundle, scene assets), cardfan.py + cardfan_faces.py (the cardfan scene), nfctags*.py (the home hero scene), render-poster.mjs (a scene's still)
└── migrate-blog-links.py        ← one-off link rewriter from the Webflow migration
Content/
├── ImageManifest.yaml           ← CSS display widths per image role → ImageResizer srcset/sizes
├── Data/
│   ├── Landing.yaml             + Landing.<lang>.yaml
│   ├── Pricing/business-card.yaml   + .<lang>.yaml   ← pricing table (mirrors nfcreader's PaywallFeatures.swift)
│   └── Features/{slug}.yaml     + {slug}.<lang>.yaml  (7 slugs, see Sitemap)
├── Pages/                       ← About, AffiliateLinks, business-card, Contact, Developers, NfcReader, Press, Reviews, TapCounter (+ .<lang>.md each); Privacy, Terms (EN-only)
├── Blog/YYYY-MM-DD-{slug}.md    + .<lang>.md for every locale (i18n-check enforces the full set)
├── Changelog/YYYY-MM-DD-{slug}.md   ← EN-only by design
├── StaticFiles/                 ← copied verbatim to the site root (app-ads.txt, .well-known/apple-app-site-association, fidget/, scenes/)
└── Assets/
    ├── images/Tools-iOS/, Tools-Android/, BusinessCard/   ← app icons + screenshots
    ├── images/Blog/, Features/, About/, Reviews/, Affiliate/, Webflow/   ← page + post art
    └── Favicons/                ← Pre-generated favicons (32, 180, 192, 512)
Sources/Site/
├── Main.swift                   ← @main: SiteBuilder.blog + every .replacing()/.renderer()/.processor() below
├── Models/                      ← LandingData, FeatureData, PricingTable
├── Renderers/                   ← LandingPage, FeaturePage, FeaturesIndex, BlogIndex, BlogPost, MarketingPage, TagListing, PricingTable, CustomErrorPage, RobotsTxt, StaticRootFiles, NewsletterForm, PlatformBadge (+ a few processors that live here: LocaleRegion, CSSAsyncLoad, FontPreload, RedirectNoindex)
├── Processors/                  ← BrandWordmark, EmailObfuscation, GoogleSiteVerification, LangPickerData, LiveSceneScript, LlmsTxtFeatures, OGImageDimensions, RatingsCount, RobotsIndexable, SmartAppBanner, ThemeColor, TwitterSite
├── Adapters/                    ← FeatureSitemapDataAdapter, FilteredFeedDataAdapter
├── Helpers/                     ← SiteStrings (typed SiteStringKey contract), LocalizedContent, FeatureCards, FinalCTA, PageHero, StoreLink, AppCatalog (the /apps/ lineup: store URLs + ratings for JSON-LD)
├── I18n/                        ← the i18n-check command (I18nChecker, I18nCheckConfig, YAMLParity)
└── StructuredData.swift         ← JSON-LD builders
Theme/
├── theme.yaml                   ← preset, colorScheme, fontPairing, css/js refs, tokens
├── css/                         ← theme.css (tokens, base), landing.css, features.css, blog.css, marketing.css, faq.css, newsletter.css, social.css, nfc-reader.css, rtl.css (scoped to [dir=rtl])
├── js/theme.js                  ← dark-mode toggle + nav toggle + newsletter form
├── js/nfc-reader.js             ← Web NFC widget on /online-nfc-reader/
└── images/                      ← favicon.svg, logos, store badges
```

The newsletter form posts cross-origin to a shared Cloudflare Worker; this repo contains no Pages Functions.

## Customization tips

- **Add or reorder a feature card on the landing page:** edit `features:` in `Content/Data/Landing.yaml` AND every `Landing.<lang>.yaml` sibling. The `platforms` field is free-form text rendered as a chip (use `iOS · Android` or `iOS only` for visual consistency; DE uses `Nur iOS`).
- **Add a new feature subpage:** drop a slug into `FeaturePageRenderer.slugs` in Swift code, then create `Content/Data/Features/<slug>.yaml` + a `<slug>.<lang>.yaml` for every locale. The renderer auto-picks them up; `i18n-check` blocks a partial set.
- **Edit the newsletter copy:** `newsletter:` block in `Landing.yaml` and each `Landing.<lang>.yaml`. The form is rendered site-wide (blog/changelog posts + indexes, feature pages + index, and static marketing pages - everything except the legal pages and 404) via `NewsletterForm.section(for:)`, so the one `newsletter:` block drives every page. The form posts directly to the shared Mailjet Worker (`https://mailjet.02mining-hollers.workers.dev/`). To override per-form, set `data-endpoint` on the form via the renderer.
- **Add a blog post:** create `Content/Blog/YYYY-MM-DD-<slug>.md` with frontmatter (`id`, `title`, `date`, `tags`, `summary`, `image`, `imageAlt`, `author`, optional `metaTitle`/`metaDescription`/`ogTitle`/`ogDescription`) plus a `.<lang>.md` sibling for every locale (same `id`/`date`/`image`/`tags`; `ct=`/`utm_campaign` switches to the sibling's language). Posts render in `/blog/` automatically and appear in `/feed.xml`. The closing store block and the iOS Smart App Banner follow the tags: a post tagged `business-cards` points at the Business Card app ("Make your free digital business card", its badges and "Start a team"), every other post at Tools; frontmatter `ctaApps: "tools, businessCard"` (in every locale sibling) overrides that, and two apps give one labelled badge row each, the first app setting the title and the banner. Tags must come from the 11-tag vocabulary (`tagName_*` keys in `Strings/Localizable.json`). Prose conventions: first-person developer voice, no em/en dashes, no decorative emojis, exactly one `---` before every `## H2` and nowhere else, native quotation marks per locale (enforced by `i18n-check`).
- **Show the app in a blog post (phone figure):** a live 3D iPhone showing the app's screens, step by step. Write a `<figure class="phone-figure" data-layout="stage|float">` block in the post (raw HTML, no blank lines inside: an optional `<figcaption>`, then an `<ol>` with one `<li><img src=… alt=…><p><strong>Lead.</strong> Caption.</p></li>` per screen) and copy it into every locale with the captions and alt texts translated. A `stage` is a wide box beside a list of steps, for a procedure; a `float` is a small phone the text wraps around, for one to three screens (`data-side="start"` flips either). A click or tap on the device enlarges it (`sceneZoom` in `Theme/js/theme.js`); swipes, steps and dots change the screen. `data-device="einkcase"` shows the phone in the orange NFC e-ink case from the back instead, with the shots (the case's looks, 480 px wide inked PNG-to-WebP, `image-rendering: pixelated`) on its e-ink panel; that model is `blog_einkcase.glb`, exported by `Scripts/scenes/blog-einkcase.py` from NFCcoolScenes' E-ink Case scene and slimmed by the same `blog-phone.mjs`. `data-device="ipad"` and `"mac"` show an iPad (13-inch, 3:4 display, for the app's 2064 x 2752 iPad captures) or a MacBook (16:10 display, notch) with the external USB NFC reader plugged in: `blog_ipad.glb` and `blog_mac.glb`, from `Scripts/scenes/blog-ipad.py` (the External Reader scene's own builders) and `blog-mac.py` (the laptop modelled in code, the scene's reader beside it). Each device has its own box shape (`DEVICES` in the player, the matching `aspect-ratio` in the CSS) and its own still, rendered with `render-phone-shell.mjs <post URL> <device>`. Screens live in `Content/Assets/images/Blog/screens/<post-slug>/<n>-<name>-440w.webp`: 440 px wide WebP at quality 92, made from the app's 1206 px captures. The `-440w` suffix keeps ImageResizer away, because its variants fit a `W×W` square and would shrink a portrait screenshot to 92 px wide. `PhoneFigureProcessor` expands the block at build time and loads `/scenes/phone-figures.mjs` (source `Scripts/scenes/phone-figures.mjs`, built by `Scripts/scenes/build.sh --js`); styles are `Theme/css/phone-figure.css`. The phone is `blog_phone.glb` (from `Scripts/scenes/blog-phone.mjs`), and the still under it is `blog_phone_shell.webp` (from `Scripts/scenes/render-phone-shell.mjs`, which also prints the screen rectangle the CSS uses). Spec: `docs/superpowers/specs/2026-10-15-blog-phone-figures-design.md`.
- **Embed a YouTube video in a blog post:** a click-to-load player, so nothing reaches Google before the reader presses play (`Privacy.md` says so under The website). Write `<figure class="video-embed"><div class="video-embed-frame"><button type="button" class="video-embed-play" data-youtube="<id>" data-title="<video title>" aria-label="<Play the video: title>"><img src="<still>" alt="" width="1280" height="720" loading="lazy"></button></div></figure>` in the post (no blank lines inside) and in every locale with the aria-label translated; `theme.js` swaps in the youtube-nocookie player on click, styles are `.video-embed` in `Theme/css/blog.css`. Because crawlers never see that player, also set `videoYouTube`, `videoUploadDate` (ISO 8601) and `videoDuration` (`PT10M14S`) in every sibling's frontmatter: `BlogPostRenderer` then adds a VideoObject to the post's JSON-LD.
- **Add an app to the /apps/ lineup:** create `Content/Pages/Apps<Name>.md` with frontmatter slug `apps/<slug>`, list the file under `enOnly.files` in `i18n.yaml` (subpages ship EN-only), add a catalog entry to `Sources/Site/Helpers/AppCatalog.swift` (store URL, category, optional rating - only with 15+ ratings), drop `icon.webp` + `screenshot-N.webp` into `Content/Assets/images/Apps/<slug>/`, and add a card to `Content/Pages/Apps.md` AND every `Apps.<lang>.md` sibling (app names stay English - they are allowlisted in `i18n.yaml`).
- **Change or stop the promo pill** (the pill at the top of every blue hero, under the nav; today the partner programme, 40%): `PromoPillProcessor.current` in `Sources/Site/Processors/PromoPillProcessor.swift` names the promoted page (written in English, `LocalizedLinksProcessor` localizes it) and its catalog strings (`promoPartnerBadge` and the one sentence `promoPartnerText` in `Strings/Localizable.json`, plus the button's `partnerButtonLabel`); set it to `nil` to stop. It skips the promoted page in every locale and pages without a `.page-hero` (the 404). The look is one block, `.promo-pill` in `Theme/css/refine.css`. The badge is static text: if the founding rate ends, update `promoPartnerBadge`.
- **Add a Webflow → new URL redirect:** add to `redirects.yaml`. SiteKit emits both `_redirects` (server-side on Cloudflare) and HTML fallbacks.
- **Change the dual-CTA buttons** (text or layout): see `renderStoreButtons(...)` in `LandingPageRenderer.swift` and the `.landing-store-*` rules in `landing.css`.
- **Pick a different color scheme or font pairing:** open `Plugin/themes/ThemePreview.html` from the SiteKit-Plugin repo, pick, then update `Theme/theme.yaml`.
- **Add a language (deterministic):** the gate makes this repeatable - you cannot ship a half-translated locale.
  1. `python3 Scripts/scaffold-locale.py <lang>` - copies every default-language file the locale needs (derived from `i18n.yaml` roots, skipping `enOnly`) to a `.<lang>` sibling with a `⟦TODO:<lang>⟧` banner.
  2. `SiteConfig.yaml`: append `<lang>` to `localization.languages`; add a `localeOverrides.<lang>` block (nav + footer titles; keep URLs). Also make the **two** per-language code edits, both easy to miss because neither fails a gate: a region row in `LocaleRegionProcessor.swift`'s `regions` table (e.g. `("pt", "pt-PT", "pt_PT", "🇵🇹", "")`) so `<html lang>` / `og:locale` / the lang-picker flag flash are correct, and a style row in `LocaleNumber.swift`'s `styles` table (e.g. `"it": Style(grouping: ".", decimal: ",", digits: nil)`) so the rating trust line groups digits the local way. `LocaleNumber` silently falls back to English separators for an unknown locale, so a missing row ships `4.5 · 70,660` to a reader who expects `4,5 · 70.660`. Three more rows mirror those two and fail no gate either: a `formats` entry in `Content/StaticFiles/prices/prices.json` (how the locale writes a price), a `NUMBER_STYLES` entry in `Content/StaticFiles/partners/partners.mjs` (the calculator's grouping), and the locale's path in `LANGS` in `Scripts/prices/tests/built-pages.test.mjs`.
  3. `Strings/Localizable.json`: add a `<lang>` value to every key (and the real `langFlag` / `langName`). The language picker + nav-toggle pick these up via `LangPickerDataProcessor` - no JS edit needed.
  4. Translate every scaffolded file, then delete each `⟦TODO⟧` banner line. Conventions: no em/en dashes (use ` - `), no decorative emojis, Title Case for English titles only, Japanese typography for `.ja`, and feature/pricing tables mirror nfcreader's `PaywallFeatures.swift`.
  5. `swift run Site i18n-check` until it reports `0 error(s)`, then `swift run Site build` and spot-check `/<lang>/`.

  UI "chrome" strings (nav labels, tag names, pricing pill aria-labels, blog/feature headings) live in `Strings/Localizable.json`, not in renderer Swift - `SiteStringKey` in `Sources/Site/Helpers/SiteStrings.swift` is the typed contract `i18n-check` enforces, so a missing locale can never silently fall back to English.

## Tasks still on the punch-list

- [ ] **Create the Impressum page** (`Content/Pages/Impressum.md`, in the `legalLanguage` = de) with the postal address (TMG § 5 compliance - required before launch). It does not exist yet; it is listed under `enOnly.files` in `i18n.yaml` so `i18n-check` does not demand per-locale siblings for it.
- [ ] **Replace the `iPad` screenshots in Tools-iOS with proper `iPhone` screenshots** (iTunes Lookup currently returns iPad-only - likely an App Store Connect config). The current `Content/Assets/images/Tools-iOS/Screenshot-N.webp` are 576×768 (4:3).
- [ ] **Provide a flat 1024px PNG export of the current Business Card "glass" icon** - the Xcode 16 layered icon at `~/Developer/DigitalBusinessCardApp/AppIcon.icon/` can't be flattened by shell tools. The current `AppIcon-512.webp` is the App Store thumbnail.
- [ ] **Android `assetlinks.json`** at `/.well-known/assetlinks.json` if the Android Tools app uses App Links (drop it into `Content/StaticFiles/.well-known/`).
- [ ] **Re-evaluate `redirects.yaml` around 2027-05.** The 70 legacy→new-URL bridge pages are currently emitted with `noindex,follow` (via `RedirectNoindexProcessor`) so old inbound links keep working without polluting search. Once Google has re-indexed the new URLs and most external backlinks have updated (roughly 12 months after cutover), the bridge layer becomes pure overhead and `redirects.yaml` can be deleted along with the corresponding `HTMLRedirectPageRenderer` files.

Done since the original list (kept here so nobody re-opens them): blog migration + all-locale siblings (33 posts × 9 locales, gated by `i18n-check`), real iCloud press/brand-kit links on `/press/`, AASA + `app-ads.txt` via `Content/StaticFiles/`, Google Search Console meta (`GoogleSiteVerificationProcessor`), `twitter:site` + default OG image (`TwitterSiteProcessor`, `og-landing.webp`), ImageMagick on CI (`deploy.yml`), the `blog.nfc.cool` forward (at lima-city, under Webseiten: a permanent forward to `https://nfc.cool/$1`, where `$1` keeps the path).

## SiteKit references

- Pipeline overview: SiteKit uses **L**oader → **A**dapter → **T**eleporter → **E**nricher → **R**enderer (LATER). `SiteBuilder.blog(...)` is the recipe; custom renderers are layered via `.replacing()` / `.renderer()` in `Sources/Site/Main.swift`.
- Plugin docs (when working with AI): https://github.com/FlineDev/SiteKit-Plugin (blueprints, skills, theme picker, font hosting script).
- Local SiteKit source for spelunking: `.build/checkouts/SiteKit-Package/Sources/SiteKit/` (especially `Plugins/` and `Models/`).
