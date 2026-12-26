# 001 — Luồng RFQ từ web B2B sang CRM/ERP và nút duyệt Telegram

## 1. Luồng xử lý
1. `src/app/api/rfq/route.ts` nhận RFQ, kiểm tra qua `src/lib/rfq/validate.ts` (MOQ, Incoterms, mã cảng UN/LOCODE, CO/CQ) và `idempotency_key`.
2. Tính giá nháp bằng `src/lib/rfq/pricing.ts` và `shipping.ts`.
3. Lưu qua `src/lib/rfq/store.ts` kèm sự kiện `rfq.created` trong `outbox_events`.
4. Gửi thông báo qua `src/lib/rfq/notify.ts` tới Telegram kèm nút duyệt inline (chỉ whitelist `user_id`, chống trùng `update_id`).

## 2. Tiêu chí nghiệm thu
- `npm test` pass toàn bộ suite.
- Gửi lặp cùng `idempotency_key` không tạo bản ghi hoặc tin nhắn thứ hai.
- Bản preview `.vercel.app` giữ `noindex` và không bắn RFQ thử vào nhóm sản xuất.
