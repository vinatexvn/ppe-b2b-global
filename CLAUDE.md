# CLAUDE.md — Quy ước cho Claude Code

@AGENTS.md

## Phạm vi ưu tiên
- Giữ kỷ luật cho `src/lib/rfq/`, `src/lib/b2b-lead/`, `src/data/`, schema PostgreSQL (`crm_*`, `erp_*`, `outbox_events`) và `contracts/`.
- Mọi thao tác tạo RFQ hoặc duyệt báo giá ghi dữ liệu nghiệp vụ và `outbox_events` trong cùng transaction, kèm `idempotency_key`.
- Cập nhật test Vitest tương ứng mỗi khi đổi rule hoặc schema, chạy `npm test`, `npx tsc --noEmit` và `npm run build` trước khi commit.
