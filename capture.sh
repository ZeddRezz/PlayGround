#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
CAPTURE_URL="${CAPTURE_URL:-https://live-52721574660-1.omgithub.com}"
CAPTURE_DIR="${CAPTURE_DIR:-/home/runner/work/_temp/validation-52721574660-1798623317598}"

run_timed() {
  /usr/bin/time -p "$@"
}

fail_infra() {
  echo "Capture infrastructure failure: $1" >&2
  exit 75
}

fail_script() {
  echo "Capture/rendering defect: $1" >&2
  exit 1
}

[[ -n "$CAPTURE_URL" ]] || fail_script "CAPTURE_URL is empty"
run_timed mkdir -p "$CAPTURE_DIR" || fail_script "cannot create CAPTURE_DIR"
cd "$PROJECT_DIR"

if [[ -n "${RUNTIME_DIR:-}" && -f "$RUNTIME_DIR/scripts/default-capture.mjs" ]]; then
  export CAPTURE_URL CAPTURE_DIR
  run_timed node "$RUNTIME_DIR/scripts/default-capture.mjs" || status=$?
  status=${status:-0}
  if [[ "$status" -ne 0 ]]; then
    fail_infra "default browser capture exited $status"
  fi
else
  for browser in chromium chromium-browser google-chrome google-chrome-stable; do
    if command -v "$browser" >/dev/null 2>&1; then
      BROWSER_BIN=$(command -v "$browser")
      break
    fi
  done

  [[ -n "${BROWSER_BIN:-}" ]] || fail_infra "Chromium/Chrome browser is not installed"

  export CAPTURE_URL CAPTURE_DIR
  run_timed node - "$BROWSER_BIN" <<'NODE' || status=$?
const { spawn } = require('child_process');
const fs = require('fs');
const browser = process.argv[2];
const url = process.env.CAPTURE_URL;
const dir = process.env.CAPTURE_DIR;

function delay(ms) { return new Promise(r => setTimeout(r, ms)); }
async function run(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(browser, args, { stdio: 'ignore' });
    child.on('error', reject);
    child.on('exit', code => code === 0 ? resolve() : reject(new Error(`browser exited ${code}`)));
  });
}

(async () => {
  fs.mkdirSync(dir, { recursive: true });
  for (const [name, width, height, scale] of [
    ['final-desktop.png', 1440, 900, 1],
    ['final-mobile.png', 390, 844, 1]
  ]) {
    await run([
      '--headless', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
      `--window-size=${width},${height}`, '--screenshot=' + dir + '/' + name,
      '--virtual-time-budget=5000', url
    ]);
  }
  for (const name of ['final-desktop.png', 'final-mobile.png']) {
    const p = dir + '/' + name;
    if (!fs.existsSync(p) || fs.statSync(p).size < 1000) {
      throw new Error(name + ' was not rendered');
    }
  }
})().catch(e => { console.error(e.message); process.exit(1); });
NODE

status=${status:-0}
[[ "$status" -eq 0 ]] || fail_infra "browser capture failed or navigation was unavailable"
fi

[[ -f "$CAPTURE_DIR/final-desktop.png" && -f "$CAPTURE_DIR/final-mobile.png" ]] || fail_script "capture files are missing"
for image in "$CAPTURE_DIR/final-desktop.png" "$CAPTURE_DIR/final-mobile.png"; do
  [[ $(run_timed stat -c '%s' "$image") -ge 1000 ]] || fail_script "$(basename "$image") is blank or invalid"
done

exit 0
