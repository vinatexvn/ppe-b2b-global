# Runbook: chuyển tên miền vinatexvn.com, thứ Hai 28/12/2026

Mục tiêu: đưa `vinatexvn.com` và `www.vinatexvn.com` về web trên Vercel, giữ nguyên email Viettel, áp schema trên Neon, trỏ webhook Telegram về web mới, rồi chuyển thông báo RFQ sang outbox.

Làm đúng thứ tự từ mục 1 đến mục 6. Mục nào chưa đạt thì dừng ở đó, không làm mục sau.

## 1. Kiểm tra trước khi đổi DNS
- [ ] Chụp màn hình toàn bộ bản ghi DNS hiện có trên Viettel IDC để có cái mà quay lại.
- [ ] Trên Vercel, dự án đã thêm cả `vinatexvn.com` và `www.vinatexvn.com`, và giá trị DNS Vercel yêu cầu khớp mục 2.
- [ ] Biến môi trường Production trên Vercel đã có `DATABASE_URL`, `TELEGRAM_WEBHOOK_SECRET`, `TELEGRAM_ALLOWED_USER_IDS`, `TELEGRAM_ALLOWED_CHAT_IDS`, token bot, và `RFQ_NOTIFY_MODE=direct`.
- [ ] `DATABASE_URL` Production trên Vercel trỏ tới Neon, đúng branch và database `neondb` đã áp schema ở mục 3. Chuỗi có `-pooler` vẫn dùng được. Sửa biến xong phải deploy lại.
- [ ] Hỏi bên quản lý web cũ xem máy `27.0.14.98` có gửi email dưới tên `@vinatexvn.com` không (xem cảnh báo SPF ở mục 2).

## 2. Đổi DNS trên Viettel IDC
Chỉ đổi đúng 2 bản ghi:

| Loại | Tên | Giá trị cũ (tra ngày 26/12/2026) | Giá trị mới |
|---|---|---|---|
| A | `@` | `27.0.14.98` | `216.198.79.1` |
| CNAME | `www` | `vinatexvn.com.` | `23493eaff23dc8b6.vercel-dns-017.com.` |

- [ ] **Sửa** bản ghi đang có, không thêm bản ghi thứ hai cùng tên. `@` chỉ còn một bản ghi A.
- [ ] Không đổi nameserver.

### Bản ghi email phải giữ nguyên
Tra DNS công khai ngày 26/12/2026:

| Loại | Tên | Giá trị |
|---|---|---|
| MX | `@` | `10 mx.viettelidc.com.vn.` |
| TXT (SPF) | `@` | `v=spf1 ip4:103.1.208.0/24 a mx -all` |
| CNAME | `mail` | `hl-mail25.viettelidc.com.vn.` |
| CNAME | `webmail` | `hl-mail25.viettelidc.com.vn.` |

- [ ] Giữ nguyên cả mọi bản ghi MX, TXT khác có trong trang quản trị, nhất là DKIM (`<selector>._domainkey`). Tra từ bên ngoài không liệt kê hết được, nên bảng trên có thể chưa đủ. Hiện không thấy bản ghi `_dmarc`.

**Cảnh báo SPF:** cơ chế `a` trong SPF cho phép IP của bản ghi A gửi thư. Sau khi đổi, `27.0.14.98` không còn được phép, và `-all` khiến thư từ máy đó dễ bị từ chối. Email gửi qua máy chủ Viettel trong dải `103.1.208.0/24` không bị ảnh hưởng. Nếu máy cũ vẫn phải gửi thư, cần quyết định riêng việc thêm `ip4:27.0.14.98` vào SPF trước khi đổi.

### Xác nhận
TTL hiện là 360 giây; chờ khoảng 10 phút rồi chạy:

```bash
dig +short vinatexvn.com A          # 216.198.79.1
dig +short www.vinatexvn.com CNAME  # 23493eaff23dc8b6.vercel-dns-017.com.
dig +short vinatexvn.com MX         # 10 mx.viettelidc.com.vn.
dig +short vinatexvn.com TXT        # còn nguyên dòng v=spf1

curl -sSI https://www.vinatexvn.com/ | head -n 1        # 200
curl -sSI https://vinatexvn.com/ | grep -iE '^(HTTP|location)'  # 308 về https://www.vinatexvn.com/
```

- [ ] Vercel báo cả hai tên miền hợp lệ và đã cấp chứng chỉ HTTPS.
- [ ] Gửi thử một email vào và một email ra bằng hộp thư `@vinatexvn.com`.

## 3. Áp schema trên Neon
Đã áp `001_init_core.sql` và `002_outbox_retry.sql` lên Neon, database `neondb`, ngày 26/12/2026. Không cần chạy lại; chỉ kiểm tra. DB nghiệp vụ (`crm_*`, `erp_*`, `outbox_events`, `telegram_updates`) nằm trên Neon; PostgreSQL trong `infra/docker-compose.yml` chỉ phục vụ n8n.

**Không dùng `infra/scripts/apply-migrations.sh` cho Neon:** script đó áp schema vào PostgreSQL trên VPS.

Mở Neon Console → **SQL Editor**, chọn đúng branch và database mà `DATABASE_URL` Production đang trỏ tới, rồi chạy:

```sql
SELECT table_name, count(*) AS so_cot
FROM information_schema.columns
WHERE table_schema = 'public'
  AND table_name IN ('crm_rfqs', 'erp_orders', 'outbox_events', 'telegram_updates')
GROUP BY table_name ORDER BY table_name;
```

- [ ] Kết quả: `crm_rfqs` 15, `erp_orders` 8, `outbox_events` 11, `telegram_updates` 5.

Thiếu bảng thì đang mở nhầm branch hoặc database, hoặc chưa áp schema ở đó. Khi chắc chắn đúng nơi, dán và chạy lần lượt hai file trong `infra/migrations/` (001 trước, 002 sau).

## 4. Trỏ webhook Telegram
URL phải là `https://www.vinatexvn.com/api/telegram/webhook`. **Không dùng tên miền gốc**: Vercel trả 308 từ `vinatexvn.com` sang `www`, còn Telegram không đi theo redirect nên nút duyệt sẽ không hoạt động.

Kiểm tra endpoint trước:

```bash
curl -sS -o /dev/null -w '%{http_code}\n' -X POST https://www.vinatexvn.com/api/telegram/webhook
```

- [ ] Kết quả là `401` (đúng, vì chưa gửi secret). `503` là Vercel thiếu `DATABASE_URL` hoặc `TELEGRAM_WEBHOOK_SECRET`; `308` là sai tên miền.

Nhập token và secret bằng `read -rs` để không lưu vào lịch sử shell. Dùng đúng bot gửi nút duyệt: `RFQ_TELEGRAM_BOT_TOKEN`, nếu trống thì `TELEGRAM_BOT_TOKEN`. Secret phải trùng `TELEGRAM_WEBHOOK_SECRET` trên Vercel.

```bash
read -rsp 'Bot token: ' BOT_TOKEN; echo
read -rsp 'Webhook secret: ' WEBHOOK_SECRET; echo

curl -sS "https://api.telegram.org/bot${BOT_TOKEN}/setWebhook" \
  --data-urlencode 'url=https://www.vinatexvn.com/api/telegram/webhook' \
  --data-urlencode "secret_token=${WEBHOOK_SECRET}" \
  --data-urlencode 'allowed_updates=["callback_query"]'; echo

curl -sS "https://api.telegram.org/bot${BOT_TOKEN}/getWebhookInfo"; echo

unset BOT_TOKEN WEBHOOK_SECRET
```

- [ ] `setWebhook` trả `"ok":true`.
- [ ] `getWebhookInfo` có `url` đúng địa chỉ `www` ở trên và không có `last_error_message` mới.
- [ ] Không bật Telegram Trigger của n8n trên cùng bot, vì nó ghi đè webhook này.

## 5. Chuyển thông báo RFQ sang outbox
Bắt buộc đổi `RFQ_NOTIFY_MODE=outbox` **trước**, bật `--profile outbox` **sau**. Làm ngược lại thì web và worker cùng gửi, tin Telegram bị trùng.

1. [ ] Trên VPS: cập nhật repo, rồi chạy `npm ci --omit=dev` ở thư mục gốc. Trong `.env` cấu hình:
   - `DATABASE_URL`: chuỗi kết nối Neon, cùng branch và database với Production trên Vercel, đặt trong dấu nháy đơn. Để trống `OUTBOX_DATABASE_URL`, vì biến này được ưu tiên hơn.
   - Kênh gửi: `OUTBOX_N8N_WEBHOOK_URL` và `INTERNAL_API_SECRET`, hoặc các kênh gửi thẳng gồm `RFQ_TELEGRAM_CHAT_ID`, token bot và kênh `RFQ_*` khác đang dùng. Worker phải thay web gửi cả email và Zalo.
2. [ ] Trên Vercel (Production): đặt `RFQ_NOTIFY_MODE=outbox` rồi **deploy lại**; chỉ sửa biến thì bản đang chạy chưa đổi. Ghi lại thời điểm bản mới bắt đầu nhận request, kèm múi giờ.
3. [ ] Kiểm tra log Vercel sau RFQ đầu tiên, không có cảnh báo `rfq: RFQ_NOTIFY_MODE=outbox needs DATABASE_URL; using "direct"`. Có cảnh báo này thì dừng, chưa bật worker.
4. [ ] Trên Neon (**SQL Editor**, đúng branch và database như mục 3): đánh dấu các RFQ cũ đã được báo ở chế độ `direct`. Thay `SUA_THOI_DIEM_DEPLOY` bằng thời điểm ở bước 2, ví dụ `2026-12-28 09:30:00+07`; quên thay thì câu lệnh báo lỗi và không đổi gì. Không dùng `now()` làm mốc, vì RFQ đến sau khi deploy sẽ mất thông báo.

   ```sql
   UPDATE outbox_events SET status = 'dispatched', dispatched_at = now()
   WHERE event_type = 'rfq.created' AND status = 'pending'
     AND created_at < 'SUA_THOI_DIEM_DEPLOY'::timestamptz
   RETURNING idempotency_key, created_at;
   ```

   Kết quả chỉ được gồm RFQ tạo trước lúc deploy. Không có dòng nào cũng đúng nếu chưa có RFQ cũ.

5. [ ] Trên VPS: chạy thử một lô để kiểm tra kết nối Neon. Lệnh này gửi thật các RFQ đang chờ, nên chỉ chạy sau bước 4.

   ```bash
   docker compose -f infra/docker-compose.yml --env-file .env run --rm outbox-worker \
     node --experimental-strip-types infra/scripts/run-outbox-worker.mjs --once
   ```

   Đạt khi log có `outbox: worker started` kèm đủ các kênh mong đợi và **không** có `outbox: fatal error`. Riêng dòng `worker started` chưa chứng minh đã kết nối được DB.

6. [ ] Trên VPS: bật worker và xem log.

   ```bash
   docker compose -f infra/docker-compose.yml --env-file .env --profile outbox up -d outbox-worker
   docker compose -f infra/docker-compose.yml --env-file .env --profile outbox logs --tail=50 outbox-worker
   ```

   Log không được có `outbox: batch cycle failed`.

**Chi phí Neon:** worker hỏi DB mỗi 5 giây nên compute của Neon không tự ngủ. Kiểm tra hạn mức giờ compute của gói đang dùng. Tăng `OUTBOX_POLL_INTERVAL_MS` chỉ giúp compute ngủ khi khoảng chờ dài hơn thời gian tự ngủ của Neon, đổi lại thông báo đến chậm hơn.

## 6. Nghiệm thu
- [ ] Gửi một RFQ thử trên `https://www.vinatexvn.com`: mỗi kênh nhận đúng **một** tin.
- [ ] Trên Neon, dòng mới nhất của `SELECT idempotency_key, status, last_error FROM outbox_events WHERE event_type = 'rfq.created' ORDER BY created_at DESC LIMIT 5;` là RFQ thử và có `status = 'dispatched'`. Không thấy RFQ thử thì Vercel đang ghi vào DB khác; còn `pending` thì worker chưa đọc đúng DB này hoặc gửi lỗi (xem `last_error`).
- [ ] Bấm nút từ chối trên tin Telegram của RFQ thử: bot trả lời, trạng thái RFQ đổi thành `rejected`.
- [ ] Chạy lại `getWebhookInfo`: không có lỗi mới, `pending_update_count` về 0.

## 7. Quay lại khi có sự cố
- **Web lỗi:** trả A `@` về `27.0.14.98` và CNAME `www` về `vinatexvn.com.`. Webhook Telegram sẽ ngừng hoạt động cho tới khi `www` trỏ lại Vercel.
- **Thông báo lỗi:** dừng worker trước, rồi đặt `RFQ_NOTIFY_MODE=direct` trên Vercel và deploy lại.

  ```bash
  docker compose -f infra/docker-compose.yml --env-file .env --profile outbox stop outbox-worker
  ```

  RFQ đến trong khoảng giữa hai bước nằm ở `outbox_events` với `status='pending'` và chưa được báo; phải tự kiểm tra và báo tay. Trước khi bật lại worker, làm lại mục 5 từ bước 2.
- **Schema:** không cần hoàn tác, hai migration chỉ thêm bảng và cột.
