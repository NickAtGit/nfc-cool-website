#!/usr/bin/env bash
# Rebuilds Content/StaticFiles/tools/bwip-js.mjs, the barcode generator's encoder,
# from a pinned bwip-js: one minified ES module that exports toSVG. The barcode
# page loads it only when it opens (tools.mjs imports it on demand).
# The .mjs extension matters: SiteKit's AssetMinifier rewrites .js files.
# The barcode types on the page are pinned against it in Scripts/tools/tests/barcode.test.mjs:
# after a bump, run that test.
set -euo pipefail
BWIP_VERSION=4.11.4
ESBUILD_VERSION=0.28.2
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
OUT="$ROOT/Content/StaticFiles/tools/bwip-js.mjs"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
cd "$WORK"
npm init -y >/dev/null
npm install --silent --no-audit --no-fund "bwip-js@$BWIP_VERSION" "esbuild@$ESBUILD_VERSION"
echo "export { toSVG } from 'bwip-js/browser';" > entry.mjs
npx esbuild entry.mjs --bundle --minify --format=esm --target=es2020 --legal-comments=none --outfile=bundle.mjs
{
  printf '/*! bwip-js %s (npm), Copyright (c) 2011-2026 Mark Warren, MIT license. ' "$BWIP_VERSION"
  printf 'Generated from Barcode Writer in Pure PostScript, Copyright (c) 2004-2024 Terry Burton, MIT license. '
  printf 'Embeds the OCR-A and OCR-B fonts by Matthew Skala (2011), based on code by Norbert Schwarz (1986, 2011), as bwip-js ships them. '
  printf 'License texts: https://github.com/metafloor/bwip-js. Vendored as one ES module exporting toSVG by nfc.cool (Scripts/tools/vendor-bwip.sh). */\n'
  cat bundle.mjs
} > "$OUT"
echo "wrote $OUT ($(wc -c < "$OUT") bytes)"
