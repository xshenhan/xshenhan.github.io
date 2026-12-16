#!/usr/bin/env bash
# Render every slide in a deck at 1280x720 (plus shell & presenter views) with headless Chrome for visual QA.
# Usage: bash render_qa.sh <deck_dir> [output_dir]
set -euo pipefail

DECK_DIR="$(cd "${1:?Usage: bash render_qa.sh <deck_dir> [output_dir]}" && pwd)"
OUT_DIR="${2:-/tmp/slide-qa}"
mkdir -p "$OUT_DIR"

CHROME="${CHROME_BIN:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
if [ ! -x "$CHROME" ]; then
  CHROME="$(command -v google-chrome || command -v chromium || true)"
fi
if [ -z "$CHROME" ]; then
  echo "Error: Google Chrome / Chromium not found. Set CHROME_BIN." >&2
  exit 1
fi

for f in "$DECK_DIR"/slides/*.html; do
  [ -f "$f" ] || continue
  base="$(basename "$f" .html)"
  "$CHROME" --headless=new --disable-gpu --window-size=1280,720 --hide-scrollbars \
    --virtual-time-budget=1200 --screenshot="$OUT_DIR/$base.png" "file://$f?step=end" 2>/dev/null
done

if [ -f "$DECK_DIR/index.html" ]; then
  "$CHROME" --headless=new --disable-gpu --window-size=1440,900 --hide-scrollbars \
    --virtual-time-budget=2600 --screenshot="$OUT_DIR/00-audience.png" "file://$DECK_DIR/index.html" 2>/dev/null
fi

if [ -f "$DECK_DIR/presenter.html" ]; then
  "$CHROME" --headless=new --disable-gpu --window-size=1440,900 --hide-scrollbars \
    --virtual-time-budget=1500 --screenshot="$OUT_DIR/00-presenter.png" "file://$DECK_DIR/presenter.html" 2>/dev/null
fi

ls -lh "$OUT_DIR"
