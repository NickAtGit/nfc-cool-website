# Brazilian Portuguese locale (`pt-br`) - design

Status: awaiting Nico's approval. Branch `feat/pt-br-locale`, from `origin/main` ddafdaa.

## Intent

Nico wants nfc.cool in Brazilian Portuguese. Today a Brazilian browser is redirected to `/pt/`,
which is European Portuguese (`telemóvel`, `ecrã`, `ficheiro`, `equipa`, `pt-PT`, Portuguese flag).
Brazilians should get a site that reads as written for them.

## Goals

- A complete 15th locale at `/pt-br/`: every page the other locales have, passing `i18n-check`.
- Brazilian browsers land on `/pt-br/`; all other Portuguese browsers keep landing on `/pt/`.
- Search engines see `hreflang="pt"` and `hreflang="pt-br"` as separate alternates.

## Non-goals

- Changing any `pt` text or URL.
- Prices: Brazil's tier and currency in `prices.json` stay as they are.
- The apps, the App Store listings and business.nfc.cool.
- Localizing EN-only pages (privacy, terms, changelog, `enOnly` files).

## Anti-goals

- European Portuguese showing through, or word-swapped `pt` text that keeps its syntax.
- `pt-br` pages silently using `pt` or English strings because a script cut the code to two letters.
- A regression in any of the 14 existing locales.

## Approaches

1. **`/pt-br/` beside `/pt/`. Picked by Nico.** Portugal keeps its pages and rankings; costs a 15th
   language for every future post, and code that assumes two-letter languages has to be fixed.
2. Turn `/pt/` Brazilian. Almost no code, but Portugal loses its version and `/pt/` rankings may move.

## Locale identity

| Thing | Value |
| --- | --- |
| Code (config, URL, file suffix, catalog key, campaign suffix) | `pt-br`, always lowercase |
| Files | `<base>.pt-br.md` / `.pt-br.yaml` |
| `<html lang>` / `og:locale` / `hreflang` | `pt-BR` / `pt_BR` / `pt-br` |
| Language menu | 🇧🇷 `Português (Brasil)` |
| Numbers | `.` groups, `,` decimal; prices put the symbol before the number |
| Store campaign ids | end in `-pt-br` |

`pt-br` goes AFTER `pt` in `localization.languages`: SiteKit's redirect takes an exact match first and
then the first language with the same prefix, so this order sends `pt-BR` to `/pt-br/` and `pt-PT`,
`pt-AO` and bare `pt` to `/pt/`. The existing locale keeps its menu name unless both would read
the same; then it becomes `Português (Portugal)`. That label is the only permitted `pt` change.

## Code changes

One rule everywhere: match the full lowercase tag first, then its first part, then English.
Known places that cut to two letters or list languages:

- `Theme/js/theme.js` (two `CURRENT_LANG`/`currentLang` lookups) and `LangPickerDataProcessor.swift`,
  which generates one of them
- `SiteStrings.language(of:)`, used on built pages
- `DesignRefinementProcessor.swift` and `PromoPillProcessor.swift`: `^/[a-z]{2}/` path prefixes
- `prices.mjs` `NUMBER_STYLES`/`styleFor` and `formatPrice`'s lookup, `prices.json` `formats`
- `PriceToken.swift` and `partners/partners.mjs` (two places), which cut the locale to its first part
- SiteKit's built-in interface strings, looked up by exact code with English as the fallback: find any
  that reach a built `/pt-br/` page and supply Brazilian ones from this repo, not by editing SiteKit
- `gift/strings.mjs` `stringsFor`; `log/strings.mjs` `LANGUAGES`, tag table, `pickLocale`: both
  standalone pages get Brazilian strings. Two tests currently pin `pt-BR` to `pt`; they change to `pt-br`
- `LocaleRegionProcessor.swift` and `LocaleNumber.swift`: new rows
- Tests whose patterns accept only `[a-z]{2}`: `partners.test.mjs`, `log/tests/page.test.mjs`;
  `LANGS` in `prices/tests/built-pages.test.mjs`
- `nfc-check-qr-pt-br.svg`, made with segno like its siblings, opening the `/pt-br/` page

`docLang` in `tools.mjs` and `nfc-reader.js` is the language code written into an NDEF text record.
`pt` is right there for both variants, so it stays.

The list is a starting point: the builder greps again, and checks the built `/pt-br/` pages.

## Translation

- **Source:** the English file is the source of meaning and structure; the `pt` sibling is a reference
  for terms already solved. Never a search-and-replace of `pt`.
- **Register:** `você`, friendly and direct, verbs in Brazilian form (`está lendo`, not `está a ler`).
  First-person developer voice in the blog. No em/en dashes, no emojis, straight ASCII quotes allowed.
- **Core terms:** celular, tela, arquivo, compartilhar, usuário, contato, equipe, aplicativo/app,
  configurações, baixar, salvar, cadastro, cômodo (room), tag NFC. For an NFC tap: `aproximar`;
  `tocar` is for buttons.
- **Screen names:** when telling the reader what to tap, quote the app's exact `pt-BR` label from its
  `.xcstrings` catalog. Everywhere else the terms above win, because the app's catalog is inconsistent
  (`etiqueta`/`tag`, `Scanner de sala`/`Digitalizar Quarto`/`Cômodo`). The room scanner is
  `Scanner de Cômodos`. The iPhone's Settings app is `Ajustes`, Android's is `Configurações`.
- **Fixed rules carried over:** "backup and restore", never "clone", for Amiibo; the pricing sentinels
  `limited` and `soon` stay English; feature tables mirror the English ones; no pricing added to posts.
- **Quotes from reviews** are translated as the other locales do.

`Scripts/brazilian-portuguese-style-guide.md` records this in full and is written first. Landing and
About are translated next as anchors; the rest follows them.

`Scripts/lint-brazilian.py`, with `--selftest`, follows the other language lints. Errors: European
vocabulary, `estar a` + infinitive, pre-1990 or European spellings (`contacto`, `facto`, `registo`),
`tu` forms, dashes. Warning: heavy `seu/sua` and `você pode` density. It strips non-prose first.

## Done means

- `swift run Site i18n-check` reports 0 errors; the build succeeds; the new lint and all lint selftests
  and node tests pass.
- In a browser: redirect for `pt-BR` and for `pt-PT`, language menu on both, home, Business Card, a
  tool, the online reader, the partner calculator, a blog post, the 404.
- No `/pt/` content differs in the built site beyond the new hreflang links, the menu data and label.
- `AGENTS.md` describes the locale, its lint and the hyphenated-code rule.
- Nico sees it locally. Merging and deploying wait for his go-ahead.

## Left to the builder

Order and batching of files, lint rule details, helper names, further glossary entries. New posts that
reach `main` meanwhile are translated before merge.
