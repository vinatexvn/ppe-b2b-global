# AGENTS.md — Quy ước chung cho ppe-b2b-global

## 1. Cấu trúc hiện tại
- `src/app/`: Next.js App Router (gồm `src/app/api/rfq/route.ts`).
- `src/lib/rfq/`: Lõi RFQ (`pricing.ts`, `validate.ts`, `shipping.ts`, `reference.ts`, `handler.ts`, `store.ts`, `notify.ts`) kèm unit test Vitest.
- `src/lib/b2b-lead/`: Kiểm tra dữ liệu khách B2B.
- `src/data/`: Dữ liệu sản phẩm PPE và giải pháp GEO.
- `public/`: Ảnh và tài nguyên tĩnh công khai.
- `contracts/`: Hợp đồng dữ liệu dùng chung (JSON Schema / OpenAPI / kiểu TS).
- `docs/specs/`: Đặc tả tính năng theo số thứ tự (`001-...md`).

## 2. Ranh giới bắt buộc
- Không để LLM tự tính tiền, MOQ, chiết khấu, thuế hoặc cước vận chuyển; mọi phép tính đi qua `src/lib/rfq/pricing.ts` và `shipping.ts`.
- Không đưa khóa quản trị ERP, token Telegram hay mật khẩu DB vào biến `NEXT_PUBLIC_*`.
- Bot Telegram bắt buộc kiểm tra whitelist `user_id`/`chat_id` và chống trùng bằng `update_id`.

## 3. Lệnh kiểm tra trước khi push
- `npm test` (Vitest)
- `npx tsc --noEmit`
- `npm run build`
