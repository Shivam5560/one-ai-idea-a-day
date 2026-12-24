#!/usr/bin/env bash
# Gets the check ready in a cloud session: the driver from npm, and a headless Chrome of a fixed version.
set -euo pipefail
cd "$(dirname "$0")/.."
npm ci --silent --no-fund --no-audit
VERSION=141.0.7390.54
DIR="$HOME/.cache/chrome-$VERSION"
if [ ! -x "$DIR/chrome-headless-shell-linux64/chrome-headless-shell" ]; then
  mkdir -p "$DIR"
  curl -fsSL "https://storage.googleapis.com/chrome-for-testing-public/$VERSION/linux64/chrome-headless-shell-linux64.zip" -o "$DIR/c.zip"
  python3 -m zipfile -e "$DIR/c.zip" "$DIR" && rm "$DIR/c.zip" && chmod +x "$DIR/chrome-headless-shell-linux64/chrome-headless-shell"
  npx playwright-core install-deps chromium-headless-shell >/dev/null 2>&1 || true
fi
echo "$DIR/chrome-headless-shell-linux64/chrome-headless-shell" > .chrome
"$(cat .chrome)" --version
