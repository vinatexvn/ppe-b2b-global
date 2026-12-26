# 002 — Outbox worker và callback duyệt Telegram

## 1. Worker đọc `outbox_events`
Code: `src/lib/rfq/outbox.ts` (`processOutboxBatch`, `outboxChannelsFromEnv`).

1. Đọc các dòng `status='pending'` đã đến hạn (`next_attempt_at <= now()`) theo lô nhỏ (mặc định 10, tối đa 20), khóa bằng `FOR UPDATE SKIP LOCKED`.
2. Lệnh nhận lô tăng `attempts` và giữ chỗ 10 phút rồi commit ngay; không giữ khóa khi gọi mạng. Worker chết giữa chừng thì dòng tự đến hạn lại. `attempts` vì vậy đếm cả lần gửi thành công.
3. Gửi sự kiện `rfq.created` theo một trong hai cách:
   - Có `OUTBOX_N8N_WEBHOOK_URL`: chỉ đẩy tới n8n, ký HMAC bằng `INTERNAL_API_SECRET` (header `x-rfq-signature`, `x-rfq-timestamp`).
   - Không có: gửi thẳng mọi kênh `RFQ_*` đã cấu hình, Telegram kèm nút `approve:<rfq_code>` / `reject:<rfq_code>`.
4. Thành công mọi kênh: `status='dispatched'`, ghi `dispatched_at`.
5. Có lỗi: ghi `last_error`, thử lại sau 1, 4, 16, 64 phút. Lỗi lần thứ 5 thì chuyển `status='failed'`.
6. `delivered_channels` nhớ kênh đã gửi được, lần thử lại chỉ gửi các kênh còn thiếu.
7. Không có kênh nào được cấu hình, hoặc chạy ở môi trường preview: báo lỗi và không nhận dòng nào.

Gửi theo kiểu ít nhất một lần: worker chết sau khi gửi nhưng trước khi ghi kết quả thì tin có thể lặp. n8n phải chống trùng theo `idempotency_key`.

Worker chỉ nhận `rfq.created`. Sự kiện `quote.approved` giữ `pending` cho tới khi có bên tiêu thụ ở ticket sau.

## 2. Chuyển `RFQ_NOTIFY_MODE=outbox`
- Chế độ này tắt toàn bộ gửi trực tiếp trên web, gồm Telegram, email, Zalo và webhook. **Worker hoặc n8n đảm nhiệm luôn email và Zalo**, không chỉ Telegram.
- Khi dùng n8n, luồng n8n phải tự gửi đủ Telegram (kèm nút duyệt đúng định dạng `callback_data`), email và Zalo.
- Mỗi bot Telegram chỉ có một webhook. Không dùng Telegram Trigger của n8n trên cùng bot, vì nó ghi đè webhook duyệt.
- Thứ tự bật, để không gửi trùng:
  1. Chạy `infra/migrations/002_outbox_retry.sql`.
  2. Đổi `RFQ_NOTIFY_MODE=outbox` và deploy. Sự kiện mới nằm chờ ở `pending`, không mất.
  3. Đánh dấu `dispatched` cho các sự kiện `rfq.created` tạo trước lúc deploy, vì chế độ `direct` đã báo chúng rồi.
  4. Bật worker.
- Bản preview phải dùng `DATABASE_URL` riêng: sự kiện không ghi nguồn gốc, nên RFQ thử ghi vào DB sản xuất sẽ được worker gửi đi.

## 3. Webhook Telegram
Endpoint: `POST /api/telegram/webhook`. Code: `src/lib/rfq/telegram-callback.ts`.

1. Header `X-Telegram-Bot-Api-Secret-Token` phải khớp `TELEGRAM_WEBHOOK_SECRET`, sai thì trả 401.
2. `telegram_user_id` phải thuộc `TELEGRAM_ALLOWED_USER_IDS` và `chat_id` thuộc `TELEGRAM_ALLOWED_CHAT_IDS`. Danh sách trống là chặn tất cả. Kiểm tra trước khi chạm DB, nên người ngoài whitelist không ghi được dòng nào.
3. Ghi `telegram_updates(update_id)` trong cùng transaction với quyết định. Trùng thì bỏ qua; nếu transaction lỗi thì `update_id` cũng rollback và trả 500 để Telegram gửi lại.
4. Bị từ chối quyền hoặc nút không hợp lệ vẫn trả 200 để Telegram không gửi lại.
5. Bot nhận callback phải là bot đã gửi nút: `RFQ_TELEGRAM_BOT_TOKEN`, nếu trống thì `TELEGRAM_BOT_TOKEN`.

## 4. Duyệt và từ chối
Code: `src/lib/rfq/decision.ts`. Khóa dòng `crm_rfqs` bằng `FOR UPDATE`, nên hai người cùng bấm thì chỉ người đầu có hiệu lực.

| Nút | Điều kiện | Kết quả trong một transaction |
|---|---|---|
| `approve` | `status='quoted_draft'` và `draft_quote` là object không rỗng | `crm_rfqs.status='approved'`, tạo `erp_orders` (`draft_order`, `snapshot_quote` chép từ `draft_quote`), chèn `quote.approved` |
| `approve` | `new` hoặc chưa có `draft_quote` | Không đổi gì, báo chưa có báo giá, giữ nút để bấm lại sau |
| `reject` | `new` hoặc `quoted_draft` | `crm_rfqs.status='rejected'`, không tạo đơn, không chèn sự kiện |
| bất kỳ | đã `approved` hoặc `rejected` | Không đổi gì, báo trạng thái hiện tại, gỡ nút |

- `order_code` suy từ mã RFQ: `RFQ-20261223-0A1B2C3D` thành `SO-20261223-0A1B2C3D`.
- Hợp đồng sự kiện: `contracts/quote-approved.ts`, `idempotency_key` là `quote.approved:<rfq_code>`. Giá không nằm trong sự kiện, đọc ở `erp_orders.snapshot_quote`.

**Phụ thuộc:** cần một bước nhập báo giá ghi `draft_quote` và chuyển `status='quoted_draft'`. Bước này chưa có, nên hiện mọi lần bấm duyệt đều được trả lời là chưa có báo giá.

## 5. Ngoài phạm vi
- Tiến trình hoặc cron gọi `processOutboxBatch` định kỳ.
- Màn hình hoặc API nhập báo giá nháp.
- Bên tiêu thụ `quote.approved`.

## 6. Tiêu chí nghiệm thu
- `npm test`, `npx tsc --noEmit`, `npm run build` đều pass.
- Hai worker chạy song song không nhận cùng một dòng.
- Gửi lặp cùng `update_id`, hoặc hai người cùng bấm duyệt, chỉ tạo một đơn và một sự kiện `quote.approved`.
- Lỗi ở bất kỳ bước nào khi duyệt thì không còn thay đổi nào trong DB.
