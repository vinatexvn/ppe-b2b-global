/**
 * POST /api/b2b-lead request handler with injected store & clock for deterministic unit testing.
 */
import { randomBytes } from "node:crypto";
import type { FieldError } from "@/lib/rfq/validate";
import type { B2bLeadRecord, B2bLeadStore } from "./store";
import { parseB2bLead, type B2bLeadInquiryType } from "./validate";

export const MAX_LEAD_BODY_BYTES = 24 * 1024;

const NO_STORE = { "Cache-Control": "no-store" } as const;

const ROUTING_BY_TYPE: Record<
  B2bLeadInquiryType,
  { readonly desk: string; readonly slaNote: string }
> = {
  protective_fabrics: {
    desk: "TH Textile — Bàn Thương Mại Vải & Dữ Liệu Mã TH-",
    slaNote:
      "Yêu cầu báo giá vải theo mét đã được ghi nhận (không áp MOQ, phân bậc T1/T2/T3). Bộ phận Thương mại vải phản hồi tồn kho theo màu và phiếu báo giá có hiệu lực trong 24 giờ làm việc.",
  },
  garment_manufacturing: {
    desk: "VTGS × WORKX® — Bàn Gia Công May Mặc & Đồng Phục B2B Quận 12",
    slaNote:
      "Yêu cầu đặt may đồng phục / gia công đã được chuyển tới Quản lý đơn hàng và Kế hoạch sản xuất để xác nhận năng lực chuyền, thời gian ra mẫu và gửi báo giá trong 24 giờ làm việc.",
  },
  safety_equipment: {
    desk: "WORKX® — Bàn Thiết Bị An Toàn Lao Động & Chứng Từ Nghiệm Thu",
    slaNote:
      "Yêu cầu báo giá thiết bị an toàn đã được ghi nhận kèm đối chiếu hồ sơ thử nghiệm theo đúng model. Kinh doanh B2B sẽ gửi báo giá chính thức trong 24 giờ làm việc.",
  },
  consolidated_bundle: {
    desk: "WORKX® × TH Textile — Đầu Mối Báo Giá Gộp Một Bộ Chứng Từ",
    slaNote:
      "Danh sách gộp nhiều mảng đã được chuyển về một đầu mối phụ trách chính duy nhất để tổng hợp thành 01 báo giá gộp và 01 bộ chứng từ GTGT 8% trong 24 giờ làm việc (không tách hai báo giá rời).",
  },
  swatch_and_dossier: {
    desk: "TH Textile × VTGS – WORKX® — Bàn Cấp Thẻ Mẫu Vải & Hồ Sơ Đánh Giá NCC",
    slaNote:
      "Đăng ký nhận thẻ mẫu vải TH- kèm bảng thông số đã kiểm duyệt và Hồ sơ năng lực xưởng Quận 12 đã được ghi nhận. Bộ phận phụ trách sẽ liên hệ xác nhận địa chỉ gửi mẫu trong 02 – 04 giờ làm việc.",
  },
};

export function generateLeadReference(now: Date): string {
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, "0");
  const d = String(now.getUTCDate()).padStart(2, "0");
  const suffix = randomBytes(3).toString("hex").toUpperCase();
  return `WX-${y}${m}${d}-${suffix}`;
}

export interface B2bLeadHandlerDeps {
  readonly store: B2bLeadStore;
  readonly now?: () => Date;
  readonly newReference?: (now: Date) => string;
  readonly log?: (message: string, detail?: unknown) => void;
}

function errorResponse(status: number, message: string, errors?: readonly FieldError[]): Response {
  return Response.json(
    { error: message, ...(errors && { errors }) },
    { status, headers: NO_STORE },
  );
}

export function createB2bLeadHandler(
  deps: B2bLeadHandlerDeps,
): (request: Request) => Promise<Response> {
  const now = deps.now ?? (() => new Date());
  const newReference = deps.newReference ?? generateLeadReference;
  const log = deps.log ?? ((m, d) => console.error(m, d));

  return async function handle(request: Request): Promise<Response> {
    const contentType = request.headers.get("content-type") ?? "";
    if (!contentType.toLowerCase().startsWith("application/json")) {
      return errorResponse(415, "Content-Type phải là application/json.");
    }

    const declaredLen = Number(request.headers.get("content-length") ?? "0");
    if (declaredLen > MAX_LEAD_BODY_BYTES) {
      return errorResponse(413, "Dữ liệu gửi lên vượt quá kích thước cho phép.");
    }

    const raw = await request.text();
    if (new TextEncoder().encode(raw).length > MAX_LEAD_BODY_BYTES) {
      return errorResponse(413, "Dữ liệu gửi lên vượt quá kích thước cho phép.");
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return errorResponse(400, "Nội dung gửi lên không phải JSON hợp lệ.");
    }

    const parsed = parseB2bLead(body);
    if (!parsed.ok) {
      return errorResponse(422, "Vui lòng kiểm tra lại các trường thông tin.", parsed.errors);
    }

    const received = now();
    const routing = ROUTING_BY_TYPE[parsed.value.inquiryType];
    const record: B2bLeadRecord = {
      schemaVersion: 1,
      reference: newReference(received),
      receivedAt: received.toISOString(),
      routingDesk: routing.desk,
      input: parsed.value,
    };

    try {
      await deps.store.append(record);
    } catch (e) {
      log("b2b-lead: failed to persist record", e);
      return errorResponse(
        503,
        "Hệ thống tạm thời chưa ghi nhận được yêu cầu. Vui lòng thử lại hoặc liên hệ Zalo 0919 733 663.",
      );
    }

    return Response.json(
      {
        reference: record.reference,
        receivedAt: record.receivedAt,
        inquiryType: record.input.inquiryType,
        routingDesk: record.routingDesk,
        ...(record.input.inquiryType === "protective_fabrics" && {
          fabricTier: record.input.fabricTier,
        }),
        note: routing.slaNote,
      },
      { status: 201, headers: NO_STORE },
    );
  };
}
