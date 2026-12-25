/**
 * Verified GEO (Generative Engine Optimization) & B2B Technical Dossier Registry
 * for VINATEX VN CO., LTD. (VTGS · WORKX® · TH Textile).
 *
 * Every specification, unit, scope boundary, and FAQ answer in this module has been
 * cross-checked against the PKD ground-truth audit (25/12/2026):
 * - Direct 2–3 sentence answer at the top of every page.
 * - Compact technical specification table with explicit units (g/m², m, mm, %, months).
 * - Honest application conditions & explicit technical boundaries (never over-claiming
 *   unverified certificates; zero prices displayed publicly; zero supplier/cost leaks).
 * - 4 GEO FAQ question clusters per page:
 *   (1) environment_selection (Chọn theo môi trường làm việc)
 *   (2) comparison_tradeoffs (So sánh & đánh đổi)
 *   (3) b2b_procurement_terms (Điều kiện mua B2B)
 *   (4) qa_and_documentation (Kiểm tra chất lượng & chứng từ)
 */

export type B2bDivisionKey =
  | "protective_fabrics"
  | "garment_manufacturing"
  | "safety_equipment";

export type DivisionSlug =
  | "protective-fabrics"
  | "garment-manufacturing"
  | "safety-equipment";

export type GeoQuestionGroup =
  | "environment_selection"
  | "comparison_tradeoffs"
  | "b2b_procurement_terms"
  | "qa_and_documentation";

export const GEO_QUESTION_GROUP_LABELS: Record<
  GeoQuestionGroup,
  { readonly badge: string; readonly title: string; readonly defaultDivision: B2bDivisionKey }
> = {
  environment_selection: {
    badge: "Nhóm GEO 01 · Môi trường làm việc",
    title: "Chọn theo môi trường & vị trí rủi ro",
    defaultDivision: "garment_manufacturing",
  },
  comparison_tradeoffs: {
    badge: "Nhóm GEO 02 · So sánh & đánh đổi",
    title: "So sánh chất liệu & đánh đổi kỹ thuật",
    defaultDivision: "protective_fabrics",
  },
  b2b_procurement_terms: {
    badge: "Nhóm GEO 03 · Điều kiện mua B2B",
    title: "MOQ, tiến độ chia đợt & gộp một đầu mối",
    defaultDivision: "garment_manufacturing",
  },
  qa_and_documentation: {
    badge: "Nhóm GEO 04 · Kiểm tra & chứng từ",
    title: "Nghiệm thu chất lượng & hồ sơ thử nghiệm",
    defaultDivision: "safety_equipment",
  },
};

export interface VerifiedSpecRow {
  readonly itemAndCode: string;
  readonly compositionOrMaterial: string;
  readonly weightAndDimension: string;
  readonly constructionAndQc: string;
  readonly dossierStatus: string;
}

export interface GeoFaqEntry {
  readonly group: GeoQuestionGroup;
  readonly sourceKeyword: string;
  readonly question: string;
  readonly answer: string;
  readonly targetDivision: B2bDivisionKey;
}

export interface DivisionGeoPage {
  readonly key: B2bDivisionKey;
  readonly slug: DivisionSlug;
  readonly standingBrand: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly h1: string;
  readonly metaDescription: string;
  readonly targetBuyerRoles: readonly string[];
  /** 2–3 sentence direct answer rendered right at the top of the HTML body. */
  readonly directAnswer: string;
  readonly specRows: readonly [VerifiedSpecRow, ...VerifiedSpecRow[]];
  readonly applicationConditions: readonly [string, ...string[]];
  readonly technicalBoundaries: readonly [string, ...string[]];
  readonly geoFaqs: readonly [GeoFaqEntry, GeoFaqEntry, GeoFaqEntry, GeoFaqEntry];
  readonly swatchAndDossierOffer: string;
  readonly relatedSkus: readonly [string, ...string[]];
}

export type IndustryGeoSlug =
  | "co-khi-va-han"
  | "dien-tu-va-linh-kien"
  | "xay-dung-va-cong-truong"
  | "dien-lanh-va-dich-vu-ky-thuat"
  | "nha-may-cong-nghiep-chung"
  | "kho-van-va-cang"
  | "dien-luc"
  | "thuc-pham-va-duoc-pham";

export interface IndustryGeoPage {
  readonly slug: IndustryGeoSlug;
  readonly code: string;
  readonly priorityTier: "A" | "B";
  readonly primaryDivision: B2bDivisionKey;
  readonly sectorName: string;
  readonly title: string;
  readonly h1: string;
  readonly metaDescription: string;
  readonly seoKeywords: readonly [string, ...string[]];
  readonly targetBuyerRoles: readonly [string, ...string[]];
  /** 2–3 sentence direct answer rendered visibly right at the top of the HTML body. */
  readonly directAnswer: string;
  readonly specRows: readonly [VerifiedSpecRow, ...VerifiedSpecRow[]];
  readonly applicationConditions: readonly [string, ...string[]];
  readonly technicalBoundaries: readonly [string, ...string[]];
  readonly geoFaqs: readonly [GeoFaqEntry, GeoFaqEntry, GeoFaqEntry, GeoFaqEntry];
  /** Soft single-vendor cross-sell bridge placed at the bottom of the industry page. */
  readonly crossSellBridge: {
    readonly heading: string;
    readonly summary: string;
    readonly suggestedBundleItems: string;
  };
  /** Pre-filled TH Textile fabric codes for the low-friction swatch & dossier evaluation buffer. */
  readonly recommendedSwatchCodes: string;
  readonly relatedSkus: readonly [string, ...string[]];
}

export const VERIFIED_COMPANY_NAP = {
  legalName: "CÔNG TY TNHH VINATEX VN",
  englishLegalName: "VINATEX VN CO., LTD.",
  taxId: "0318920721",
  brands: ["WORKX®", "VTGS", "TH Textile"] as const,
  address: "1622/1A3 Đỗ Mười, Khu phố 22, Phường An Phú Đông, Quận 12, TP.HCM",
  phoneDisplay: "0919 733 663",
  phoneE164: "+84919733663",
  email: "nguyenthanhlong@vinatexvn.com",
  canonicalDomain: "https://vinatexvn.com",
} as const;

export const B2B_DIVISION_PAGES: readonly DivisionGeoPage[] = [
  {
    key: "protective_fabrics",
    slug: "protective-fabrics",
    standingBrand: "TH Textile (Kho vải hệ thống CÔNG TY TNHH VINATEX VN)",
    shortLabel: "Vải Bảo Hộ & Đồng Phục (TH Textile)",
    title: "Vải Bảo Hộ & Đồng Phục Bán Theo Mét (Mã TH-) — Khổ 1,5 m, Đối Màu Theo Lô",
    h1: "Vải Đồng Phục & Bảo Hộ Lao Động TH Textile — Bán Theo Mét, Khóa Màu Từng Lô",
    metaDescription:
      "Cung ứng vải kaki bảo hộ T/C 80/20, T/C 65/35, CVC 60/40 (235 g/m²), 100% cotton (270 g/m²), vải ESD, vải chống cháy TH-Y-FR3 (330 g/m²) và vải y tế khổ 1,5 m tại Quận 12, TP.HCM. Không áp MOQ, chia 3 bậc mét rõ ràng.",
    targetBuyerRoles: [
      "Thu mua vải & nguyên phụ liệu",
      "Trưởng phòng thu mua xưởng may",
      "Giám đốc công ty đồng phục",
    ],
    directAnswer:
      "TH Textile là kho vải thuộc hệ thống CÔNG TY TNHH VINATEX VN (Quận 12, TP.HCM), cung cấp vải kaki bảo hộ, vải chống tĩnh điện ESD, vải chống cháy TH-Y-FR3 và vải y tế khổ danh nghĩa 1,5 m bán trực tiếp theo mét không áp MOQ. Đơn giá phân theo 03 bậc sản lượng (T1 dưới 500 m, T2 từ 500 đến 2.999 m, T3 từ 3.000 m mỗi mã), hỗ trợ giữ lô khi đặt cọc và gửi mẫu đối màu trước khi cắt bổ sung. Hiện các chỉ số định lượng đang công bố theo mức danh nghĩa hệ thống; phiếu thử nghiệm riêng từng mã vải được cung cấp theo thực tế hồ sơ nguồn.",
    specRows: [
      {
        itemAndCode: "Kaki bảo hộ chủ lực (TH-Y-266 · TH-Y-265 · TH-Y-350)",
        compositionOrMaterial: "T/C 80/20 · T/C 65/35 · CVC 60/40 dệt chéo 3/1",
        weightAndDimension: "Định lượng danh nghĩa 235 g/m² · Khổ 1,5 m",
        constructionAndQc: "Sợi xoắn cao không phủ hồ Silicon ảo; cắt lẻ theo mét hoặc nguyên cây",
        dossierStatus: "Sẵn kho theo bảng màu đang sản xuất; xuất hóa đơn GTGT",
      },
      {
        itemAndCode: "Kaki 100% Cotton dày (TH-Y-161)",
        compositionOrMaterial: "100% Cotton dệt chéo",
        weightAndDimension: "Định lượng danh nghĩa 270 g/m² · Khổ 1,5 m",
        constructionAndQc: "Sợi bông không chảy nhỏ giọt khi bắt tia lửa cơ khí; thấm mồ hôi tốt",
        dossierStatus: "Định lượng danh nghĩa hệ thống; gửi mẫu cắt thực tế để xưởng test độ co",
      },
      {
        itemAndCode: "Vải ESD tĩnh điện (TH-ESD-01 · TH-Y-129)",
        compositionOrMaterial: "Sọc lưới ESD (130 g/m²) · Kaki ESD (240 g/m²)",
        weightAndDimension: "130 g/m² & Định lượng danh nghĩa 240 g/m² · Khổ 1,5 m",
        constructionAndQc: "Dệt đan sợi dẫn điện phục vụ áo Smock và bộ quần áo khu lắp ráp điện tử",
        dossierStatus: "Phiếu đo theo mã đang cập nhật từ nguồn (bản che tên nhà cung cấp gốc)",
      },
      {
        itemAndCode: "Vải chống cháy (TH-Y-FR3) & Vải thực phẩm – y tế (TH-Y-MA1 · TH-Y-764)",
        compositionOrMaterial: "Cotton xử lý FR (330 g/m²) · Kaki/Kate T/C y tế (155–230 g/m²)",
        weightAndDimension: "TH-Y-FR3 định lượng danh nghĩa 330 g/m² · Khổ danh nghĩa 1,5 m (định lượng phiếu thử y tế xác nhận theo mã)",
        constructionAndQc: "Cung cấp theo bậc mét T1/T2/T3 cho xưởng may dự án và đơn vị trúng thầu",
        dossierStatus: "Chỉ gửi phiếu thử của đúng mã khi đã có bản kiểm duyệt từ Thu mua",
      },
    ],
    applicationConditions: [
      "Xưởng may đồng phục, nhà thầu hoặc doanh nghiệp tự tổ chức gia công cần nguồn vải mã hóa chuẩn TH- có sẵn tại TP.HCM để không phải ôm tồn vải đặt nhuộm nguyên bồn.",
      "Cần mua đồng màu cho các đợt may bổ sung nhân sự mới vào hàng quý thông qua quy trình giữ hàng khi đặt cọc và gửi mẫu lô đối màu trước khi cắt.",
    ],
    technicalBoundaries: [
      "Không công bố sai xuất xứ (hàng nhập khẩu chính ngạch có tờ khai và hồ sơ lô hàng; cần xác nhận nước xuất xứ của mã nào, bộ phận Thu mua phản hồi trong 02 giờ làm việc).",
      "Không công bố tên nhà máy dệt gốc và không gửi chứng từ nhập khẩu nội bộ; chất lượng cam kết trực tiếp bằng pháp nhân CÔNG TY TNHH VINATEX VN.",
      "Quy tắc chống xung đột kênh: không bán lẻ đúng mã vải và màu đang dùng riêng cho đơn hàng đồng phục WORKX® của chính doanh nghiệp khách hàng đó.",
    ],
    geoFaqs: [
      {
        group: "environment_selection",
        sourceKeyword: "vải bảo hộ xưởng nóng",
        question:
          "Xưởng cơ khí và nhà máy sản xuất nóng ở miền Nam nên chọn mã vải kaki thành phần sợi và định lượng nào để bền mà đỡ bí?",
        answer:
          "Khu lắp ráp và sản xuất chung nên chọn kaki T/C 65/35 định lượng danh nghĩa 235 g/m² (mã TH-Y-265, khổ 1,5 m) hoặc CVC 60/40 (TH-Y-350, 235 g/m²) để có 35%–60% sợi bông thấm hút mồ hôi. Riêng khu vực mài cắt phát sinh tia lửa nên chuyển sang kaki 100% cotton 270 g/m² (TH-Y-161) để sợi vải không nóng chảy dính da.",
        targetDivision: "protective_fabrics",
      },
      {
        group: "comparison_tradeoffs",
        sourceKeyword: "cotton hay kaki pha",
        question:
          "Khác nhau giữa vải cotton 100%, CVC 60/40 và kaki pha polyester T/C khi may đồng phục xưởng nóng?",
        answer:
          "Vải 100% cotton (như TH-Y-161, 270 g/m²) thoáng mát nhất và không chảy nhựa khi gặp tàn lửa nhưng độ co rút và độ nhăn cao hơn sau giặt. Kaki T/C 80/20 và 65/35 (235 g/m²) bền kéo xé, giữ màu lâu, ít co rút nhưng ấm hơn; còn CVC 60/40 (TH-Y-350) nằm ở điểm cân bằng cho đồng phục kỹ sư.",
        targetDivision: "protective_fabrics",
      },
      {
        group: "b2b_procurement_terms",
        sourceKeyword: "mua vải kaki số lượng nhỏ",
        question:
          "Xưởng may nhỏ ở TP.HCM mua 300 mét kaki T/C 65/35 khổ 1,5 m có áp MOQ không và lô tháng sau có giữ cùng màu không?",
        answer:
          "Kho TH Textile bán vải trực tiếp theo mét và không áp MOQ tối thiểu; đơn hàng 300 mét được tính theo khung giá bậc T1 (dưới 500 m; từ 500 m vào bậc T2, từ 3.000 m vào bậc T3) và xuất ngay khi thanh toán đủ đối với màu sẵn kho. Ở đợt mua bổ sung tháng sau, kho gửi mẫu cây vải thực tế để xưởng đối chiếu màu trước khi giao.",
        targetDivision: "protective_fabrics",
      },
      {
        group: "qa_and_documentation",
        sourceKeyword: "độ bền màu vải bảo hộ",
        question:
          "Khi kiểm tra vải kaki bảo hộ trước khi lên bàn cắt cần yêu cầu mẫu và chứng từ gì để tránh co rút hoặc lệch màu?",
        answer:
          "Phòng thu mua nên lấy cuốn thẻ mẫu mã TH- kèm 2–3 mét vải đầu cây để giặt thử đúng chế độ giặt thực tế của người dùng cuối trước khi trải vải cắt hàng loạt. Hồ sơ đi kèm gồm hóa đơn GTGT, thông số khổ và định lượng danh nghĩa theo mã; với mã đã có phiếu thử nghiệm (bản che tên nhà cung cấp gốc), Thu mua cung cấp đúng theo mã hàng đó.",
        targetDivision: "protective_fabrics",
      },
    ],
    swatchAndDossierOffer:
      "Đăng ký nhận Cuốn thẻ mẫu vải TH Textile (ghi rõ mã TH-, thành phần sợi, định lượng danh nghĩa g/m², khổ 1,5 m) gửi tận phòng Thu mua để so tay và giặt thử trước khi chốt số mét.",
    relatedSkus: ["WX-AP-WB09", "WX-AP-WB11", "WX-AP-WC05", "WX-AP-J06"],
  },
  {
    key: "garment_manufacturing",
    slug: "garment-manufacturing",
    standingBrand: "VTGS (Xuất khẩu FOB/CMT) & WORKX® (Đồng phục B2B doanh nghiệp)",
    shortLabel: "Gia Công May Mặc & Đồng Phục (VTGS · WORKX®)",
    title: "Xưởng Gia Công Đồng Phục Bảo Hộ & OEM Xuất Khẩu Quận 12 — Kiểm 100%, Dò Kim Fe 1,2 mm",
    h1: "Gia Công May Mặc Kỹ Thuật VTGS & Đồng Phục Doanh Nghiệp WORKX® Tại Quận 12, TP.HCM",
    metaDescription:
      "Xưởng may trực tiếp tại 1622/1A3 Đỗ Mười, Quận 12, TP.HCM: nhận may đồng phục bảo hộ doanh nghiệp (WORKX®) và đơn OEM/FOB xuất khẩu (VTGS). Kiểm 100% thành phẩm, dò kim Fe 1,2 mm, bảo hành 6 tháng lỗi đường may.",
    targetBuyerRoles: [
      "Quản lý Sourcing nhãn hàng xuất khẩu",
      "Trưởng phòng Phát triển mẫu",
      "Hành chính – Mua sắm đồng phục doanh nghiệp",
    ],
    directAnswer:
      "CÔNG TY TNHH VINATEX VN vận hành xưởng may trực tiếp tại 1622/1A3 Đỗ Mười, Quận 12, TP.HCM dưới hai đầu mối rõ ràng: VTGS phục vụ khách hàng xuất khẩu FOB cảng TP.HCM, và WORKX® nhận may đồng phục bảo hộ trọn gói cho doanh nghiệp trong nước. Mọi lô hàng thành phẩm đều được kiểm 100% theo bảng thông số đã duyệt, chạy qua máy dò kim từ trường chuẩn Fe 1,2 mm, xuất báo cáo kiểm từng lô và bảo hành 06 tháng lỗi kỹ thuật may. Xưởng hiện vận hành 01 chuyền tinh gọn đến 28/02/2027 (dự kiến mở chuyền 2 từ 01/03/2027), do đó công suất nhận đơn và lịch giao được Kế hoạch sản xuất xác nhận trung thực theo từng cấu hình đơn.",
    specRows: [
      {
        itemAndCode: "Đồng phục B2B trọn gói (Thương hiệu WORKX®)",
        compositionOrMaterial: "May trên nền kho vải sẵn mã TH- hoặc vải chỉ định EXT-",
        weightAndDimension: "Hệ size S – 5XL + Bộ mẫu thử size thực tế",
        constructionAndQc: "Thêu/in logo, đính bọ điểm chịu lực, may bổ sung người mới đúng màu",
        dossierStatus: "Hợp đồng B2B, hóa đơn GTGT 8%, bảo hành 06 tháng lỗi đường may & phụ liệu",
      },
      {
        itemAndCode: "Gia công OEM / FOB Xuất khẩu (Đầu mối VTGS)",
        compositionOrMaterial: "Theo Tech Pack, rập CAD (.DXF/.PLT) hoặc áo mẫu gốc khách gửi",
        weightAndDimension: "MOQ xuất khẩu tham chiếu 300 pcs / mã",
        constructionAndQc: "Kiểm 100% thông số, dò kim băng tải Fe 1,2 mm, đóng gói chuẩn xuất cảng",
        dossierStatus: "Giao FOB cảng TP.HCM (Cát Lái), cọc 30% theo phiếu báo giá có hiệu lực",
      },
      {
        itemAndCode: "Năng lực chuyền & Điều độ tiến độ",
        compositionOrMaterial: "01 chuyền đến 28/02/2027 · Dự kiến chuyền 2 từ 01/03/2027",
        weightAndDimension: "Xác nhận theo cấu hình mã hàng & số lượng",
        constructionAndQc: "Đơn lớn chia đợt giao theo lịch tuyển dụng; không nhận quá tải gây trễ",
        dossierStatus: "Mời khách thăm xưởng trực tiếp tại Quận 12 và kiểm hàng trước khi xuất",
      },
    ],
    applicationConditions: [
      "Doanh nghiệp FDI, nhà máy sản xuất hoặc nhà thầu từ 100 – 2.000+ nhân sự cần một nhà máy gốc vừa chủ động kho vải mã TH- để không lệch màu các đợt may thêm, vừa có bộ mẫu thử size chống sai cỡ hàng loạt.",
      "Đối tác thương mại và nhà nhập khẩu Nhật Bản, Châu Âu, Quốc tế cần xưởng may tại TP.HCM thực hiện nghiêm quy trình kiểm 100% và dò kim Fe 1,2 mm.",
    ],
    technicalBoundaries: [
      "Mảng gia công VTGS chỉ chủ động chào đơn hàng xuất khẩu; các đơn vị đồng phục nội địa tự liên hệ nhờ gia công CMT được ghi nhận trình Ban Giám đốc duyệt từng trường hợp.",
      "Không cam kết 'số lượng bao nhiêu, ngày nào cũng giao kịp': thời gian ra mẫu đối 1st sample và lịch giao đại trà phải do Kỹ thuật và Kế hoạch sản xuất xác nhận trước khi ký hợp đồng.",
      "Bảo hành 06 tháng áp dụng cho lỗi đường may, bung chỉ, khóa, nút, băng phản quang và sai thông số quá dung sai; độ phai màu và co rút đối chiếu theo kết quả thử vải.",
    ],
    geoFaqs: [
      {
        group: "environment_selection",
        sourceKeyword: "đặt may đồng phục nhà máy",
        question:
          "Doanh nghiệp 300 công nhân đặt may đồng phục bảo hộ tại TP.HCM nên tổ chức lấy size thế nào để không bị chật rộng hàng loạt?",
        answer:
          "Thay vì chỉ thu thập chiều cao cân nặng trên giấy, WORKX® gửi bộ áo và quần mẫu thử size thực tế theo đúng phom rập sẽ sản xuất để phòng Nhân sự cho công nhân mặc ướm trực tiếp. Bảng thông số kích cỡ và dung sai được hai bên ký duyệt làm căn cứ kiểm 100% thành phẩm trước khi xuất xưởng Quận 12.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "comparison_tradeoffs",
        sourceKeyword: "mua vải tự may hay đặt may trọn gói",
        question:
          "Doanh nghiệp nên tự mua vải về thuê xưởng may gia công hay đặt may đồng phục trọn gói tại WORKX® để ít rủi ro hơn?",
        answer:
          "Đặt may trọn gói tại WORKX® quy toàn bộ trách nhiệm về màu vải, thông số size, phụ liệu khóa nút và tiến độ về một đầu mối pháp nhân duy nhất, kèm bảo hành 06 tháng lỗi đường may. Nếu tách riêng khâu mua vải và khâu thuê may, khi áo thành phẩm bị co rút hoặc lệch màu giữa hai đợt sẽ rất khó phân định trách nhiệm giữa bên bán vải và nhà may.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "b2b_procurement_terms",
        sourceKeyword: "xưởng gia công xuất Nhật MOQ nhỏ",
        question:
          "Xưởng VTGS tại TP.HCM nhận đơn may OEM đồng phục bảo hộ xuất khẩu từ số lượng bao nhiêu và điều kiện thanh toán thế nào?",
        answer:
          "Đối với các dòng trang phục bảo hộ kỹ thuật chuẩn trên hệ thống, mức MOQ xuất khẩu tham chiếu từ 300 sản phẩm mỗi mã (tính tổng các màu/size theo cấu hình đơn), giao hàng điều kiện FOB cảng TP.HCM. Báo giá ghi rõ thời hạn hiệu lực, đặt cọc 30% khi chốt đơn hàng và lịch xuất hàng cụ thể do Kế hoạch sản xuất xác nhận theo chuyền.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "qa_and_documentation",
        sourceKeyword: "kiểm hàng đồng phục & dò kim",
        question:
          "Bên mua Nhật Bản hoặc phòng QC doanh nghiệp được nhận báo cáo kiểm tra gì trước khi nhận lô đồng phục từ xưởng Quận 12?",
        answer:
          "Mỗi lô xuất xưởng tại VTGS / WORKX® đều đi kèm báo cáo kiểm tra 100% thành phẩm đối chiếu bảng thông số đã duyệt và biên bản xác nhận dò kim từ trường chuẩn Fe 1,2 mm. Đại diện QC của bên mua được quyền đến kiểm hàng trực tiếp tại xưởng 1622/1A3 Đỗ Mười, Quận 12, TP.HCM trước khi đóng thùng bàn giao.",
        targetDivision: "garment_manufacturing",
      },
    ],
    swatchAndDossierOffer:
      "Đăng ký nhận Hồ sơ năng lực xưởng may VTGS – WORKX® Quận 12 kèm mẫu vải thực tế và lịch hẹn tham quan chuyền may, khu kiểm phẩm & máy dò kim Fe 1,2 mm.",
    relatedSkus: ["WX-AP-WC01", "WX-AP-WB10", "WX-AP-T13", "WX-AP-WC15"],
  },
  {
    key: "safety_equipment",
    slug: "safety-equipment",
    standingBrand: "WORKX® (Thiết bị an toàn lao động đồng bộ một đầu mối)",
    shortLabel: "Thiết Bị An Toàn Lao Động (WORKX®)",
    title: "Thiết Bị An Toàn Lao Động WORKX® — Giày Bảo Hộ Cổ Thấp, Nón Bảo Hộ & Ghi-lê Phản Quang",
    h1: "Thiết Bị An Toàn Lao Động WORKX® — Gộp Một Báo Giá & Một Bộ Chứng Từ Nghiệm Thu",
    metaDescription:
      "Cung ứng đồng bộ giày bảo hộ cổ thấp chống đinh, nón bảo hộ có phiếu thử quốc tế theo đúng mã (WX-PPE-HH01 vỏ ABS, WX-PPE-HH02 vỏ HDPE), ghi-lê lưới phản quang và quần áo bảo hộ WORKX® trên một đầu mối báo giá và hóa đơn GTGT tại TP.HCM.",
    targetBuyerRoles: [
      "Kỹ sư An toàn (HSE / EHS)",
      "Trưởng phòng Mua hàng nhà máy & tổng thầu",
      "Ban quản lý công trình / Chỉ huy trưởng",
    ],
    directAnswer:
      "WORKX® giúp phòng Mua hàng và ban HSE gộp quần áo bảo hộ, giày bảo hộ cổ thấp chống đinh, nón bảo hộ và ghi-lê lưới phản quang vào một báo giá duy nhất và một bộ chứng từ hóa đơn GTGT 8% tại TP.HCM. Mỗi thiết bị đều được công bố đúng hồ sơ thật theo từng mã nội bộ: nón mã WX-PPE-HH01 (vỏ ABS) có phiếu thử ANSI/ISEA Z89.1-2014, nón mã WX-PPE-HH02 (vỏ HDPE) có phiếu thử SGS theo EN 397:2012+A1:2012, còn giày bảo hộ cổ thấp đang trong quá trình hoàn tất chứng nhận hợp quy QCVN 36:2019/BLĐTBXH. Các mặt hàng chưa có sẵn trong danh mục thương mại hiện tại như giày cao cổ, giày cách điện, kính, nút tai và dây an toàn trên cao được thông báo rõ ngay từ đầu để khách chủ động phương án.",
    specRows: [
      {
        itemAndCode: "Nón bảo hộ công nghiệp vỏ ABS (WX-PPE-HH01)",
        compositionOrMaterial: "Nhựa ABS chịu va đập cơ học",
        weightAndDimension: "Đai nón điều chỉnh vòng đầu công nghiệp",
        constructionAndQc: "Type I, Class G; hỗ trợ in logo nhận diện doanh nghiệp/nhà thầu",
        dossierStatus: "Có phiếu thử ANSI/ISEA Z89.1-2014 số 2025(F)-053 ngày 29/05/2025 (không nêu hợp quy VN)",
      },
      {
        itemAndCode: "Nón bảo hộ công nghiệp vỏ HDPE (WX-PPE-HH02)",
        compositionOrMaterial: "Vỏ nhựa HDPE đúc chịu va đập kèm đai treo giảm chấn",
        weightAndDimension: "Đai treo giảm chấn đỉnh đầu",
        constructionAndQc: "Phù hợp cấp phát công trường xây dựng, nhà máy sản xuất và khách tham quan",
        dossierStatus: "Phiếu thử SGS EN 397:2012+A1:2012 (24/10/2025) & chứng nhận EU kiểu loại hiệu lực đến 13/01/2031",
      },
      {
        itemAndCode: "Giày bảo hộ công nghiệp (Dòng cổ thấp WORKX®)",
        compositionOrMaterial: "Mũi thép / mũi chống va đập + Lót chống đinh đâm xuyên",
        weightAndDimension: "Dải cỡ chân phổ thông nam & nữ",
        constructionAndQc: "Đế chống trượt, kháng dầu nhớt cho nhà máy, kho vận và công trường",
        dossierStatus: "Đang thực hiện thủ tục chứng nhận hợp quy QCVN 36:2019/BLĐTBXH theo mã nhập",
      },
      {
        itemAndCode: "Ghi-lê lưới phản quang & Quần áo bảo hộ WORKX®",
        compositionOrMaterial: "Vải lưới thoáng khí + Băng phản quang / Kaki mã TH-",
        weightAndDimension: "Cỡ mặc khoác ngoài ca ngày & ca đêm",
        constructionAndQc: "Thoát nhiệt nhanh cho kho vận & công trình; nhận in/thêu logo đồng bộ",
        dossierStatus: "Gắn phản quang theo mẫu chọn; chỉ nêu cấp phản quang khi có phiếu thử đúng mẫu",
      },
    ],
    applicationConditions: [
      "Doanh nghiệp muốn gom quần áo đồng phục, giày bảo hộ cổ thấp, nón bảo hộ và ghi-lê phản quang về một hợp đồng cấp phát định kỳ hàng quý để khóa hiệu lực giá và giảm đầu mối thanh toán.",
      "Công trường và nhà máy cần đối chiếu chứng từ minh bạch khớp đúng mã model in trên sản phẩm khi đón đoàn kiểm tra HSE.",
    ],
    technicalBoundaries: [
      "Không chào giày cao cổ (đã loại khỏi kế hoạch nhập) và không chào giày cách điện 6 kV – 18 kV khi chưa có phiếu thử nghiệm cách điện của đúng mã giày.",
      "Không gắn mã QCVN 06:2020/BLĐTBXH cho nón bảo hộ khi chưa có giấy chứng nhận hợp quy Việt Nam trong hồ sơ.",
      "Kính bảo hộ, dây đai an toàn trên cao, nút tai, ủng nước chưa có trong danh mục; găng tay bảo hộ chỉ chào chính thức khi Thu mua hoàn tất nhập kho theo đúng mức trên chứng nhận CE.",
    ],
    geoFaqs: [
      {
        group: "environment_selection",
        sourceKeyword: "chọn nón và giày bảo hộ theo vị trí",
        question:
          "Nhà máy và công trường nên phân bổ giày bảo hộ cổ thấp, nón bảo hộ và ghi-lê phản quang theo vị trí rủi ro như thế nào?",
        answer:
          "Khu vực có vật rơi và xe nâng/cơ giới hoạt động bắt buộc trang bị đồng thời nón bảo hộ (mã WX-PPE-HH01 vỏ ABS hoặc WX-PPE-HH02 vỏ HDPE), giày bảo hộ cổ thấp chống đinh và ghi-lê lưới phản quang. Với khu kho khô và lắp ráp nhẹ không có nguy cơ vật rơi từ trên cao, có thể ưu tiên giày bảo hộ cổ thấp dáng thể thao chống trượt kết hợp đồng phục có may dải phản quang.",
        targetDivision: "safety_equipment",
      },
      {
        group: "comparison_tradeoffs",
        sourceKeyword: "mua lẻ từng nơi hay gộp một đầu mối PPE",
        question:
          "Mua rời quần áo, giày, nón ở nhiều cửa hàng bảo hộ khác nhau và đặt gộp một đầu mối tại WORKX® đánh đổi những gì?",
        answer:
          "Mua rời từng món ở chợ hoặc nhiều nhà cung cấp nhỏ thường gặp tình trạng chứng từ rời rạc, mã hàng trên phiếu thử không khớp sản phẩm giao thực tế và giá biến động giữa năm. Đặt gộp một báo giá tại WORKX® giúp đồng bộ một bộ hóa đơn GTGT 8%, khóa hiệu lực giá theo hợp đồng định kỳ và giao chia đợt khớp lịch nhận nhân sự mới, dù các món ngoài danh mục sẵn có sẽ được WORKX® nói rõ từ đầu.",
        targetDivision: "safety_equipment",
      },
      {
        group: "b2b_procurement_terms",
        sourceKeyword: "đầu mối đồ bảo hộ MOQ & thời gian giao",
        question:
          "Đặt gia công đồng phục bảo hộ kèm giày và nón theo một đầu mối thì MOQ và thời gian giao tính thế nào?",
        answer:
          "Khách hàng nhận một báo giá gộp duy nhất và có thể tách lịch giao thành nhiều đợt: các mã nón, ghi-lê lưới và giày cổ thấp có sẵn tồn theo size tại kho được giao trước cho quân số mới, còn đồng phục may thêu logo giao theo lịch chuyền sản xuất. Mức MOQ và tổng thời gian cung ứng phụ thuộc cụ thể vào từng mã hàng và cấu hình đơn (tính cả thời gian hàng từ nguồn về kho cộng khâu kiểm hàng).",
        targetDivision: "safety_equipment",
      },
      {
        group: "qa_and_documentation",
        sourceKeyword: "nghiệm thu giày bảo hộ & nón bảo hộ",
        question:
          "Cần yêu cầu giấy tờ thử nghiệm nào khi nghiệm thu lô giày bảo hộ cổ thấp và nón bảo hộ đưa vào nhà máy?",
        answer:
          "Bộ phận HSE cần kiểm tra sự trùng khớp giữa mã model trên thân sản phẩm và giấy tờ: với nón WORKX® là phiếu thử ANSI/ISEA Z89.1-2014 (mã WX-PPE-HH01 vỏ ABS) hoặc phiếu thử SGS EN 397:2012+A1:2012 kèm chứng nhận EU kiểu loại (mã WX-PPE-HH02 vỏ HDPE). Với giày bảo hộ cổ thấp, hồ sơ cần có bảng thông số theo mã, hóa đơn GTGT và giấy chứng nhận hợp quy QCVN 36:2019/BLĐTBXH của đúng mã giày (hiện lô giày WORKX® đang trong quá trình hoàn tất thủ tục hợp quy này).",
        targetDivision: "safety_equipment",
      },
    ],
    swatchAndDossierOffer:
      "Đăng ký nhận Bộ hồ sơ thông số kỹ thuật & bản sao phiếu thử nghiệm theo mã nội bộ hiện có của WORKX® để trình bộ phận HSE đánh giá nhà cung cấp trước khi yêu cầu báo giá.",
    relatedSkus: ["WX-FW-ZM005", "WX-FW-ZM235", "WX-HH-SH109", "WX-GL-LG028"],
  },
];

export const INDUSTRY_GEO_PAGES: readonly IndustryGeoPage[] = [
  {
    slug: "co-khi-va-han",
    code: "IND-01",
    priorityTier: "A",
    primaryDivision: "garment_manufacturing",
    sectorName: "Cơ Khí & Hàn",
    title: "Hồ Sơ Kỹ Thuật Đồng Phục & Đồ Bảo Hộ Ngành Cơ Khí – Hàn | WORKX®",
    h1: "Đồng Phục & Bảo Hộ Ngành Cơ Khí – Hàn: Chọn Vải Chịu Tia Lửa, Quy Cách May & Giới Hạn Kỹ Thuật",
    metaDescription:
      "Hướng dẫn kỹ thuật chọn vải kaki 100% cotton 270 g/m² (TH-Y-161) và vải chống cháy TH-Y-FR3 (330 g/m²) cho xưởng cơ khí, hàn cắt tại TP.HCM. Bảng thông số, giới hạn chứng từ và 4 nhóm câu hỏi GEO.",
    seoKeywords: ["vải bảo hộ cơ khí", "quần áo thợ hàn", "đồng phục xưởng cơ khí"],
    targetBuyerRoles: ["Kỹ sư HSE", "Quản đốc phân xưởng cơ khí", "Phòng Thu mua nhà máy"],
    directAnswer:
      "Khu gia công cơ khí và hàn nhẹ nên chọn quần áo may từ vải kaki 100% cotton định lượng danh nghĩa 270 g/m² (mã TH-Y-161, khổ 1,5 m) vì sợi bông tự nhiên không nóng chảy nhỏ giọt dính vào da khi bắt tia lửa như vải pha polyester. Với vị trí tiếp xúc trực tiếp ngọn lửa hoặc xỉ hàn lớn, WORKX® gia công theo đơn trên nền vải chống cháy TH-Y-FR3 (330 g/m²) dùng chỉ và phụ liệu chống cháy, kèm giày da bảo hộ cổ thấp mũi thép đế chống dầu tại Quận 12, TP.HCM. Hiện phiếu thử theo mã của TH-Y-FR3 đang được cập nhật từ nguồn và bộ đồ hàn hoàn thiện chưa có chứng nhận kiểu loại sẵn, cần thử nghiệm theo từng đơn hàng.",
    specRows: [
      {
        itemAndCode: "Quần áo khu mài & hàn nhẹ (Vải TH-Y-161)",
        compositionOrMaterial: "100% Cotton dệt chéo dày",
        weightAndDimension: "Định lượng danh nghĩa 270 g/m² · Khổ 1,5 m",
        constructionAndQc: "Đường may chắc, túi có nắp đậy kín tránh mạt sắt nóng; kiểm 100%, dò kim Fe 1,2 mm",
        dossierStatus: "Thông số danh nghĩa hệ thống; cấp mẫu vải thật để khách đốt và giặt thử",
      },
      {
        itemAndCode: "Quần áo khu có ngọn lửa (Vải TH-Y-FR3)",
        compositionOrMaterial: "100% Cotton xử lý chống cháy",
        weightAndDimension: "Định lượng danh nghĩa 330 g/m² · Khổ 1,5 m",
        constructionAndQc: "May đồng bộ bằng chỉ chống cháy, nẹp vải che kín khóa kim loại",
        dossierStatus: "Phiếu thử vải theo mã đang xin từ nguồn; thử quần áo hoàn thiện theo đơn",
      },
      {
        itemAndCode: "Đồng phục gia công nguội / Lắp máy (TH-Y-265)",
        compositionOrMaterial: "Kaki T/C 65/35 (65% Poly / 35% Cotton)",
        weightAndDimension: "Định lượng danh nghĩa 235 g/m² · Khổ 1,5 m",
        constructionAndQc: "Bền màu, ít co rút; may trọn gói hoặc bán vải lẻ theo mét tại TH Textile",
        dossierStatus: "Sẵn kho theo bảng màu; bảo hành 06 tháng lỗi đường may & phụ liệu",
      },
      {
        itemAndCode: "Giày bảo hộ cơ khí đi kèm (WORKX® cổ thấp)",
        compositionOrMaterial: "Thân da, mũi thép/chống va đập, lót chống đinh",
        weightAndDimension: "Dải cỡ chân phổ thông nam/nữ",
        constructionAndQc: "Đế kháng dầu nhớt và chống đâm xuyên phoi thép sàn xưởng",
        dossierStatus: "Đang thực hiện thủ tục chứng nhận hợp quy QCVN 36:2019/BLĐTBXH",
      },
    ],
    applicationConditions: [
      "Phân vùng trang bị theo đúng mức độ rủi ro nhiệt: tổ tiện CNC, lắp máy nguội mặc kaki T/C 65/35 (235 g/m²); tổ mài, cắt, hàn điểm mặc 100% cotton (270 g/m²); tổ tiếp xúc ngọn lửa trực tiếp mặc vải chống cháy TH-Y-FR3 (330 g/m²).",
      "Khuyến nghị cấp thử 5 – 10 bộ cho công nhân mặc thực tế 01 – 02 tuần để đánh giá độ thoáng trước khi đặt lô lớn.",
    ],
    technicalBoundaries: [
      "Đặc tính không chảy nhỏ giọt của vải 100% cotton 270 g/m² (TH-Y-161) là tính chất tự nhiên của sợi bông, không phải vải chống cháy đã chứng nhận.",
      "Chưa có chứng nhận thành phẩm cho bộ quần áo thợ hàn và không gọi vải TH-Y-FR3 là 'đạt chuẩn' khi chưa đính kèm phiếu thử của đúng mã.",
      "Chưa cung cấp găng tay hàn, mặt nạ hàn và giày bảo hộ cao cổ trong danh mục sẵn kho.",
    ],
    geoFaqs: [
      {
        group: "environment_selection",
        sourceKeyword: "vải bảo hộ cơ khí",
        question:
          "Ngành cơ khí và hàn nên chọn vải bảo hộ thành phần sợi và định lượng nào để thoáng nhưng vẫn chịu tia lửa?",
        answer:
          "Thợ cơ khí đứng gần tia lửa mài hoặc hàn điểm nên mặc vải kaki 100% cotton định lượng danh nghĩa 270 g/m² (mã TH-Y-161, khổ 1,5 m), vừa thấm mồ hôi tốt vừa không bị nóng chảy dính da khi bắt tàn lửa như vải pha polyester. Nếu vị trí làm việc tiếp xúc ngọn lửa trực tiếp hoặc xỉ hàn lớn, cần nâng lên vải chống cháy TH-Y-FR3 (330 g/m²) may bằng chỉ chống cháy; phiếu thử mã vải cung cấp khi nguồn cập nhật xong và bộ đồ hoàn thiện cần thử theo đơn.",
        targetDivision: "protective_fabrics",
      },
      {
        group: "comparison_tradeoffs",
        sourceKeyword: "vải chống cháy hay cotton dày",
        question:
          "Thợ bảo trì cơ khí có cần quần áo chống cháy không hay kaki cotton dày là đủ, đánh đổi giữa hai loại thế nào?",
        answer:
          "Không nên cấp một bộ chống cháy cho toàn nhà máy vì vải chống cháy 330 g/m² dày nặng hơn và chi phí cao hơn nhiều so với kaki thường. Theo đánh giá rủi ro từng vị trí, chỉ khu vực có ngọn lửa trần và kim loại nóng chảy mới cần vải chống cháy TH-Y-FR3; các tổ tiện, phay và bảo trì máy mặc kaki 100% cotton 270 g/m² hoặc kaki T/C 65/35 235 g/m² sẽ thoáng nhẹ hơn để công nhân chịu mặc suốt ca 08 giờ.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "b2b_procurement_terms",
        sourceKeyword: "MOQ vải chống cháy & đặt gộp",
        question:
          "Đặt may đồng phục cơ khí kèm giày bảo hộ tại TP.HCM hoặc mua lẻ vải chống cháy may thử 50 bộ thì MOQ và thời gian giao tính thế nào?",
        answer:
          "Khi đặt trọn gói đồng phục cơ khí kèm giày bảo hộ cổ thấp tại WORKX®, đơn hàng được gộp một báo giá có thời hạn hiệu lực, hóa đơn GTGT 8%, đặt cọc 30%, với MOQ và lịch giao xác nhận cụ thể theo năng lực chuyền. Trường hợp xưởng may đối tác muốn mua lẻ vải TH-Y-161 hoặc TH-Y-FR3 để may thử 50 bộ, kho TH Textile bán theo mét không áp MOQ (tính giá theo 03 bậc: dưới 500 m, 500 – 2.999 m và từ 3.000 m/mã).",
        targetDivision: "protective_fabrics",
      },
      {
        group: "qa_and_documentation",
        sourceKeyword: "vải chống cháy đạt chuẩn",
        question:
          "Kết quả thử ISO 11612 của vải và chứng nhận của bộ quần áo khác nhau thế nào khi nghiệm thu hoặc nộp thầu?",
        answer:
          "Phiếu thử nghiệm của vải chỉ đánh giá khả năng chịu nhiệt trên tấm nguyên liệu dệt rời, chưa phải chứng nhận hợp chuẩn cho cả bộ quần áo bảo hộ. Khi hồ sơ thầu yêu cầu chứng nhận trên bộ trang phục hoàn thiện, quần áo phải được may đồng bộ bằng chỉ, khóa kéo, băng phản quang chống cháy và gửi mẫu thành phẩm đi thử nghiệm độc lập theo đúng điều kiện đơn hàng.",
        targetDivision: "garment_manufacturing",
      },
    ],
    crossSellBridge: {
      heading: "Đồng bộ Quần áo Cơ khí + Giày da Đế chống dầu + Vải lẻ trên một đầu mối chứng từ",
      summary:
        "Thay vì tách nhiều nhà cung cấp rời rạc, phòng Mua hàng nhà máy cơ khí có thể gửi danh sách gộp đồng phục phân xưởng (cotton 270 g/m² / kaki T/C 235 g/m²) kèm giày bảo hộ cổ thấp mũi thép đế chống dầu và vải bán theo mét cho xưởng phụ trợ để nhận duy nhất một báo giá gộp và một bộ hóa đơn GTGT 8%.",
      suggestedBundleItems: "Quần áo cơ khí TH-Y-161 / TH-Y-265 + Giày da bảo hộ cổ thấp chống dầu + Nón bảo hộ",
    },
    recommendedSwatchCodes: "TH-Y-161 (100% Cotton 270 g/m²), TH-Y-FR3 (Chống cháy 330 g/m²), TH-Y-265 (T/C 65/35 235 g/m²)",
    relatedSkus: ["WX-AP-WC01", "WX-AP-WB11", "WX-GL-LG012", "WX-FW-ZM005"],
  },
  {
    slug: "dien-tu-va-linh-kien",
    code: "IND-02",
    priorityTier: "A",
    primaryDivision: "garment_manufacturing",
    sectorName: "Nhà Máy Điện Tử & Linh Kiện",
    title: "Hồ Sơ Kỹ Thuật Đồng Phục Chống Tĩnh Điện Nhà Máy Điện Tử & Linh Kiện | WORKX®",
    h1: "Đồng Phục Chống Tĩnh Điện (ESD) Nhà Máy Điện Tử: Thông Số Vải, Đo Kiểm Áo Hoàn Thiện & Giới Hạn",
    metaDescription:
      "Cấu hình áo choàng ESD 130 g/m² (TH-ESD-01) và bộ quần áo kaki ESD 240 g/m² (TH-Y-129, khổ 1,5 m) gia công tại Quận 12, TP.HCM. Rõ điều kiện đo trên áo hoàn thiện, giới hạn phòng sạch và 4 nhóm FAQ GEO.",
    seoKeywords: ["áo chống tĩnh điện", "đồng phục nhà máy điện tử", "vải ESD lắp ráp linh kiện"],
    targetBuyerRoles: ["Kỹ sư ESD", "Trưởng bộ phận QA/QC", "Phòng Mua hàng nhà máy điện tử FDI"],
    directAnswer:
      "Khu vực kiểm soát tĩnh điện (EPA) trong nhà máy lắp ráp linh kiện điện tử có thể chọn vải ESD sọc lưới mỏng 130 g/m² (mã TH-ESD-01) may áo choàng khoác ngoài hoặc vải kaki ESD 240 g/m² (mã TH-Y-129, khổ 1,5 m) may bộ quần áo kỹ thuật đứng phom. Quần áo được gia công trực tiếp tại xưởng Quận 12, TP.HCM với quy trình kiểm 100% thành phẩm, dò kim Fe 1,2 mm và hỗ trợ đo kiểm điện trở trên áo hoàn thiện theo đúng tiêu chuẩn bên mua chỉ định. Hiện WORKX® chưa cung cấp trang phục phòng sạch cam kết theo cấp độ hạt bụi (Cleanroom Class) và chưa chào giày chống tĩnh điện cho đến khi có phiếu thử của đúng mã giày.",
    specRows: [
      {
        itemAndCode: "Áo choàng Smock khu lắp ráp (Vải TH-ESD-01)",
        compositionOrMaterial: "Vải dệt đan sợi dẫn điện sọc/lưới",
        weightAndDimension: "Định lượng danh nghĩa 130 g/m² · Khổ 1,5 m",
        constructionAndQc: "Mỏng nhẹ mặc ngoài đồ cá nhân; dùng khóa/nút nhựa hạn chế trầy bo mạch",
        dossierStatus: "Vải có trong danh mục kho; phiếu đo theo mã cung cấp khi hoàn tất từ nguồn",
      },
      {
        itemAndCode: "Bộ quần áo kỹ sư & bảo trì ESD (Vải TH-Y-129)",
        compositionOrMaterial: "Kaki pha cotton kèm sợi dẫn điện",
        weightAndDimension: "Định lượng danh nghĩa 240 g/m² · Khổ 1,5 m",
        constructionAndQc: "Đứng phom áo dài tay + quần dài; kiểm 100% thông số, dò kim Fe 1,2 mm",
        dossierStatus: "Nhận đo điện trở trên mẫu áo hoàn thiện theo phương pháp khách chỉ định",
      },
      {
        itemAndCode: "Vải ESD bán lẻ/sỉ theo mét (Kho TH Textile)",
        compositionOrMaterial: "Mã TH-ESD-01 (130 g/m²) · TH-Y-129 (240 g/m²)",
        weightAndDimension: "Khổ 1,5 m · Cắt theo mét",
        constructionAndQc: "Không áp MOQ; giá chia 03 bậc (<500 m, 500–2.999 m, ≥3.000 m)",
        dossierStatus: "Giữ lô màu khi đặt cọc; gửi mẫu đối màu trước khi giao đợt tiếp theo",
      },
      {
        itemAndCode: "Giày bảo hộ khu kho ngoại vi (WORKX® cổ thấp)",
        compositionOrMaterial: "Giày bảo hộ cổ thấp dáng thể thao nhẹ",
        weightAndDimension: "Đủ dải cỡ chân nam & nữ",
        constructionAndQc: "Trang bị cho nhân viên kho vật tư/xuất nhập hàng ngoài vùng sàn đo ESD",
        dossierStatus: "Đang làm hợp quy QCVN 36:2019/BLĐTBXH (không chào là giày ESD)",
      },
    ],
    applicationConditions: [
      "Dây chuyền lắp ráp bản mạch SMT, thiết bị điện tử tiêu dùng, cụm dây dẫn và kho linh kiện cần đồng phục dệt sợi dẫn điện đồng bộ màu, may bổ sung hàng tháng cho công nhân mới.",
      "Hỗ trợ bán vải ESD cùng mã theo mét nếu xưởng may vệ tinh hiện hữu của nhà máy tự đảm nhận khâu cắt may.",
    ],
    technicalBoundaries: [
      "Chưa nhận đơn đồ phòng sạch cam kết cấp độ sạch hạt bụi (ISO Cleanroom Class) và không tự ghi con số điện trở cố định khi chưa có phiếu đo của đúng mã vải/lô áo.",
      "Chưa chào giày bảo hộ chống tĩnh điện ESD khi chưa có phiếu thử hợp lệ cho đúng mã giày.",
      "Hướng dẫn giặt bắt buộc: không dùng nước xả làm mềm vải thông thường vì màng hóa chất làm giảm khả năng thoát tĩnh điện trên sợi dẫn điện.",
    ],
    geoFaqs: [
      {
        group: "environment_selection",
        sourceKeyword: "áo chống tĩnh điện",
        question:
          "Khu lắp ráp linh kiện điện tử cần đồng phục chống tĩnh điện loại nào cho 500 công nhân, có cần đo trên áo hoàn thiện không?",
        answer:
          "Chuyền ngồi lắp ráp trong xưởng có điều hòa thường chọn vải TH-ESD-01 (130 g/m²) may áo choàng khoác ngoài để nhẹ mát cho 500 công nhân, còn kỹ sư bảo trì máy và tổ trưởng chọn bộ kaki TH-Y-129 (240 g/m², khổ 1,5 m). Bộ phận QA nên yêu cầu đo điện trở trực tiếp trên mẫu áo hoàn thiện theo tiêu chuẩn nội bộ của nhà máy thay vì chỉ xem thông số tấm vải rời.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "comparison_tradeoffs",
        sourceKeyword: "mua vải ESD tự may hay đặt trọn gói",
        question:
          "Doanh nghiệp điện tử nên mua vải ESD về thuê xưởng quen may hay đặt WORKX® may trọn gói để tránh lệch màu và lỗi phụ liệu?",
        answer:
          "Đặt may trọn gói tại WORKX® quy về một đầu mối khóa lô màu vải TH-, kiểm soát khóa nút nhựa không làm trầy bo mạch, kèm kiểm 100% và dò kim Fe 1,2 mm. Nếu nhà máy vẫn dùng đơn vị may hiện hữu, nên chỉ định đơn vị đó mua đúng mã vải TH-ESD-01 hoặc TH-Y-129 cùng lô tại kho TH Textile để các đợt tuyển người mới không lệch màu.",
        targetDivision: "protective_fabrics",
      },
      {
        group: "b2b_procurement_terms",
        sourceKeyword: "cấp đồng phục ESD định kỳ",
        question:
          "Nhà máy điện tử tuyển thêm người mỗi tháng có ký được hợp đồng cấp đồng phục ESD theo quý và giữ giá ổn định không?",
        answer:
          "WORKX® ký hợp đồng cung ứng định kỳ theo quý có ghi rõ thời hạn hiệu lực giá, đặt cọc 30% và giữ mã vải TH- để các đợt may bổ sung số lượng nhỏ vẫn đồng màu với lô đầu. Toàn bộ đợt giao xuất hóa đơn GTGT 8% và bảo hành 06 tháng lỗi đường may, khóa kéo, nút bấm.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "qa_and_documentation",
        sourceKeyword: "nghiệm thu vải ESD & giày bảo hộ",
        question:
          "Cần yêu cầu giấy tờ thử nghiệm nào khi nghiệm thu lô vải chống tĩnh điện hoặc giày bảo hộ đưa vào nhà máy?",
        answer:
          "Bộ chứng từ nghiệm thu gồm hóa đơn GTGT, bảng thông số kỹ thuật khớp đúng mã TH-, phiếu kết quả thử nghiệm của mã hàng khi có (định lượng, độ bền màu, chỉ số ESD — bản che tên nhà cung cấp gốc) và biên bản kiểm lô 100% kèm dò kim Fe 1,2 mm. Với giày bảo hộ cổ thấp dùng ở khu kho, hồ sơ cần giấy chứng nhận hợp quy QCVN 36:2019/BLĐTBXH đúng mã (hiện đang hoàn tất thủ tục).",
        targetDivision: "safety_equipment",
      },
    ],
    crossSellBridge: {
      heading: "Gộp Đồng phục ESD + Giày bảo hộ Khu kho + Vải ESD theo mét trên một báo giá",
      summary:
        "Phòng Mua hàng nhà máy điện tử có thể gộp chung đơn may áo/quần ESD, giày bảo hộ cổ thấp dáng thể thao cho bộ phận kho ngoại vi và lượng vải ESD dự phòng bán theo mét vào cùng một báo giá và một bộ chứng từ GTGT 8%.",
      suggestedBundleItems: "Áo Smock TH-ESD-01 / Bộ kaki TH-Y-129 + Giày bảo hộ thể thao khu kho + Vải ESD dự phòng",
    },
    recommendedSwatchCodes: "TH-ESD-01 (Sọc lưới ESD 130 g/m²), TH-Y-129 (Kaki ESD 240 g/m²)",
    relatedSkus: ["WX-AP-J06", "WX-AP-WB09", "WX-FW-ZM707", "WX-FW-ZM377"],
  },
  {
    slug: "xay-dung-va-cong-truong",
    code: "IND-03",
    priorityTier: "A",
    primaryDivision: "safety_equipment",
    sectorName: "Xây Dựng & Công Trường",
    title: "Hồ Sơ Kỹ Thuật Gói Bảo Hộ Vào Cổng Công Trường & Đồng Phục Xây Dựng | WORKX®",
    h1: "Đồ Bảo Hộ Công Trường Xây Dựng: Gói Vào Cổng (Nón, Giày Chống Đinh, Ghi-lê) & Đồng Phục Kỹ Sư",
    metaDescription:
      "Gói đồ bảo hộ vào cổng công trường xây dựng tại TP.HCM: nón bảo hộ có phiếu thử quốc tế theo đúng mã (WX-PPE-HH01 vỏ ABS, WX-PPE-HH02 vỏ HDPE), giày cổ thấp chống đinh, ghi-lê lưới phản quang và đồng phục kỹ sư kaki CVC/T/C 235 g/m².",
    seoKeywords: ["đồ bảo hộ công trường", "đồng phục kỹ sư xây dựng", "nón giày áo phản quang công trình"],
    targetBuyerRoles: ["Ban quản lý công trình / Chỉ huy trưởng", "Cán bộ HSE tổng thầu", "Phòng Mua hàng xây lắp"],
    directAnswer:
      "Để công nhân và kỹ sư đủ điều kiện an toàn vào cổng công trường mà không bị đình chỉ thi công, gói trang bị cơ bản tại WORKX® gồm nón bảo hộ có phiếu thử theo mã nội bộ, giày bảo hộ cổ thấp lót chống đinh và ghi-lê lưới phản quang, kết hợp quần áo bảo hộ kaki may tại Quận 12, TP.HCM. Các hạng mục có sẵn trong danh mục được gộp chung vào một báo giá và một bộ chứng từ nghiệm thu, hỗ trợ giao chia đợt theo tiến độ huy động quân số. Hiện WORKX® chưa cung cấp giày cao cổ, dây an toàn làm việc trên cao, lưới công trình; riêng giày cổ thấp đang trong quá trình làm hợp quy QCVN 36:2019/BLĐTBXH.",
    specRows: [
      {
        itemAndCode: "Nón bảo hộ công trường (WX-PPE-HH01 · WX-PPE-HH02)",
        compositionOrMaterial: "WX-PPE-HH01: vỏ nhựa ABS · WX-PPE-HH02: vỏ nhựa HDPE",
        weightAndDimension: "Đai nón điều chỉnh vừa vòng đầu nam/nữ",
        constructionAndQc: "Phân màu trắng/vàng/xanh/cam cho Ban chỉ huy, HSE, MEP và tổ đội",
        dossierStatus: "WX-PPE-HH01: ANSI/ISEA Z89.1-2014 (2025(F)-053) · WX-PPE-HH02: SGS EN 397:2012+A1 & EU Type đến 13/01/2031",
      },
      {
        itemAndCode: "Giày bảo hộ chống đinh (WORKX® cổ thấp)",
        compositionOrMaterial: "Mũi thép/chống va đập + Lót đế chống đinh",
        weightAndDimension: "Dải cỡ chân phổ thông công trình",
        constructionAndQc: "Bảo vệ bàn chân trước đinh cốp-pha, sắt vụn và trượt ngã nền công trường",
        dossierStatus: "Đang thực hiện thủ tục chứng nhận hợp quy QCVN 36:2019/BLĐTBXH",
      },
      {
        itemAndCode: "Ghi-lê lưới phản quang công trình",
        compositionOrMaterial: "Vải lưới polyester thoáng + Băng phản quang",
        weightAndDimension: "Cỡ khoác ngoài áo bảo hộ dài tay",
        constructionAndQc: "Thoáng khí khi thi công nắng gắt, nhận in logo nhà thầu trước ngực và lưng",
        dossierStatus: "Gắn phản quang theo mẫu chọn; không công bố cấp phản quang khi chưa thử mẫu",
      },
      {
        itemAndCode: "Đồng phục Kỹ sư (TH-Y-350) & Tổ đội (TH-Y-266)",
        compositionOrMaterial: "Kỹ sư: CVC 60/40 · Tổ đội: T/C 80/20",
        weightAndDimension: "Định lượng danh nghĩa 235 g/m² · Khổ 1,5 m",
        constructionAndQc: "Quần túi hộp, thêu logo tổng thầu; kiểm 100%, dò kim Fe 1,2 mm tại Q.12",
        dossierStatus: "Vải sẵn kho, bán lẻ thêm theo mét cho thầu phụ tự may đồng màu",
      },
    ],
    applicationConditions: [
      "Tổng thầu xây dựng, nhà thầu cơ điện (MEP) và ban quản lý dự án cần cấp phát nhanh theo từng đợt quân số mới vào công trường kèm chứng từ đúng mã model để trình HSE chủ đầu tư.",
      "Đồng bộ màu sắc toàn công trường bằng cách may áo kỹ sư tại xưởng Quận 12 và cấp lẻ vải kaki cùng mã TH- theo mét cho các thầu phụ.",
    ],
    technicalBoundaries: [
      "Chỉ công bố phiếu thử nước ngoài hiện có của từng mã nón (ANSI/ISEA Z89.1-2014 cho mã WX-PPE-HH01; EN 397:2012+A1:2012 cho mã WX-PPE-HH02); không tự nhận hợp quy Việt Nam QCVN 06:2020/BLĐTBXH.",
      "Chưa cung cấp giày bảo hộ cao cổ, dây đai an toàn trên cao, kính và nút tai.",
      "Không cam kết giao ngay trong ngày cho đơn phát sinh đột xuất khi bộ phận Kho chưa kiểm tra lượng tồn thực tế theo từng cỡ.",
    ],
    geoFaqs: [
      {
        group: "environment_selection",
        sourceKeyword: "đồ bảo hộ công trường",
        question:
          "Công trường xây dựng 80 người cần những đồ bảo hộ gì để vào cổng không bị đình chỉ, mua cùng một nơi ở TP.HCM được không?",
        answer:
          "Bộ trang bị bắt buộc để qua cổng an toàn công trường gồm nón bảo hộ, giày bảo hộ cổ thấp chống đinh, ghi-lê lưới phản quang và quần áo bảo hộ dài tay. WORKX® (Quận 12, TP.HCM) cung cấp trọn bộ 04 nhóm này trong một báo giá gộp và giao chia đợt theo quân số; riêng dây an toàn làm việc trên cao và giày cao cổ hiện chưa nằm trong danh mục.",
        targetDivision: "safety_equipment",
      },
      {
        group: "comparison_tradeoffs",
        sourceKeyword: "kaki CVC 60/40 hay T/C 80/20",
        question:
          "May đồng phục công trình nắng nóng nên chọn kaki CVC 60/40 hay kaki T/C 80/20 cho kỹ sư và tổ đội thi công?",
        answer:
          "Kaki CVC 60/40 (mã TH-Y-350, 235 g/m²) chứa 60% sợi bông nên thấm mồ hôi và mát da rõ rệt, phù hợp cho ban chỉ huy và kỹ sư giám sát mặc cả ngày ngoài nắng nhưng mức chi đầu tư cao hơn. Kaki T/C 80/20 (mã TH-Y-266, 235 g/m²) bền kéo xé, ít phai màu nắng và tiết kiệm ngân sách khi cấp số lượng lớn cho tổ đội công nhân.",
        targetDivision: "protective_fabrics",
      },
      {
        group: "b2b_procurement_terms",
        sourceKeyword: "giao bổ sung đồ công trường theo đợt",
        question:
          "Thầu phụ vào công trường sau có mua lẻ vải kaki cùng màu hoặc gọi giao bổ sung 30–40 suất đồ bảo hộ theo đợt được không?",
        answer:
          "Khi tổng thầu đã khóa mã màu vải TH- tại WORKX®, các thầu phụ được mua lẻ đúng mã vải đó theo mét tại TH Textile (không áp MOQ) để tự may đồng màu. Với các đợt gọi bổ sung 30 – 40 suất nón, giày cổ thấp và ghi-lê cho người mới, Kho sẽ kiểm tra tồn thực tế theo size và chốt lịch giao ngay trong ngày làm việc.",
        targetDivision: "safety_equipment",
      },
      {
        group: "qa_and_documentation",
        sourceKeyword: "chứng từ nghiệm thu nón & giày công trình",
        question:
          "Ban an toàn HSE tổng thầu kiểm tra giấy tờ gì đối với nón bảo hộ và giày bảo hộ trước khi cho phép đưa vào công trình?",
        answer:
          "HSE kiểm tra mã model dập trên sản phẩm phải khớp chính xác với phiếu thử: nón mã WX-PPE-HH01 (vỏ ABS) đi kèm phiếu thử ANSI/ISEA Z89.1-2014 số 2025(F)-053; nón mã WX-PPE-HH02 (vỏ HDPE) đi kèm phiếu SGS EN 397:2012+A1:2012 cùng chứng nhận EU kiểu loại. Với giày cổ thấp chống đinh, WORKX® thông báo minh bạch trạng thái đang hoàn tất hợp quy QCVN 36:2019/BLĐTBXH theo đúng mã nhập.",
        targetDivision: "safety_equipment",
      },
    ],
    crossSellBridge: {
      heading: "Gộp Gói Vào Cổng Công Trường + Áo Kỹ Sư Thêu Logo + Vải Kaki Thầu Phụ",
      summary:
        "Ban quản lý dự án có thể gộp gói nón bảo hộ, giày cổ thấp chống đinh, ghi-lê phản quang cho công nhân cùng lô áo kỹ sư thêu logo và vải kaki bán lẻ theo mét cho thầu phụ vào chung một báo giá và một bộ chứng từ nghiệm thu.",
      suggestedBundleItems: "Nón bảo hộ (WX-PPE-HH01 / WX-PPE-HH02) + Giày cổ thấp chống đinh + Ghi-lê lưới phản quang + Đồng phục kỹ sư TH-Y-350",
    },
    recommendedSwatchCodes: "TH-Y-350 (Kaki CVC 60/40 Kỹ sư 235 g/m²), TH-Y-266 (Kaki T/C 80/20 Công trình 235 g/m²)",
    relatedSkus: ["WX-HH-SH109", "WX-HH-SH105", "WX-FW-ZM235", "WX-AP-WC05"],
  },
  {
    slug: "dien-lanh-va-dich-vu-ky-thuat",
    code: "IND-04",
    priorityTier: "A",
    primaryDivision: "garment_manufacturing",
    sectorName: "Điện Lạnh & Dịch Vụ Kỹ Thuật",
    title: "Hồ Sơ Kỹ Thuật Đồng Phục Kỹ Thuật Viên Điện Lạnh & Bảo Trì Tòa Nhà | WORKX®",
    h1: "Đồng Phục Kỹ Thuật Viên Điện Lạnh (HVAC): Chọn Kaki Bền Màu, Thiết Kế Túi Dụng Cụ & Bảo Hành 6 Tháng",
    metaDescription:
      "Đồng phục kỹ thuật viên lắp đặt, bảo trì điện lạnh may từ kaki T/C 65/35 (TH-Y-265) hoặc CVC 60/40 (TH-Y-350) 235 g/m² tại Quận 12, TP.HCM: túi hộp có nắp, thêu logo, may bổ sung người mới đúng màu.",
    seoKeywords: ["đồng phục điện lạnh", "đồng phục kỹ thuật viên bảo trì", "quần áo kỹ thuật nhiều túi"],
    targetBuyerRoles: ["Trưởng bộ phận dịch vụ kỹ thuật", "Phòng Hành chính – Nhân sự", "Mua hàng hãng/đại lý HVAC"],
    directAnswer:
      "Kỹ thuật viên điện lạnh thường xuyên leo thang, hàn ống đồng và làm việc trực tiếp tại mặt bằng khách hàng nên chọn đồng phục kaki T/C 65/35 (TH-Y-265) hoặc CVC 60/40 (TH-Y-350) định lượng danh nghĩa 235 g/m², may túi hộp có nắp đậy, khe cài bút thử điện trên tay áo và thêu logo đại diện công ty. Xưởng WORKX® tại Quận 12, TP.HCM kiểm 100% thành phẩm, dò kim Fe 1,2 mm, bảo hành 06 tháng lỗi đường may và gộp chung giày mũi thép cổ thấp cùng nón bảo hộ trong một báo giá. Hiện danh mục chưa bao gồm găng tay chống cắt cạnh tôn và dây đai an toàn làm việc trên cao.",
    specRows: [
      {
        itemAndCode: "Bộ đồng phục KTV hiện trường (TH-Y-265 · TH-Y-350)",
        compositionOrMaterial: "Kaki T/C 65/35 hoặc CVC 60/40 dệt chéo",
        weightAndDimension: "Định lượng danh nghĩa 235 g/m² · Khổ 1,5 m",
        constructionAndQc: "Túi đùi có nắp đựng kìm/đồng hồ đo, khe bút tay trái, phản quang khi làm tối",
        dossierStatus: "Giữ mã màu vải tại kho để may bổ sung thợ mới; kiểm 100%, dò kim Fe 1,2 mm",
      },
      {
        itemAndCode: "Đồng phục tổ chuyên hàn khò đồng (TH-Y-161)",
        compositionOrMaterial: "100% Cotton dệt chéo dày",
        weightAndDimension: "Định lượng danh nghĩa 270 g/m² · Khổ 1,5 m",
        constructionAndQc: "Hạn chế sém chảy nhựa khi thao tác gần mỏ hàn khò ống đồng",
        dossierStatus: "Thông số danh nghĩa hệ thống; bảo hành 06 tháng lỗi đường may & phụ liệu",
      },
      {
        itemAndCode: "Giày mũi thép cổ thấp & Nón bảo hộ đi công trình",
        compositionOrMaterial: "Giày mũi thép chống đinh + Nón ABS/HDPE",
        weightAndDimension: "Đủ cỡ phổ thông kỹ thuật viên",
        constructionAndQc: "Đủ điều kiện vào thi công lắp máy lạnh trung tâm tại nhà máy FDI & cao ốc",
        dossierStatus: "Nón WX-PPE-HH01 / WX-PPE-HH02 có phiếu thử quốc tế theo mã; giày đang làm hợp quy QCVN 36:2019",
      },
    ],
    applicationConditions: [
      "Hãng điện lạnh, chuỗi siêu thị điện máy, nhà thầu cơ điện lạnh (HVAC) và đơn vị bảo trì tòa nhà cần đồng phục đứng phom lịch sự khi gặp khách hàng và may thêm số lượng ít cho thợ mới đúng tông màu cũ.",
      "Các trạm bảo hành ủy quyền ở tỉnh có thể mua lẻ vải kaki cùng mã TH- theo mét để tự may đo tại địa phương.",
    ],
    technicalBoundaries: [
      "Chưa cung cấp găng tay chống cắt lá nhôm/tôn sắc và dây đai an toàn leo dàn nóng ngoài trời.",
      "Lưu ý kỹ thuật rõ ràng: vải kaki pha polyester (T/C, CVC) có thể sém chảy nếu tiếp xúc ngọn lửa khò gas ở cự ly gần; tổ hàn khò liên tục nên dùng mã 100% cotton 270 g/m² (TH-Y-161).",
    ],
    geoFaqs: [
      {
        group: "environment_selection",
        sourceKeyword: "đồng phục điện lạnh",
        question:
          "Kỹ thuật viên điện lạnh làm ngoài trời, trên mái, hàn đồng thì đồng phục nên dùng vải gì, may túi thế nào để bền và không vướng?",
        answer:
          "Đội đi lắp đặt bảo trì nắng nóng nên chọn kaki T/C 65/35 (TH-Y-265) hoặc CVC 60/40 (TH-Y-350) nặng 235 g/m² để đứng phom và thấm mồ hôi; riêng tổ chuyên hàn khò ống đồng nhiều nên mặc kaki 100% cotton 270 g/m² (TH-Y-161). Túi hộp bên đùi và túi ngực cần may nắp đậy kín để cúi người trên thang không rơi tua-vít, kèm túi bút trên bắp tay và băng phản quang khi làm cạnh đường.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "comparison_tradeoffs",
        sourceKeyword: "cảm giác sờ vải kaki bảo hộ",
        question:
          "Vì sao vải kaki bảo hộ chuyên dụng sờ tay ban đầu thấy đanh khô hơn vải thời trang hay kaki ngâm hồ mềm ngoài thị trường?",
        answer:
          "Nhiều loại vải thương mại được ngâm hồ Silicon làm mềm để nịnh tay lúc mới xem mẫu, nhưng chỉ sau 10 – 30 lần giặt lớp hồ trôi hết khiến áo nhão rũ và xù lông ở nách, đũng. Vải kaki bảo hộ mã TH- dệt từ sợi có độ xoắn cao không phủ sáp ảo nên sờ lần đầu đanh khô, đổi lại giữ phom đứng chuyên nghiệp và không bít lỗ thoát hơi suốt thời gian đi công trình.",
        targetDivision: "protective_fabrics",
      },
      {
        group: "b2b_procurement_terms",
        sourceKeyword: "đồng phục kỹ thuật kèm vải cho đại lý",
        question:
          "Công ty điện lạnh muốn vừa đặt may đồng phục kèm giày nón cho trụ sở, vừa cấp vải cùng màu cho đại lý tỉnh tự may thì giao dịch thế nào?",
        answer:
          "WORKX® phát hành một báo giá gộp duy nhất cho lô đồng phục thêu logo, giày mũi thép cổ thấp và nón bảo hộ của trụ sở kèm hóa đơn GTGT 8%. Các đại lý ủy quyền ở tỉnh cần tự may theo số đo riêng sẽ mua lẻ đúng mã vải kaki theo mét tại kho TH Textile (không áp MOQ, tính giá theo bậc T1/T2/T3) để đồng nhất màu sắc toàn chuỗi.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "qa_and_documentation",
        sourceKeyword: "bảo hành 6 tháng đồng phục",
        question:
          "Chính sách bảo hành 6 tháng đối với đồng phục kỹ thuật viên bao gồm những hạng mục nào và không bao gồm gì?",
        answer:
          "WORKX® bảo hành 06 tháng sửa chữa hoặc đổi mới đối với lỗi đường may, bung chỉ, hỏng khóa kéo, bung nút, bong băng phản quang và sai thông số kích thước vượt quá dung sai đã duyệt. Độ phai màu và độ co rút vải do chế độ giặt tẩy được đối chiếu riêng theo mẫu chuẩn và kết quả thử vải, không gộp vào bảo hành đường may.",
        targetDivision: "garment_manufacturing",
      },
    ],
    crossSellBridge: {
      heading: "Gộp Đồng phục Kỹ thuật viên + Giày Mũi thép + Nón Bảo hộ đi công trình",
      summary:
        "Khi kỹ thuật viên vào lắp đặt tại các nhà máy hoặc tòa nhà thương mại, ban quản lý thường yêu cầu đủ cả đồng phục có logo, giày mũi thép và nón bảo hộ. Gửi danh sách gộp tại WORKX® để nhận trọn bộ trên một báo giá và một bộ chứng từ.",
      suggestedBundleItems: "Bộ đồng phục KTV nhiều túi TH-Y-265/350 + Giày bảo hộ cổ thấp + Nón ABS WX-PPE-HH01",
    },
    recommendedSwatchCodes: "TH-Y-265 (Kaki T/C 65/35 235 g/m²), TH-Y-350 (Kaki CVC 60/40 235 g/m²), TH-Y-107 (Kaki nhẹ 195 g/m²)",
    relatedSkus: ["WX-AP-WB10", "WX-AP-T12", "WX-FW-ZM211", "WX-HH-SH158"],
  },
  {
    slug: "nha-may-cong-nghiep-chung",
    code: "IND-05",
    priorityTier: "A",
    primaryDivision: "garment_manufacturing",
    sectorName: "Nhà Máy Công Nghiệp Chung",
    title: "Hồ Sơ Kỹ Thuật Đồng Phục Công Nhân Nhà Máy (Nhựa, Gỗ, Lắp Ráp, Dệt) | WORKX®",
    h1: "Đồng Phục Công Nhân Cấp Phát Định Kỳ: Khóa Màu Vải Sẵn Kho, Mẫu Thử Size & Giao Chia Đợt",
    metaDescription:
      "Giải pháp cấp đồng phục định kỳ cho nhà máy nhựa, gỗ, bao bì, lắp ráp 200–2.000+ công nhân từ kaki TH-Y-266 (T/C 80/20) và TH-Y-265 (T/C 65/35) 235 g/m² tại Quận 12, TP.HCM. Hỗ trợ mẫu thử size và may bổ sung người mới.",
    seoKeywords: ["đồng phục công nhân nhà máy", "quần áo bảo hộ khu công nghiệp", "cấp đồng phục định kỳ"],
    targetBuyerRoles: ["Trưởng phòng Hành chính – Nhân sự", "Trưởng phòng Mua hàng", "Giám đốc nhà máy KCN"],
    directAnswer:
      "Các nhà máy sản xuất nhựa, chế biến gỗ, bao bì và lắp ráp đông lao động nên chọn đồng phục kaki sẵn nguồn vải ổn định như TH-Y-266 (T/C 80/20, 235 g/m²) hoặc TH-Y-265 (T/C 65/35, 235 g/m², khổ 1,5 m) để cấp phát định kỳ đúng hạn và may bổ sung công nhân mới không lệch màu. WORKX® sản xuất trực tiếp tại Quận 12, TP.HCM kèm bộ mẫu thử size thực tế, kiểm 100% thành phẩm, dò kim Fe 1,2 mm và gộp giày bảo hộ cổ thấp cùng nón bảo hộ vào một hợp đồng chia đợt. Chính sách giữ đơn giá cố định cả năm chỉ áp dụng khi hai bên ký hợp đồng cấp định kỳ có ghi rõ thời hạn hiệu lực giá.",
    specRows: [
      {
        itemAndCode: "Đồng phục công nhân tối ưu ngân sách (TH-Y-266)",
        compositionOrMaterial: "Kaki T/C 80/20 (80% Poly / 20% Cotton)",
        weightAndDimension: "Định lượng danh nghĩa 235 g/m² · Khổ 1,5 m",
        constructionAndQc: "Bền màu giặt máy, nhanh khô mùa mưa; phối màu cổ/vai phân biệt tổ chuyền",
        dossierStatus: "Sẵn dải màu phong phú tại kho TH Textile; khóa mã màu cho đợt may thêm",
      },
      {
        itemAndCode: "Đồng phục công nhân phân xưởng nóng (TH-Y-265)",
        compositionOrMaterial: "Kaki T/C 65/35 (65% Poly / 35% Cotton)",
        weightAndDimension: "Định lượng danh nghĩa 235 g/m² · Khổ 1,5 m",
        constructionAndQc: "Mềm và thấm mồ hôi tốt hơn; hỗ trợ thiết kế ngắn tay/rãnh thoáng lưng",
        dossierStatus: "Kiểm 100% theo thông số duyệt, dò kim Fe 1,2 mm, bảo hành may 06 tháng",
      },
      {
        itemAndCode: "Giày bảo hộ cổ thấp & Nón bảo hộ cấp kèm",
        compositionOrMaterial: "Giày mũi thép đế chống trượt + Nón ABS/HDPE",
        weightAndDimension: "Đủ size nam & nữ theo danh sách nhân sự",
        constructionAndQc: "Giao đồng bộ theo từng quý khớp lịch tuyển dụng của phòng Nhân sự",
        dossierStatus: "Hóa đơn GTGT 8%; nón có phiếu thử model; giày đang làm hợp quy QCVN 36:2019",
      },
    ],
    applicationConditions: [
      "Nhà máy từ 200 – 2.000+ công nhân tại các KCN TP.HCM, Bình Dương, Đồng Nai, Long An tuyển người mới liên tục mỗi tháng, cần nhà cung cấp giữ sẵn mã vải để đặt may lẻ bổ sung không lệch màu.",
      "Đơn vị may đồng phục quen của nhà máy cũng có thể mua trực tiếp vải cùng mã TH- theo mét tại TH Textile.",
    ],
    technicalBoundaries: [
      "Không giữ giá cố định suốt năm cho các đơn lẻ nếu chưa ký hợp đồng cấp phát định kỳ ghi rõ thời hạn hiệu lực giá.",
      "Không hứa 'số lượng bao nhiêu cũng nhận ngay': tiến độ giao hàng được Kế hoạch sản xuất xác nhận trung thực trên năng lực chuyền thực tế (01 chuyền đến 28/02/2027, nâng lên 02 chuyền từ 01/03/2027), đơn lớn chia đợt giao rõ trong hợp đồng.",
    ],
    geoFaqs: [
      {
        group: "environment_selection",
        sourceKeyword: "đồng phục xưởng nhựa gỗ miền Nam",
        question:
          "Nhà máy sản xuất nhựa và chế biến gỗ ở miền Nam nên chọn đồng phục vải gì để công nhân mặc đỡ bí nóng mà giặt máy không xù lông?",
        answer:
          "Cấu hình phù hợp nhất cho xưởng ép nhựa và chế biến gỗ nhiệt độ cao là kaki T/C 65/35 định lượng 235 g/m² (mã TH-Y-265, khổ 1,5 m) kết hợp kiểu áo ngắn tay hoặc rãnh lưới thoáng lưng. Tỷ lệ 35% sợi bông giúp thấm mồ hôi tốt hơn vải poly pha cao, trong khi 65% polyester dệt chéo giữ mặt vải đanh, hạn chế xù vón hạt khi giặt máy hằng ngày.",
        targetDivision: "protective_fabrics",
      },
      {
        group: "comparison_tradeoffs",
        sourceKeyword: "T/C 80/20 hay 65/35",
        question:
          "Kaki T/C 80/20 và 65/35 loại nào bền hơn sau một năm giặt công nghiệp, loại nào mặc mát hơn cho công nhân?",
        answer:
          "Kaki T/C 80/20 (mã TH-Y-266, 235 g/m²) bền cơ học hơn, ít phai màu, rất mau khô và tối ưu chi phí cho các đợt cấp phát hàng ngàn bộ nhưng cảm giác mặc cứng và ấm hơn. Kaki T/C 65/35 (mã TH-Y-265, 235 g/m²) mềm tay và mát da hơn; WORKX® gửi cuốn mẫu cả hai mã để phòng Nhân sự và Mua hàng so trực tiếp trước khi chốt.",
        targetDivision: "protective_fabrics",
      },
      {
        group: "b2b_procurement_terms",
        sourceKeyword: "cấp đồng phục định kỳ",
        question:
          "Nhà máy 500 người tuyển thêm mỗi tháng, có hợp đồng cấp đồng phục theo quý, giữ giá cả năm và may bổ sung người mới đúng màu không?",
        answer:
          "WORKX® ký hợp đồng cấp phát định kỳ theo quý có ghi rõ thời hạn hiệu lực giá, tỷ lệ đặt cọc 30%, hóa đơn GTGT 8% và khóa mã vải TH- trong kho. Các đợt may bổ sung người mới hàng quý được cắt trên đúng sơ đồ rập CAD đã lưu của nhà máy và gửi mẫu lô vải đối màu trước khi cắt.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "qa_and_documentation",
        sourceKeyword: "kiểm hàng 2.000 bộ đồng phục",
        question:
          "Khi nhận 2.000 bộ đồng phục bảo hộ nên kiểm những gì để tránh sai size hàng loạt và lỗi đường may?",
        answer:
          "Ngay từ trước khi cắt, phòng Nhân sự nên dùng bộ áo quần mẫu thử size của WORKX® cho công nhân mặc thử để chốt bảng size chuẩn. Khi giao lô 2.000 bộ, xưởng Quận 12 bàn giao kèm báo cáo kiểm 100% thành phẩm theo bảng thông số đã duyệt, xác nhận dò kim Fe 1,2 mm và mở xưởng để đại diện bên mua kiểm tra trực tiếp trước khi xuất hàng.",
        targetDivision: "garment_manufacturing",
      },
    ],
    crossSellBridge: {
      heading: "Hợp đồng Cấp phát Định kỳ Trọn gói: Đồng phục Công nhân + Giày + Nón bảo hộ",
      summary:
        "Phòng Hành chính – Nhân sự và Mua hàng có thể gom kế hoạch cấp phát đồng phục cả năm cùng giày bảo hộ cổ thấp và nón bảo hộ vào một hợp đồng khung chia đợt theo quý để cố định hiệu lực giá và tinh gọn chứng từ kế toán.",
      suggestedBundleItems: "Đồng phục KCN TH-Y-266 / TH-Y-265 + Giày bảo hộ cổ thấp + Nón bảo hộ phân màu bộ phận",
    },
    recommendedSwatchCodes: "TH-Y-266 (Kaki T/C 80/20 235 g/m²), TH-Y-265 (Kaki T/C 65/35 235 g/m²)",
    relatedSkus: ["WX-AP-WB09", "WX-AP-S09", "WX-FW-ZM080", "WX-HH-SH103"],
  },
  {
    slug: "kho-van-va-cang",
    code: "IND-06",
    priorityTier: "A",
    primaryDivision: "safety_equipment",
    sectorName: "Kho Vận & Cảng",
    title: "Hồ Sơ Kỹ Thuật Áo Ghi-lê Phản Quang & Giày Bảo Hộ Ngành Kho Vận – Cảng | WORKX®",
    h1: "Bảo Hộ Ngành Kho Vận & Cảng: Ghi-lê Lưới Phản Quang Ca Đêm, Đồng Phục Kaki Nhẹ 195 g/m² & Giày Chống Trượt",
    metaDescription:
      "Trang bị bảo hộ cho nhân viên kho 3PL, bãi container và cảng làm việc cạnh xe nâng: ghi-lê lưới phản quang thoáng khí, giày cổ thấp mũi thép chống trượt và đồng phục kho kaki nhẹ 195 g/m² (TH-Y-107/108).",
    seoKeywords: ["áo phản quang kho vận", "đồng phục nhân viên kho", "giày bảo hộ kho bãi"],
    targetBuyerRoles: ["Trưởng kho vận (Warehouse Manager)", "Cán bộ HSE trung tâm 3PL & cảng", "Phòng Mua hàng logistics"],
    directAnswer:
      "Nhân viên kho vận, giao nhận và bốc xếp làm ca dài hoặc ca đêm cạnh xe nâng nên trang bị ghi-lê lưới phản quang thoáng khí kết hợp giày bảo hộ cổ thấp mũi thép đế chống trượt, hoặc áo đồng phục kaki nhẹ 195 g/m² (TH-Y-107, TH-Y-108, khổ 1,5 m) may sẵn băng phản quang. WORKX® duy trì tồn sẵn theo size cho các mẫu ghi-lê lưới và giày phổ biến để cấp nhanh cho lao động mới, đồng thời nhận may đồng phục kho thêu logo tại Quận 12, TP.HCM. Cấp độ phản quang theo tiêu chuẩn chỉ được công bố khi có phiếu thử nghiệm của đúng mẫu ghi-lê khách chọn.",
    specRows: [
      {
        itemAndCode: "Ghi-lê lưới phản quang kho vận (WORKX®)",
        compositionOrMaterial: "Vải lưới polyester mắt thoáng + Băng phản quang",
        weightAndDimension: "Cỡ mặc khoác ngoài áo thun/sơ mi kho",
        constructionAndQc: "Thoát hơi nóng nhanh cho ca 8–12 giờ; thay nhanh khi bám bụi kiện hàng",
        dossierStatus: "Sẵn tồn mẫu phổ biến; chỉ nêu cấp phản quang khi có phiếu thử đúng mẫu",
      },
      {
        itemAndCode: "Áo đồng phục điều vận kho (TH-Y-107 · TH-Y-108)",
        compositionOrMaterial: "Kaki nhẹ T/C 65/35 hoặc T/C 80/20",
        weightAndDimension: "Định lượng danh nghĩa 195 g/m² · Khổ 1,5 m",
        constructionAndQc: "Nhẹ hơn kaki công trường ~40 g/m²; may băng phản quang theo vị trí khách chọn",
        dossierStatus: "Kiểm 100%, dò kim Fe 1,2 mm, bảo hành 06 tháng lỗi đường may & bung phản quang",
      },
      {
        itemAndCode: "Giày bảo hộ kho vận (WORKX® cổ thấp)",
        compositionOrMaterial: "Mũi thép/chống va đập, đế chống trượt",
        weightAndDimension: "Đủ cỡ chân nam & nữ nhân viên kho",
        constructionAndQc: "Chống dập ngón chân khi va pallet/xe nâng tay và chống trượt sàn kho nhẵn",
        dossierStatus: "Đang thực hiện thủ tục chứng nhận hợp quy QCVN 36:2019/BLĐTBXH",
      },
    ],
    applicationConditions: [
      "Kho thương mại điện tử, trung tâm phân phối 3PL, kho ngoại quan và bến bãi container cần phân tách trang bị nhanh gọn cho tài xế vãng lai/nhân sự thời vụ (ghi-lê lưới rời) và nhân sự chính thức (đồng phục kho may liền phản quang + giày cổ thấp).",
    ],
    technicalBoundaries: [
      "Không tự gắn nhãn đạt cấp phản quang (Class 2 / Class 3) trên hồ sơ chung khi chưa có phiếu thử nghiệm của đúng mẫu áo/ghi-lê hoàn thiện.",
      "Găng tay bốc xếp hạt nhựa hiện chỉ chào khi bộ phận Thu mua hoàn tất xác nhận nguồn nhập và mức chứng nhận tương ứng.",
    ],
    geoFaqs: [
      {
        group: "environment_selection",
        sourceKeyword: "áo phản quang kho vận",
        question:
          "Nhân viên kho làm ca đêm cạnh xe nâng nên mặc áo phản quang loại nào để mặc cả ngày không nóng?",
        answer:
          "Trong nhà kho mái tôn không điều hòa, ghi-lê chất liệu lưới mắt thoáng có gắn dải phản quang vòng trước ngực và sau lưng là giải pháp mát nhất và giúp đèn xe nâng bắt sáng ngay từ góc khuất kệ hàng. Với nhân viên điều vận chính thức muốn gọn gàng không vướng vạt áo rời, nên may đồng phục từ kaki nhẹ 195 g/m² (TH-Y-107) có đính sẵn dải phản quang.",
        targetDivision: "safety_equipment",
      },
      {
        group: "comparison_tradeoffs",
        sourceKeyword: "ghi-lê lưới rời hay áo may sẵn phản quang",
        question:
          "Kho logistics nên cấp ghi-lê lưới phản quang rời hay may trực tiếp băng phản quang lên áo đồng phục?",
        answer:
          "Ghi-lê lưới rời có lợi thế chi phí thấp, dễ thu hồi luân chuyển cho tài xế giao hàng bên ngoài, khách ghé kho và lao động bốc xếp thời vụ theo mùa cao điểm. Trong khi đó, may liền băng phản quang lên áo đồng phục kaki nhẹ 195 g/m² giúp nhân viên kho cố định không bao giờ quên mặc đồ cảnh báo khi bước vào luồng xe nâng.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "b2b_procurement_terms",
        sourceKeyword: "gộp đồ bảo hộ kho vận một đầu mối",
        question:
          "Đặt chung ghi-lê phản quang, giày bảo hộ kho và đồng phục thêu logo tại WORKX® thì chia đợt giao hàng thế nào?",
        answer:
          "Toàn bộ đơn hàng được tổng hợp trên một báo giá gộp và một bộ hóa đơn GTGT 8% (đặt cọc 30%). Các mã ghi-lê lưới và giày bảo hộ cổ thấp có sẵn size tại kho được xuất giao ngay đợt đầu để kho vận hành ca mới, còn phần đồng phục may thêu logo sẽ giao đợt kế tiếp theo lịch chuyền Kế hoạch sản xuất xác nhận.",
        targetDivision: "safety_equipment",
      },
      {
        group: "qa_and_documentation",
        sourceKeyword: "nghiệm thu băng phản quang & đường may",
        question:
          "Khi nghiệm thu lô áo phản quang và đồng phục kho vận, bộ phận QC cần kiểm tra những điểm kỹ thuật nào?",
        answer:
          "QC kiểm tra hai đường chỉ diễu khóa mép băng phản quang không bỏ mũi, đúng vị trí mẫu duyệt (được bảo hành 06 tháng nếu bung chỉ), kèm báo cáo kiểm 100% thành phẩm và dò kim Fe 1,2 mm của xưởng Quận 12. Nếu khách hàng quốc tế của kho yêu cầu phiếu đo cấp độ phản quang trên áo thành phẩm, cần thống nhất gửi mẫu thử nghiệm độc lập ngay khi chốt đơn.",
        targetDivision: "safety_equipment",
      },
    ],
    crossSellBridge: {
      heading: "Gộp Ghi-lê Lưới + Giày Bảo Hộ Kho + Đồng Phục Điều Vận trên một báo giá",
      summary:
        "Trưởng kho và phòng Mua hàng có thể gộp suất trang bị cho cả nhân viên chính thức lẫn lao động thời vụ kho bãi (ghi-lê lưới, giày cổ thấp chống trượt, đồng phục kaki nhẹ 195 g/m² và vải dự phòng) trên một đầu mối chứng từ duy nhất.",
      suggestedBundleItems: "Ghi-lê lưới phản quang + Giày cổ thấp chống trượt + Áo đồng phục kho TH-Y-107 (195 g/m²)",
    },
    recommendedSwatchCodes: "TH-Y-107 (Kaki nhẹ T/C 65/35 195 g/m²), TH-Y-108 (Kaki nhẹ T/C 80/20 195 g/m²)",
    relatedSkus: ["WX-AP-RC001", "WX-AP-RC401", "WX-FW-ZM709", "WX-AP-S02"],
  },
  {
    slug: "dien-luc",
    code: "IND-07",
    priorityTier: "B",
    primaryDivision: "garment_manufacturing",
    sectorName: "Điện Lực",
    title: "Hồ Sơ Kỹ Thuật Đồng Phục Kỹ Thuật Ngành Điện Cotton 270 g/m² | WORKX®",
    h1: "Đồng Phục Kỹ Thuật Ngành Điện Kaki 100% Cotton 270 g/m²: Phạm Vi Áp Dụng & Giới Hạn Hồ Quang",
    metaDescription:
      "Đồng phục kỹ thuật ngành điện may từ vải kaki 100% cotton 270 g/m² (TH-Y-161, khổ 1,5 m) tại xưởng Quận 12, TP.HCM cho công việc không có rủi ro hồ quang. Nhận may theo đơn hoặc bán vải theo mét cho nhà thầu.",
    seoKeywords: ["đồng phục điện lực", "vải kaki cotton 270gsm ngành điện", "bảo hộ xây lắp điện"],
    targetBuyerRoles: ["Phòng An toàn điện", "Tổ chuyên gia chấm thầu", "Nhà thầu xây lắp điện & đơn vị trúng thầu may"],
    directAnswer:
      "Đồng phục kỹ thuật ngành điện cho các công việc không có rủi ro hồ quang điện được WORKX® may từ vải kaki 100% cotton định lượng danh nghĩa 270 g/m² (mã TH-Y-161, khổ 1,5 m) tại xưởng Quận 12, TP.HCM — nơi đã thực hiện đơn hàng bảo hộ ngành điện cho đối tác Nhật Bản. Nhà thầu xây lắp điện có thể đặt may trọn gói kèm nón và giày bảo hộ cơ học trong một báo giá, hoặc mua vải TH-Y-161 theo mét tại kho TH Textile để tự may. Hiện WORKX® chưa cung cấp quần áo chống hồ quang điện có chỉ số chịu nhiệt hồ quang và chưa chào giày bảo hộ cách điện.",
    specRows: [
      {
        itemAndCode: "Bộ đồng phục kỹ thuật ngành điện (Vải TH-Y-161)",
        compositionOrMaterial: "100% Cotton dệt chéo dày",
        weightAndDimension: "Định lượng danh nghĩa 270 g/m² · Khổ 1,5 m",
        constructionAndQc: "Lót đệm khuỷu 2 bên, túi cài bút, gắn phản quang theo HSMT; kiểm 100%, dò kim Fe 1,2 mm",
        dossierStatus: "Dùng cho công việc không có rủi ro hồ quang; bảo hành may 06 tháng",
      },
      {
        itemAndCode: "Vải Cotton 270 g/m² bán theo mét (Mã TH-Y-161)",
        compositionOrMaterial: "100% Cotton",
        weightAndDimension: "270 g/m² · Khổ 1,5 m",
        constructionAndQc: "Không áp MOQ; khung giá bậc T1 (<500 m), T2 (500–2.999 m), T3 (≥3.000 m)",
        dossierStatus: "Cấp cho đơn vị may trúng thầu; rà soát C/O & hồ sơ lô theo yêu cầu thầu",
      },
      {
        itemAndCode: "Nón bảo hộ hiện trường điện & xây lắp (WX-PPE-HH01 / WX-PPE-HH02)",
        compositionOrMaterial: "Vỏ nhựa ABS (WX-PPE-HH01) / HDPE (WX-PPE-HH02)",
        weightAndDimension: "Đai điều chỉnh vòng đầu",
        constructionAndQc: "Bảo vệ va đập cơ học khi thi công lắp dựng cột/trạm không mang điện cao thế",
        dossierStatus: "WX-PPE-HH01: phiếu thử ANSI/ISEA Z89.1-2014 Type I Class G; WX-PPE-HH02: SGS EN 397:2012+A1:2012",
      },
    ],
    applicationConditions: [
      "Đội xây lắp đường dây chưa đóng điện, nhân viên ghi chỉ số, bảo trì chiếu sáng và nhà thầu cơ điện cần đúng chất liệu kaki 100% cotton 270 g/m² dày đanh, thấm mồ hôi tốt.",
      "Các công ty may trúng gói thầu đồng phục ngành điện cần nguồn vải cotton 270 g/m² khổ 1,5 m ổn định theo bậc mét.",
    ],
    technicalBoundaries: [
      "Tuyệt đối không dùng thay thế quần áo chống hồ quang điện cho vị trí đóng cắt tủ trung/cao thế có nguy cơ phóng hồ quang (hiện kho chưa có vải chứng nhận chỉ số hồ quang).",
      "Không chào giày cách điện (6 kV / 10 kV / 18 kV) do chưa có phiếu thử nghiệm cách điện của đúng mã giày.",
      "Không công bố hợp quy Việt Nam QCVN 06:2020/BLĐTBXH cho nón bảo hộ khi chưa có giấy chứng nhận này trong hồ sơ.",
    ],
    geoFaqs: [
      {
        group: "environment_selection",
        sourceKeyword: "đồng phục điện lực",
        question:
          "Đồng phục kỹ thuật ngành điện vải kaki 100% cotton 270 g/m² dùng được cho phạm vi công việc nào và khi nào bắt buộc dùng đồ chống hồ quang?",
        answer:
          "Bộ kaki 100% cotton 270 g/m² (mã TH-Y-161, khổ 1,5 m) phù hợp cho công tác xây lắp tuyến mới, tuần tra lưới, kiểm tra công tơ và bảo trì thiết bị đã cắt điện hoàn toàn không có rủi ro hồ quang. Với thao tác đóng cắt trực tiếp trên lưới đang mang điện có nguy cơ phóng hồ quang, đơn vị bắt buộc trang bị quần áo chuyên dụng có chứng nhận chỉ số năng lượng hồ quang (hiện WORKX® chưa cung cấp dòng này).",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "comparison_tradeoffs",
        sourceKeyword: "mua vải cotton 270G tự may hay đặt may",
        question:
          "Đơn vị thực hiện gói đồng phục ngành điện nên mua vải cotton 270 g/m² về tự may hay đặt may trọn gói tại xưởng Quận 12?",
        answer:
          "Nếu đơn vị đã có chuyền may chủ động, mua vải TH-Y-161 (100% cotton 270 g/m², khổ 1,5 m) theo khung sỉ T2/T3 tại TH Textile giúp tối ưu chi phí gia công nội bộ. Trường hợp chủ đầu tư đòi hỏi kỹ thuật may đệm khuỷu, túi chuyên dụng, kiểm 100% thành phẩm và dò kim Fe 1,2 mm theo tiêu chuẩn xưởng từng may hàng điện Nhật Bản, đặt trọn gói tại WORKX® sẽ giảm rủi ro bị trả hàng khi nghiệm thu.",
        targetDivision: "protective_fabrics",
      },
      {
        group: "b2b_procurement_terms",
        sourceKeyword: "hồ sơ thầu đồng phục điện lực",
        question:
          "Gói thầu đồng phục ngành điện yêu cầu C/O, hồ sơ xuất xứ vải và mẫu đối dự thầu thì quy trình phối hợp thế nào?",
        answer:
          "Bên mời thầu hoặc đối tác gửi mục Yêu cầu kỹ thuật (Chương V) để bộ phận Đấu thầu (Yến Trinh) và Giám đốc Thương mại & Chuỗi cung ứng rà soát đối chiếu trực tiếp với hồ sơ lô hàng trước khi báo giá. Mọi cam kết về chứng từ xuất xứ có thật, thời gian may mẫu dự thầu và hóa đơn GTGT 8% được chốt bằng văn bản đúng hạn đóng thầu.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "qa_and_documentation",
        sourceKeyword: "giày và nón bảo hộ thợ điện",
        question:
          "Khi nghiệm thu nón và giày bảo hộ cho công nhân xây lắp điện cần phân biệt rõ giấy tờ thử cơ học và giấy tờ cách điện thế nào?",
        answer:
          "Giày mũi thép thông thường và nón bảo hộ công trường chủ yếu được thử va đập cơ học; nếu dùng cho thao tác cách điện cao áp phải có phiếu thử điện áp đánh thủng của đúng mã sản phẩm đó. Tại WORKX®, nón mã WX-PPE-HH01 chỉ công bố đúng phạm vi phiếu thử ANSI/ISEA Z89.1-2014 (Type I, Class G) và công ty không chào giày cách điện khi chưa có phiếu thử hợp lệ của đúng mã giày.",
        targetDivision: "safety_equipment",
      },
    ],
    crossSellBridge: {
      heading: "Gộp Đồng phục Xây lắp Điện Cotton 270 g/m² + Nón & Giày Bảo hộ Cơ học",
      summary:
        "Nhà thầu xây lắp điện (hạng mục không có hồ quang) có thể gộp quần áo kỹ thuật 100% cotton 270 g/m², giày bảo hộ cổ thấp chống đinh và nón bảo hộ có phiếu thử theo mã nội bộ vào một báo giá; hoặc đặt mua riêng vải TH-Y-161 theo mét.",
      suggestedBundleItems: "Bộ đồng phục kỹ thuật điện TH-Y-161 (270 g/m²) + Nón ABS WX-PPE-HH01 + Giày cổ thấp chống đinh",
    },
    recommendedSwatchCodes: "TH-Y-161 (100% Cotton 270 g/m², khổ 1,5 m)",
    relatedSkus: ["WX-AP-WC65", "WX-AP-S18", "WX-HH-SH188", "WX-FW-ZM082"],
  },
  {
    slug: "thuc-pham-va-duoc-pham",
    code: "IND-08",
    priorityTier: "B",
    primaryDivision: "garment_manufacturing",
    sectorName: "Thực Phẩm & Dược Phẩm (HACCP / GMP)",
    title: "Hồ Sơ Kỹ Thuật Đồng Phục Nhà Máy Thực Phẩm, Thủy Sản & Dược Phẩm (HACCP) | WORKX®",
    h1: "Đồng Phục Nhà Máy Thực Phẩm & Dược (HACCP / GMP): Thiết Kế Không Nút Rời, Không Túi Trên & Dò Kim Fe 1,2 mm",
    metaDescription:
      "Gia công đồng phục khu chế biến thực phẩm, thủy sản, dược phẩm tại Quận 12, TP.HCM: thiết kế không nút, không túi trên thắt lưng, vải màu sáng chịu giặt nóng, làm mẫu QA duyệt trước và dò kim Fe 1,2 mm 100%.",
    seoKeywords: ["đồng phục nhà máy thực phẩm", "quần áo chế biến thủy sản HACCP", "đồng phục dược phẩm GMP"],
    targetBuyerRoles: ["Trưởng phòng QA / QC thực phẩm", "Ban An toàn thực phẩm HACCP/BRC", "Mua hàng nhà máy thực phẩm – dược"],
    directAnswer:
      "Đồng phục khu sản xuất thực phẩm, thủy sản và dược phẩm theo yêu cầu vệ sinh HACCP / GMP được WORKX® may theo quy cách không nút rời, không mở túi ngoài phía trên thắt lưng, dùng vải màu sáng dễ phát hiện vết bẩn và chịu giặt nước nóng hằng ngày. Xưởng Quận 12, TP.HCM thực hiện mẫu thật để bộ phận QA của nhà máy ký duyệt trước, sau đó kiểm 100% thành phẩm và chạy qua máy dò kim từ trường chuẩn Fe 1,2 mm nhằm ngăn ngừa mảnh kim gãy lẫn vào thực phẩm. Hiện WORKX® chưa cung cấp ủng đi nước, nón lưới trùm tóc và không công bố tỷ lệ % kháng khuẩn sau giặt khi chưa có phiếu thử của đúng mã vải.",
    specRows: [
      {
        itemAndCode: "Đồng phục khu chế biến sạch HACCP/GMP (WX-APP-TP01 · Vải TH-Y-MA1)",
        compositionOrMaterial: "Kaki / Kate T/C 65/35 màu trắng, xanh sáng",
        weightAndDimension: "Khổ danh nghĩa 1,5 m (định lượng phiếu thử xác nhận theo mã)",
        constructionAndQc: "Không cúc nhựa đính chỉ, không túi trên thắt lưng, bo cổ tay kín; dò kim Fe 1,2 mm",
        dossierStatus: "May mẫu thật để QA nhà máy duyệt trước khi sản xuất hàng loạt",
      },
      {
        itemAndCode: "Trang phục QC & Phòng kiểm nghiệm (TH-Y-MA1 · TH-Y-764)",
        compositionOrMaterial: "JT65/C35 sợi xe đôi 45/2×21 dệt chéo 2/2",
        weightAndDimension: "Khổ danh nghĩa 1,5 m (định lượng phiếu thử xác nhận theo mã)",
        constructionAndQc: "Mặt vải đanh mịn hạn chế xơ sợi, nẹp che khóa/nút bấm âm chịu giặt nóng",
        dossierStatus: "Kiểm 100% thành phẩm + Báo cáo kiểm lô & xác nhận dò kim Fe 1,2 mm",
      },
      {
        itemAndCode: "Giày bảo hộ khu kho khô & Bảo trì (WORKX® cổ thấp)",
        compositionOrMaterial: "Giày bảo hộ dáng thể thao nhẹ, đế chống trượt",
        weightAndDimension: "Đủ dải cỡ chân nam & nữ",
        constructionAndQc: "Cấp cho nhân viên kho bao bì, kho thành phẩm khô và tổ cơ điện bảo trì máy",
        dossierStatus: "Đang làm hợp quy QCVN 36:2019/BLĐTBXH (không thay thế ủng cao su khu ướt)",
      },
    ],
    applicationConditions: [
      "Nhà máy chế biến thủy sản xuất khẩu, thực phẩm đóng gói, suất ăn công nghiệp và dược phẩm chuẩn bị đón đoàn đánh giá HACCP, ISO 22000, BRC hoặc khách mua Nhật Bản kiểm soát chặt dị vật kim loại.",
      "Đơn vị may phục vụ riêng cho nhà máy thực phẩm/bệnh viện có thể mua lẻ vải trắng, xanh sáng mã TH- theo mét tại TH Textile.",
    ],
    technicalBoundaries: [
      "Chưa cung cấp ủng cao su khu chế biến ướt, nón lưới trùm tóc và tạp dề PVC chống nước.",
      "Không công bố con số % kháng khuẩn sau giặt khi chưa có phiếu thử nghiệm hợp lệ của đúng mã vải; chỉ giới thiệu đúng bản chất vải dệt đanh mịn chịu giặt nhiệt công nghiệp.",
    ],
    geoFaqs: [
      {
        group: "environment_selection",
        sourceKeyword: "đồng phục nhà máy thực phẩm",
        question:
          "Đồng phục công nhân nhà máy thủy sản theo HACCP cần thiết kế thế nào: không túi trên, không nút, màu gì để dễ thấy bẩn?",
        answer:
          "Theo nguyên tắc kiểm soát dị vật của HACCP, áo khu chế biến thực phẩm hở phải bỏ toàn bộ túi ngoài phía trên thắt lưng để vật dụng cá nhân không rơi vào bồn trộn khi cúi người, đồng thời thay cúc nhựa đính chỉ bằng khóa ẩn hoặc nút bấm âm. Vải nên chọn màu trắng hoặc xanh sáng đanh mịn (như mã vải sợi xe đôi TH-Y-MA1 hoặc twill TH-Y-764, khổ danh nghĩa 1,5 m) để giám sát thấy ngay vết bẩn và giặt nóng cuối mỗi ca.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "comparison_tradeoffs",
        sourceKeyword: "vải sợi xe đôi hay kate thường",
        question:
          "Vì sao đồng phục thực phẩm và y tế giặt tẩy nhiệt cao hằng ngày nên dùng vải dệt sợi xe đôi đanh chắc thay vì vải kate mỏng mềm ngoài chợ?",
        answer:
          "Giặt tẩy công nghiệp hằng ngày với chất tẩy mạnh và sấy nóng làm các loại vải kate sợi đơn mỏng nhanh tưa lông, nhả bụi xơ sợi vào thực phẩm và rũ nhão chỉ sau vài tuần. Vải dệt chéo từ sợi xe đôi (sợi xe đôi trên mã TH-Y-MA1, khổ danh nghĩa 1,5 m) tuy sờ lần đầu đanh chắc hơn nhưng giữ mặt vải sạch ít xơ và đứng phom bền bỉ qua nhiều chu kỳ giặt.",
        targetDivision: "protective_fabrics",
      },
      {
        group: "b2b_procurement_terms",
        sourceKeyword: "làm mẫu QA duyệt đồng phục thực phẩm",
        question:
          "Quy trình may mẫu thật để phòng QA nhà máy thực phẩm kiểm duyệt trước khi đặt hàng loạt tại WORKX® diễn ra thế nào?",
        answer:
          "Phòng Kỹ thuật WORKX® tại Quận 12 may mẫu áo quần hoàn chỉnh đúng quy cách không túi trên, không nút rời trên đúng mã vải TH- đã chọn để bộ phận QA của nhà máy kiểm tra đường may, cho công nhân mặc thử thao tác và giặt thử thực tế. Chỉ khi QA ký xác nhận lên mẫu đối chuẩn, chốt lịch giao chia đợt và đặt cọc 30%, xưởng mới cắt sản xuất đại trà.",
        targetDivision: "garment_manufacturing",
      },
      {
        group: "qa_and_documentation",
        sourceKeyword: "biên bản dò kim Fe 1,2 mm",
        question:
          "Vì sao nhà máy thực phẩm xuất khẩu sang Nhật cần yêu cầu quy trình dò kim Fe 1,2 mm đối với lô đồng phục công nhân mới?",
        answer:
          "Trong khâu may công nghiệp, kim máy may gãy có thể sót lại mảnh kim nhỏ trong đường gấp quần áo mới và rơi vào thực phẩm trên băng chuyền, dẫn tới nguy cơ thu hồi lô hàng xuất khẩu. Tại xưởng VTGS / WORKX® Quận 12, 100% thành phẩm đều phải qua kiểm tra thông số và máy dò kim từ trường chuẩn Fe 1,2 mm kèm báo cáo kiểm từng lô trước khi đóng thùng.",
        targetDivision: "garment_manufacturing",
      },
    ],
    crossSellBridge: {
      heading: "Gộp Đồng phục Khu chế biến HACCP + Giày Bảo hộ Khu kho khô + Vải Y tế theo mét",
      summary:
        "Phòng Mua hàng và QA nhà máy thực phẩm – dược phẩm có thể gộp đơn may đồng phục khu sạch (dò kim Fe 1,2 mm), giày bảo hộ thể thao nhẹ cho bộ phận kho khô/bảo trì và vải mã TH- bán theo mét vào chung một báo giá và một bộ chứng từ GTGT 8%.",
      suggestedBundleItems: "Đồng phục HACCP không túi trên/không nút (WX-APP-TP01 · TH-Y-MA1) + Giày bảo hộ cổ thấp kho khô (WX-PPE-FW02)",
    },
    recommendedSwatchCodes: "TH-Y-MA1 (Kaki sợi xe đôi T65/C35), TH-Y-764 (Twill co giãn T76/R20/SP4)",
    relatedSkus: ["WX-AP-CH02", "WX-AP-J06", "WX-FW-ZM707", "WX-FW-ZM211"],
  },
];

export function findDivisionGeoBySlug(slug: string): DivisionGeoPage | undefined {
  return B2B_DIVISION_PAGES.find((d) => d.slug === slug);
}

export function findDivisionGeoByKey(key: B2bDivisionKey): DivisionGeoPage {
  return B2B_DIVISION_PAGES.find((d) => d.key === key) ?? B2B_DIVISION_PAGES[0]!;
}

export function findIndustryGeoBySlug(slug: string): IndustryGeoPage | undefined {
  return INDUSTRY_GEO_PAGES.find((i) => i.slug === slug);
}
