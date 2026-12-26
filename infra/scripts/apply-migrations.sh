#!/usr/bin/env bash
# Áp schema PostgreSQL trên VPS. Chạy lại nhiều lần vẫn an toàn (các migration đều dùng IF NOT EXISTS).
# Cách dùng: bash infra/scripts/apply-migrations.sh
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")/../.."

ENV_FILE=".env"
MIGRATIONS=(
  "infra/migrations/001_init_core.sql"
  "infra/migrations/002_outbox_retry.sql"
)
TABLES=(crm_rfqs erp_orders outbox_events telegram_updates)

die() {
  echo "DỪNG: $*" >&2
  exit 1
}

# Chỉ đọc đúng biến cần dùng, không `source` .env: mật khẩu có ký tự như $ & ; sẽ bị shell hiểu sai.
read_env() {
  local line value
  line="$(grep -E "^[[:space:]]*(export[[:space:]]+)?$1=" "${ENV_FILE}" | tail -n 1 || true)"
  value="${line#*=}"
  value="${value%$'\r'}"
  case "${value}" in
    \"*) value="${value#\"}"; value="${value%%\"*}" ;;
    \'*) value="${value#\'}"; value="${value%%\'*}" ;;
    *) value="$(printf '%s' "${value}" | sed -E 's/(^|[[:space:]]+)#.*$//; s/^[[:space:]]+//; s/[[:space:]]+$//')" ;;
  esac
  printf '%s' "${value}"
}

[ -f "${ENV_FILE}" ] || die "không thấy ${ENV_FILE} ở thư mục gốc repo ($(pwd))."
for file in "${MIGRATIONS[@]}"; do
  [ -f "${file}" ] || die "không thấy ${file}."
done

# Biến đã export trong shell được ưu tiên hơn .env, giống cách docker compose xử lý.
POSTGRES_USER="${POSTGRES_USER:-$(read_env POSTGRES_USER)}"
POSTGRES_DB="${POSTGRES_DB:-$(read_env POSTGRES_DB)}"
[ -n "${POSTGRES_USER}" ] || die "thiếu POSTGRES_USER trong ${ENV_FILE}."
[ -n "${POSTGRES_DB}" ] || die "thiếu POSTGRES_DB trong ${ENV_FILE}."

run_psql() {
  docker compose -f infra/docker-compose.yml --env-file "${ENV_FILE}" exec -T postgres \
    psql -v ON_ERROR_STOP=1 -U "${POSTGRES_USER}" -d "${POSTGRES_DB}" "$@"
}

for file in "${MIGRATIONS[@]}"; do
  echo "==> Áp ${file}"
  run_psql < "${file}"
done

echo "==> Danh sách bảng"
run_psql -c '\dt public.*' < /dev/null

existing="$(run_psql -At -c "SELECT tablename FROM pg_tables WHERE schemaname = 'public'" < /dev/null)"
missing=()
for table in "${TABLES[@]}"; do
  grep -qx "${table}" <<< "${existing}" || missing+=("${table}")
done
[ "${#missing[@]}" -eq 0 ] || die "thiếu bảng: ${missing[*]}"

echo "Xong: đủ ${#TABLES[@]} bảng ${TABLES[*]}."
