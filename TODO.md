# NFC.cool website - TODO

What is still open, checked against the repo on 2026-12-14. Almost everything here needs input or a device that the repo cannot supply. The site ships in the 14 locales listed in `localization.languages` in `SiteConfig.yaml`; AGENTS.md is the reference for how it is built.

## Legal (blocking)

- [ ] **Impressum page** - `Content/Pages/Impressum.md` does not exist yet. TMG § 5 requires the full postal address. Write it in German (`legalLanguage`), with the address, the VAT number (`Terms.md` names NIF PT315901934) and the EU Online Dispute Resolution link. It is already listed under `enOnly.files` in `i18n.yaml`, so no locale siblings are needed; add a footer link once it exists.

## Needs your accounts or DNS

- [ ] **blog.nfc.cool subdomain** - a DNS or host-level redirect so `blog.nfc.cool/blog/{slug}` lands on the new site. The path entries in `redirects.yaml` only fire on the main domain.
- [ ] **Google Search Console** - re-submit `https://nfc.cool/sitemap.xml` and submit `https://nfc.cool/sitemap_index.xml`, so Google reads the full URL set in every locale.
- [ ] **Android App Links** - `Content/StaticFiles/.well-known/assetlinks.json` lists only the HoldEm app (`cool.nfc.holdem`). If NFC.cool Tools (`cool.nfc`) or Business Card (`cool.nfc.businesscard`) should open nfc.cool URLs, add their entries with the SHA-256 fingerprints from Play Console, App signing.

## Assets only you can export

- [ ] **Tools-iOS screenshots** - the 8 files in `Content/Assets/images/Tools-iOS/Screenshot-N.webp` are 576 x 768 iPad captures (the iTunes Lookup returns iPad only, probably an App Store Connect setting). Replace them with iPhone exports.
- [ ] **Business Card icon** - a flat 1024 px PNG of the Xcode 16 "glass" icon (`~/Developer/DigitalBusinessCardApp/AppIcon.icon/`), which shell tools cannot flatten. `AppIcon-512.webp` is still the App Store thumbnail.
- [ ] **More feature-page screenshots** - `nfc-reader-writer` and `qr-scanner` have their in-use shots; `webhooks`, `room-scanner`, `3d-object-scanner`, `document-scanner` and `barcode-scanner` still have few. Wanted: webhook config and history, RoomPlan in progress and the USDZ in AR Quick Look, a multi-page scan with OCR and PDF export, the barcode scan history.

## Checks on real devices

- [ ] **Online NFC reader** - the Web NFC scan flow (`NDEFReader`) on Android Chrome with a physical tag.
- [ ] **Newsletter form** - submit a real address and confirm it lands in the Mailjet announcements list via the shared Worker.
- [ ] **Language redirect** - `/` with `Accept-Language` set to a few locales (for example `de`, `ja`, `ar`) lands on the right `/<lang>/`.
- [ ] **Layout pass** - 375 / 768 / 1280 px on real phones and tablets, in light and dark mode, including one RTL page (`/ar/`).
- [ ] **Feeds** - W3C feed validator on `/feed.xml` and a couple of `/<lang>/feed.xml`.

## Translation quality

- [ ] **Native review** - every non-English locale is an agent translation. The per-language lints (`Scripts/lint-*.py`) catch the mechanical tells for `it`, `tr`, `ru`, `uk` and `ko`; nothing checks tone, and `de`, `ja`, `zh`, `pt`, `es`, `fr`, `id` and `ar` have no lint at all. Highest value first: the home page (`Landing.<lang>.yaml`), `/business-card/` and the Teams page.
- [ ] **Ukrainian pronoun density (advisory)** - `lint-ukrainian.py` warns that `business-card-security.uk.md` and `business-card.uk.md` write `ти` / `твій` out more often than Ukrainian needs.

## Reviews

- [ ] **Refresh `/reviews/`** - re-pull 5-star App Store reviews when more accumulate, especially for Business Card outside the US; consider a build-time fetch script.

## Later

- [ ] **Re-evaluate `redirects.yaml` around 2027-05** - once Google has re-indexed the new URLs and most backlinks have moved, the `noindex,follow` bridge pages can go along with the file.

## Done (kept so nobody re-opens them)

- Hosting on GitHub Pages; newsletter posts to the shared Mailjet Worker; ImageMagick on CI.
- `apple-app-site-association`, `app-ads.txt`, `security.txt` and `assetlinks.json` in `Content/StaticFiles/`.
- Google Search Console verification meta, `twitter:site` and the site-wide OG image.
- Blog migration, first-person voice pass, 11-tag vocabulary, posts in every locale (gated by `i18n-check`).
- Online NFC reader at `/online-nfc-reader/` in all 14 locales.
- Press page with the real iCloud Drive press and brand kit links, colour palette, typography and logo rules.
- About page with the founder photo.
- Contact FAQ grouped into four sections; Terms with the Portugal address, governing law and refund handling.
- `/reviews/` includes Google Play.
- Image roles in `Content/ImageManifest.yaml`.
