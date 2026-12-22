#!/usr/bin/env bash
# Rebuilds the three.js bundle of /gift/ (Content/StaticFiles/gift/vendor/) from Scripts/gift/three-entry.mjs.
# .mjs, so SiteKit's AssetMinifier leaves it alone. Same versions as Scripts/scenes/build.sh.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
mkdir -p "$ROOT/Content/StaticFiles/gift/vendor"
cd "$WORK"
npm init -y >/dev/null
npm install --silent --no-audit --no-fund three@0.186.1 esbuild@0.28.2
cp "$ROOT/Scripts/gift/three-entry.mjs" entry.mjs
npx esbuild entry.mjs --bundle --minify --format=esm --target=es2020 --legal-comments=eof \
  --outfile="$ROOT/Content/StaticFiles/gift/vendor/three.gift.min.mjs"
