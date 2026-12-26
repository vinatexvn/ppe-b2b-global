# 002 — Outbox worker và callback duyệt Telegram

## 1. Worker đọc `outbox_events`
Code: `src/lib/rfq/outbox.ts` (`processOutboxBatch`, `outboxChannelsFromEnv`).

1. Đọc các dòng `status='pending'` đã đến hạn (`next_attempt_at <= now()`) theo lô nhỏ (mặc định 10, tối đa 20), khóa bằng `FOR UPDATE SKIP LOCKED`.
2. Lệnh nhận lô tăng `attempts` và giữ chỗ 10 phút rồi commit ngay; không giữ khóa khi gọi mạng. Worker chết giữa chừng thì dòng tự đến hạn lại. `attempts` vì vậy đếm cả lần gửi thành công.
3. Gửi sự kiện `rfq.created` và `quote.drafted` theo một trong hai cách:
   - Có `OUTBOX_N8N_WEBHOOK_URL`: chỉ đẩy tới n8n, ký HMAC bằng `INTERNAL_API_SECRET` (header `x-rfq-signature`, `x-rfq-timestamp`).
   - Không có: `rfq.created` gửi thẳng mọi kênh `RFQ_*` đã cấu hình, tin Telegram chỉ có nút `reject:<rfq_code>` vì chưa có giá. `quote.drafted` chỉ gửi Telegram, kèm tổng tiền và nút duyệt theo phiên bản (mục 4).
4. Thành công mọi kênh: `status='dispatched'`, ghi `dispatched_at`.
5. Có lỗi: ghi `last_error`, thử lại sau 1, 4, 16, 64 phút. Lỗi lần thứ 5 thì chuyển `status='failed'`.
6. `delivered_channels` nhớ kênh đã gửi được, lần thử lại chỉ gửi các kênh còn thiếu.
7. Không có kênh nào được cấu hình, hoặc chạy ở môi trường preview: báo lỗi và không nhận dòng nào.

Gửi theo kiểu ít nhất một lần: worker chết sau khi gửi nhưng trước khi ghi kết quả thì tin có thể lặp. n8n phải chống trùng theo `idempotency_key`.

Worker chỉ nhận loại sự kiện mà có kênh gửi được. Ví dụ chưa cấu hình Telegram hay n8n thì `quote.drafted` giữ `pending`, không bị đánh dấu nhầm là đã gửi. Sự kiện `quote.approved` giữ `pending` cho tới khi có bên tiêu thụ ở ticket sau.

## 2. Chuyển `RFQ_NOTIFY_MODE=outbox`
- Chế độ này tắt toàn bộ gửi trực tiếp trên web, gồm Telegram, email, Zalo và webhook. **Worker hoặc n8n đảm nhiệm luôn email và Zalo**, không chỉ Telegram.
- Khi dùng n8n, luồng n8n phải tự gửi đủ Telegram, email và Zalo. Tin của `quote.drafted` phải hiện tổng tiền và dùng đúng `callback_data` có phiên bản, theo `contracts/quote-drafted.ts`.
- Mỗi bot Telegram chỉ có một webhook. Không dùng Telegram Trigger của n8n trên cùng bot, vì nó ghi đè webhook duyệt.
- Thứ tự bật, để không gửi trùng:
  1. Chạy `infra/migrations/002_outbox_retry.sql`.
  2. Đổi `RFQ_NOTIFY_MODE=outbox` và deploy. Sự kiện mới nằm chờ ở `pending`, không mất.
  3. Đánh dấu `dispatched` cho các sự kiện `rfq.created` tạo trước thời điểm deploy (`DEPLOYED_AT`), vì chế độ `direct` đã báo chúng rồi. Không dùng `now()`: RFQ đến sau khi deploy sẽ mất thông báo. Lệnh mẫu nằm trong `docs/runbooks/monday-domain-cutover.md`, mục 5.
  4. Bật worker (`infra/scripts/run-outbox-worker.mjs`, profile `outbox`).
- Bản preview phải dùng `DATABASE_URL` riêng: sự kiện không ghi nguồn gốc, nên RFQ thử ghi vào DB sản xuất sẽ được worker gửi đi.

## 3. Webhook Telegram
Endpoint: `POST /api/telegram/webhook`. Code: `src/lib/rfq/telegram-callback.ts`.

1. Header `X-Telegram-Bot-Api-Secret-Token` phải khớp `TELEGRAM_WEBHOOK_SECRET`, sai thì trả 401.
2. `telegram_user_id` phải thuộc `TELEGRAM_ALLOWED_USER_IDS` và `chat_id` thuộc `TELEGRAM_ALLOWED_CHAT_IDS`. Danh sách trống là chặn tất cả. Kiểm tra trước khi chạm DB, nên người ngoài whitelist không ghi được dòng nào.
3. Ghi `telegram_updates(update_id)` trong cùng transaction với quyết định. Trùng thì bỏ qua; nếu transaction lỗi thì `update_id` cũng rollback và trả 500 để Telegram gửi lại.
4. Bị từ chối quyền hoặc nút không hợp lệ vẫn trả 200 để Telegram không gửi lại.
5. Bot nhận callback phải là bot đã gửi nút: `RFQ_TELEGRAM_BOT_TOKEN`, nếu trống thì `TELEGRAM_BOT_TOKEN`.

## 4. Báo giá nháp
Endpoint: `POST /api/internal/rfq/draft-quote`, xác thực bằng `INTERNAL_API_SECRET`. Code: `src/lib/rfq/draft-quote.ts`. Hợp đồng: `contracts/draft-quote.ts`.

1. Body gồm `rfqCode` và `draftQuote`: `schemaVersion`, `currency` (USD, EUR, VND), `lines` (`sku`, `quantity`, `unitPrice`), `charges` tùy chọn (cước, bảo hiểm, thuế) và `total`. Số tiền là chuỗi thập phân, không phải số JSON.
2. `priceQuote` trong `src/lib/rfq/pricing.ts` tính `lineTotal` và tổng bằng số nguyên. `total` gửi lên không khớp thì trả 422 kèm tổng đúng, không lưu gì.
3. Trong một transaction có khóa dòng RFQ: lưu `draft_quote`, chuyển `status='quoted_draft'`, chèn `quote.drafted` (`contracts/quote-drafted.ts`, `idempotency_key` là `quote.drafted:<rfq_code>:<version>`).
4. `version` do server cấp: bắt đầu từ 1, tăng 1 mỗi khi nội dung đổi. Gửi lại đúng nội dung cũ thì giữ nguyên phiên bản và không gửi tin mới.
5. RFQ đã duyệt hoặc từ chối thì trả 409.

SKU và số lượng trong báo giá phải khớp RFQ gốc, lệch thì trả 422; xem `003-draft-quote-sku-match.md`.

## 5. Duyệt và từ chối
Code: `src/lib/rfq/decision.ts`. Khóa dòng `crm_rfqs` bằng `FOR UPDATE`, nên hai người cùng bấm thì chỉ người đầu có hiệu lực.

Nút trên tin báo giá: `approve:<rfq_code>:<version>` và `reject:<rfq_code>:<version>`.

| Nút | Điều kiện | Kết quả trong một transaction |
|---|---|---|
| `approve` | `quoted_draft`, phiên bản trùng `draft_quote.version`, SKU và số lượng khớp `crm_rfqs.items` | `crm_rfqs.status='approved'`, tạo `erp_orders` (`draft_order`, `snapshot_quote` chép từ `draft_quote`), chèn `quote.approved` |
| `approve` | chưa có `draft_quote` hợp lệ | Không đổi gì, báo chưa có báo giá, giữ nút |
| `approve` | phiên bản trùng nhưng SKU hoặc số lượng lệch, hoặc không đối chiếu được (`003-draft-quote-sku-match.md`, mục 4) | Không đổi gì, báo lý do, giữ nút |
| `approve`, `reject` | phiên bản khác bản đang lưu, hoặc `approve` không có phiên bản | Không đổi gì, báo dùng tin báo giá mới nhất, gỡ nút của tin cũ |
| `reject` | phiên bản trùng, hoặc nút không có phiên bản (từ tin RFQ mới) | `crm_rfqs.status='rejected'`, không tạo đơn, không chèn sự kiện |
| bất kỳ | đã `approved` hoặc `rejected` | Không đổi gì, báo trạng thái hiện tại, gỡ nút |

- `order_code` suy từ mã RFQ: `RFQ-20261223-0A1B2C3D` thành `SO-20261223-0A1B2C3D`.
- Hợp đồng sự kiện: `contracts/quote-approved.ts`, `idempotency_key` là `quote.approved:<rfq_code>`, có `quoteVersion` là phiên bản đã duyệt. Giá không nằm trong sự kiện, đọc ở `erp_orders.snapshot_quote`.

## 6. Ngoài phạm vi
- Màn hình nhập báo giá nháp (hiện chỉ có endpoint nội bộ).
- Bên tiêu thụ `quote.approved`.

## 7. Tiêu chí nghiệm thu
- `npm test`, `npx tsc --noEmit`, `npm run build` đều pass.
- Hai worker chạy song song không nhận cùng một dòng.
- Gửi lặp cùng `update_id`, hoặc hai người cùng bấm duyệt, chỉ tạo một đơn và một sự kiện `quote.approved`.
- Lỗi ở bất kỳ bước nào khi duyệt thì không còn thay đổi nào trong DB.
- Báo giá đổi sau khi gửi tin thì nút của tin cũ không duyệt được.
- Báo giá có tổng tiền sai không được lưu.
