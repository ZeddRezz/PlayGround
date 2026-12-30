#!/usr/bin/env bash
set -euo pipefail
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
APP_DIR="$PROJECT_DIR/tmpsrc"
BUILD_DIR="$PROJECT_DIR/dist"
PORT="${PORT:-3000}"
METADATA_FILE="/home/runner/work/_temp/omgithub-web/deployment-output.json"

/usr/bin/time -p test -f "$APP_DIR/package.json"
/usr/bin/time -p test -f "$APP_DIR/index.html"
/usr/bin/time -p mkdir -p "$(dirname "$METADATA_FILE")" "$BUILD_DIR"
/usr/bin/time -p node -e 'const fs=require("fs"); fs.writeFileSync(process.argv[1], JSON.stringify({project:process.argv[2],directory:process.argv[3]})+"\n")' "$METADATA_FILE" "$PROJECT_DIR" "$BUILD_DIR"
cd "$APP_DIR"
/usr/bin/time -p npm install --no-audit --no-fund
if [[ ! -f "$BUILD_DIR/index.html" ]] || /usr/bin/time -p find "$APP_DIR" -maxdepth 1 -type f \( -name 'index.html' -o -name 'src.js' -o -name 'package.json' -o -name 'package-lock.json' \) -newer "$BUILD_DIR/index.html" -print -quit | /usr/bin/time -p grep -q .; then
  /usr/bin/time -p npm run build
fi
/usr/bin/time -p npm run preview -- --host 0.0.0.0 --port "$PORT" --strictPort
