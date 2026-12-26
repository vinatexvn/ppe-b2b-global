# 003 — Đối chiếu SKU và số lượng của báo giá nháp với RFQ gốc

Bổ sung cho mục 4 của `002-outbox-worker-and-telegram-callback.md`.

## 1. Quy tắc
Áp dụng cho `POST` và `PUT /api/internal/rfq/draft-quote`. Code: `src/lib/rfq/quote-match.ts`, gọi từ `saveDraftQuote` trong `src/lib/rfq/draft-quote.ts`.

1. So `draftQuote.lines` với `crm_rfqs.items` của đúng `rfqCode`.
2. Hai bên đều cộng `quantity` theo SKU trước khi so. RFQ tách dòng theo size và màu, còn báo giá không có hai trường này, nên thứ tự và cách tách dòng không ảnh hưởng kết quả.
3. SKU so khớp chính xác, phân biệt hoa thường (chỉ bỏ khoảng trắng hai đầu ở báo giá).
4. Báo giá chỉ được lưu khi hai tập SKU trùng nhau và tổng số lượng từng SKU bằng nhau. Các trường hợp lệch:

| `code` | Ý nghĩa | `requestedQuantity` | `quotedQuantity` |
|---|---|---|---|
| `MISSING_SKU` | RFQ có, báo giá thiếu | số lượng trong RFQ | `0` |
| `UNEXPECTED_SKU` | Báo giá có, RFQ không có | `0` | số lượng trong báo giá |
| `QUANTITY_MISMATCH` | Cùng SKU, lệch tổng số lượng | số lượng trong RFQ | số lượng trong báo giá |

`charges` (cước, bảo hiểm, thuế) không thuộc phạm vi đối chiếu.

## 2. Phản hồi khi lệch
HTTP 422, liệt kê mọi SKU lệch: các SKU của RFQ trước (theo thứ tự trong RFQ), SKU thừa sau. Kiểu dữ liệu: `QuoteLineMismatchV1` trong `contracts/draft-quote.ts`.

```json
{
  "ok": false,
  "error": "items_mismatch",
  "rfqCode": "RFQ-20261223-0A1B2C3D",
  "mismatches": [
    { "code": "QUANTITY_MISMATCH", "sku": "WX-SB-S3-01", "requestedQuantity": 600, "quotedQuantity": 300 }
  ]
}
```

Lỗi định dạng body vẫn là 422 với `error: "invalid_payload"` và `errors`; bên gọi phân biệt bằng `error`.

## 3. Thứ tự kiểm tra
1. Xác thực và kiểm tra body (401, 415, 413, 400, 422 `invalid_payload`), chưa chạm DB.
2. Khóa dòng RFQ bằng `FOR UPDATE`; không có thì 404, đã duyệt hoặc từ chối thì 409.
3. Đối chiếu SKU và số lượng, lệch thì 422 `items_mismatch`.
4. So với báo giá đang lưu (gửi lại y nguyên thì `unchanged: true`), rồi mới ghi.

Bước 3 đứng trước bước 4, nên gửi lại một báo giá lệch đã lưu từ trước khi có quy tắc này cũng bị từ chối.

Khi lệch thì không ghi gì: `draft_quote`, `status`, `updated_at` giữ nguyên, không có sự kiện `quote.drafted`. Báo giá hợp lệ đã lưu trước đó, nếu có, vẫn còn hiệu lực.

Nếu `crm_rfqs.items` trống hoặc sai cấu trúc thì không đối chiếu được: rollback, ghi log và trả 500, không bỏ qua kiểm tra.

## 4. Ngoài phạm vi
- Đối chiếu size và màu, vì hợp đồng báo giá chưa có hai trường này.
- Báo giá một phần hoặc đề xuất SKU thay thế: phải tạo RFQ mới với đúng mặt hàng.
- Rà lại các báo giá đã lưu trước khi có quy tắc này.

## 5. Tiêu chí nghiệm thu
- Thiếu SKU, thừa SKU, lệch số lượng: mỗi trường hợp trả 422 kèm đúng dòng lệch, không có lệnh `UPDATE` hay `INSERT` nào.
- Nhiều dòng cùng SKU ở một trong hai bên, tổng bằng nhau: được lưu.
- `npm test`, `npx tsc --noEmit`, `npm run build` đều pass.
