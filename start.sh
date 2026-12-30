#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
APP_DIR="$PROJECT_DIR/tmpsrc"
BUILD_DIR="$PROJECT_DIR/dist"
PORT="${PORT:-3000}"
METADATA_FILE="/home/runner/work/_temp/omgithub-web/deployment-output.json"

run_timed() {
  /usr/bin/time -p "$@"
}

run_timed test -f "$APP_DIR/package.json"
run_timed test -f "$APP_DIR/index.html"
run_timed mkdir -p "$(dirname "$METADATA_FILE")" "$BUILD_DIR"
run_timed node -e 'const fs=require("fs"); fs.writeFileSync(process.argv[1], JSON.stringify({project:process.argv[2],directory:process.argv[3]})+"\n")' "$METADATA_FILE" "$PROJECT_DIR" "$BUILD_DIR"

cd "$APP_DIR"
run_timed npm install --no-audit --no-fund

need_build=0
run_timed test -f "$BUILD_DIR/index.html" || need_build=1
if [[ "$need_build" -eq 0 ]] && run_timed find "$APP_DIR" -maxdepth 1 -type f \( -name 'index.html' -o -name 'src.js' -o -name 'package.json' -o -name 'package-lock.json' \) -newer "$BUILD_DIR/index.html" -print -quit | run_timed grep -q .; then
  need_build=1
fi
if [[ "$need_build" -eq 1 ]]; then
  run_timed npm run build -- --outDir "$BUILD_DIR"
fi

cd "$PROJECT_DIR"
exec /usr/bin/time -p npx --prefix "$APP_DIR" vite preview "$BUILD_DIR" --host 0.0.0.0 --port "$PORT" --strictPort
