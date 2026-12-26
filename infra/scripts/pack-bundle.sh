#!/usr/bin/env bash
set -euo pipefail

STAMP="$(date +%Y%m%d-%H%M%S)"
OUT_DIR="${1:-./dist-bundles}"
mkdir -p "${OUT_DIR}"

if git ls-files | grep -E '(^\.env($|\.)|\.pem$|\.key$|id_rsa|credentials\.json)'; then
  echo "DỪNG: Phát hiện tệp nhạy cảm trong Git index."
  exit 1
fi

find AGENTS.md CLAUDE.md docs contracts data public src \
  -type f 2>/dev/null | sort | xargs shasum -a 256 > "${OUT_DIR}/manifest-${STAMP}.sha256"

tar -czf "${OUT_DIR}/ppe-b2b-global-bundle-${STAMP}.tar.gz" \
  --exclude='./node_modules' \
  --exclude='./.next' \
  --exclude='./dist-bundles' \
  --exclude='.env' \
  --exclude='.env.*' \
  --exclude='*.pem' \
  --exclude='*.key' \
  .

echo "Xong gói repo: ${OUT_DIR}/ppe-b2b-global-bundle-${STAMP}.tar.gz"
