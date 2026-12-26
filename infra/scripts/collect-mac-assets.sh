#!/usr/bin/env bash
set -euo pipefail

STAMP="$(date +%Y%m%d-%H%M%S)"
STAGE_DIR="${HOME}/ppe-b2b-staging-${STAMP}"
REPO_DIR="$(pwd)"

mkdir -p \
  "${STAGE_DIR}/raw-assets" \
  "${STAGE_DIR}/agent-configs/claude" \
  "${REPO_DIR}/data/raw-manifests"

for SRC in "${HOME}/Documents" "${HOME}/Desktop" "${HOME}/Downloads"; do
  [ -d "${SRC}" ] || continue
  find "${SRC}" -maxdepth 4 -type f \
    \( -iname "*.pdf" -o -iname "*.xlsx" -o -iname "*.xls" -o -iname "*.csv" \
       -o -iname "*.webp" -o -iname "*.png" -o -iname "*.jpg" -o -iname "*.jpeg" \) \
    ! -path "*/node_modules/*" ! -path "*/.next/*" ! -path "*/Library/*" \
    -print0 | while IFS= read -r -d '' FILE; do
      cp -n "${FILE}" "${STAGE_DIR}/raw-assets/$(basename "${FILE}")" || true
    done
done

if [ -d "${HOME}/.claude" ]; then
  find "${HOME}/.claude" -maxdepth 3 -type f \( -name "*.md" -o -name "*.txt" \) \
    -exec cp -n {} "${STAGE_DIR}/agent-configs/claude/" \;
fi

CLAUDE_MCP="${HOME}/Library/Application Support/Claude/claude_desktop_config.json"
if [ -f "${CLAUDE_MCP}" ]; then
  python3 - "${CLAUDE_MCP}" "${STAGE_DIR}/agent-configs/claude/mcp-template.json" <<'PY'
import json, sys
src, dst = sys.argv[1], sys.argv[2]
with open(src, "r", encoding="utf-8") as f:
    data = json.load(f)
for srv in data.get("mcpServers", {}).values():
    if isinstance(srv.get("env"), dict):
        srv["env"] = {k: "" for k in srv["env"].keys()}
with open(dst, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2, ensure_ascii=False)
PY
fi

find "${STAGE_DIR}" -type f | sort | xargs shasum -a 256 \
  > "${REPO_DIR}/data/raw-manifests/mac-assets-${STAMP}.sha256"
tar -czf "${HOME}/ppe-b2b-mac-assets-${STAMP}.tar.gz" -C "${STAGE_DIR}" .

echo "Xong tài nguyên máy: ${HOME}/ppe-b2b-mac-assets-${STAMP}.tar.gz"
