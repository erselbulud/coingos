#!/usr/bin/env bash
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
for bin in node python3 firebase; do command -v "$bin" >/dev/null || { echo "Eksik araç $bin"; exit 1; }; done
v="$(python3 -B -c 'import json;print(json.load(open("System/Tools/surum.json"))["no"])')"
[[ "$v" == "${1:-$v}" ]] || { echo "Sürüm uyumsuz"; exit 1; }
tmp="$(mktemp -d)"
trap 'rm -rf -- "$tmp"' EXIT
python3 -B System/Tools/paketle.py --yayin-hazirla "$tmp/site"
cd "$tmp/site"
firebase deploy --only hosting --project persbalance --non-interactive
