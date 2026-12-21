#!/bin/bash
# Contact sheet of the present at fixed positions, four at a time.
#   Scripts/gift/stills.sh <out dir> "theme=c&p=0" "theme=e&t=1.2" ...     SIZE=500,900 sets the window
export OUT="$1" PAGE="file://$(cd "$(dirname "$0")" && pwd)/${PAGE:-still.html}" SIZE="${SIZE:-500,900}"; shift
mkdir -p "$OUT"
shot() {
  name="${1//[^a-zA-Z0-9.]/_}"; profile="$(mktemp -d "$OUT/profile.XXXX")"
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --enable-logging=stderr \
    --allow-file-access-from-files --user-data-dir="$profile" --window-size="$SIZE" --virtual-time-budget=4000 \
    --screenshot="$OUT/$name.png" "$PAGE?$1" 2>&1 | grep CONSOLE | sed "s/^/$name: /" | head -4
  rm -r "$profile"
  echo "$OUT/$name.png"
}
export -f shot
printf '%s\0' "$@" | xargs -0 -n1 -P4 bash -c 'shot "$0"' | tee "$OUT/log" | grep CONSOLE
files=(); for q in "$@"; do files+=("$OUT/${q//[^a-zA-Z0-9.]/_}.png"); done
montage "${files[@]}" -tile "${TILE:-4x}" -geometry "${CELL:-400x}+4+4" "$OUT/sheet.jpg"
