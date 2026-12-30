#!/usr/bin/env bash
set -euo pipefail
PROJECT_DIR="$(cd "$(dirname "$0")" && pwd)"
CAPTURE_URL="${CAPTURE_URL:-https://live-52721574660-1.omgithub.com}"
CAPTURE_DIR="${CAPTURE_DIR:-/home/runner/work/_temp/validation-52721574660-1798623317598}"
export CAPTURE_URL CAPTURE_DIR

cd "$PROJECT_DIR"
/usr/bin/time -p test -n "${RUNTIME_DIR:-}" || { echo 'RUNTIME_DIR is required.' >&2; exit 75; }
/usr/bin/time -p test -f "$RUNTIME_DIR/scripts/default-capture.mjs"
/usr/bin/time -p mkdir -p "$CAPTURE_DIR"
/usr/bin/time -p node "$RUNTIME_DIR/scripts/default-capture.mjs"
