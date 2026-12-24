import type { EditorialArticle } from "../brand-content";
import type { Locale } from "./locales";

export interface EditorialTranslationPatch {
  readonly programCode: string;
  readonly badge: string;
  readonly dateLabel: string;
  readonly readTime: string;
  readonly title: string;
  readonly excerpt: string;
  readonly imageCaption: string;
  readonly gallery: readonly {
    readonly caption: string;
    readonly locationTag: string;
  }[];
  readonly highlights: readonly string[];
  readonly specMetrics: readonly {
    readonly label: string;
    readonly value: string;
  }[];
  readonly sections: readonly {
    readonly heading: string;
    readonly paragraphs: readonly string[];
  }[];
  readonly paragraphs: readonly string[];
}

type NonEnLocale = Exclude<Locale, "en">;

const EDITORIAL_TRANSLATIONS: Record<
  string,
  Record<NonEnLocale, EditorialTranslationPatch>
> = {
  "japanese-hashima-needle-detection-aql-quality-control": {
    vi: {
      programCode: "CHƯƠNG TRÌNH 01 · QC KHÔNG DỊ VẬT KIM LOẠI",
      badge: "QC NHÀ MÁY · 100% DÒ KIM HASHIMA",
      dateLabel: "Tháng 12/2026 · Nhà máy VTGS, Quận 12, TP.HCM",
      readTime: "6 phút đọc",
      title:
        "Sản Xuất BHLĐ Không Dị Vật Kim Loại: Bên Trong Tuyến Dò Kim Băng Tải Hashima 100% & Phòng Đóng Gói Cách Ly Tại VTGS",
      excerpt:
        "Cách VINATEX VN (VTGS) kiểm soát gãy kim chuẩn Nhật Bản, đóng túi chống ẩm trong phòng sạch và đóng thùng xuất khẩu qua cửa kính một chiều cho mọi lô trang phục bảo hộ.",
      imageCaption:
        "Mỗi sản phẩm WORKX® và đơn hàng OEM xuất khẩu đều đi qua đường hầm dò kim băng tải Hashima Nhật Bản trước khi vào khu đóng thùng.",
      gallery: [
        {
          caption:
            "Công đoạn 03 — Đường hầm cảm ứng từ băng tải Hashima Nhật Bản quét 100% sản phẩm đã đóng túi để phát hiện mảnh kim loại từ tính tới Fe 0.8–1.0 mm.",
          locationTag: "PHÒNG SẠCH QC VTGS · CỔNG DÒ KIM",
        },
        {
          caption:
            "Công đoạn 04 — Phòng cách ly cửa kính một chiều: sản phẩm đạt chuẩn Hashima trượt thẳng sang khu đóng thùng có lót túi chống ẩm xuất khẩu.",
          locationTag: "PHÒNG CÁCH LY VTGS · TUYẾN XUẤT NHẬT",
        },
        {
          caption:
            "Công đoạn 01 — Phòng hoàn thành tách biệt, nơi kỹ thuật viên VTGS kiểm tra cắt chỉ, độ bám băng phản quang và thông số đo trước khi gấp.",
          locationTag: "KHU HOÀN THÀNH VTGS · QUẬN 12",
        },
        {
          caption:
            "Công đoạn 02 — Đóng túi polybag mã vạch theo từng size trên bàn kiểm trắng, cách ly bụi và hơi ẩm trước khi đưa qua băng tải dò kim.",
          locationTag: "QC ĐÓNG TÚI VTGS · TRUY XUẤT LÔ",
        },
      ],
      highlights: [
        "100% từng sản phẩm đi qua máy dò kim băng tải Hashima chuẩn Nhật Bản",
        "Vách kính một chiều tách biệt hoàn toàn khu may/hoàn thành với khu đóng thùng xuất khẩu",
        "Nhật ký hiệu chuẩn thẻ chuẩn Fe 9 điểm hằng ngày lưu trữ theo từng PO & số lô",
        "Hồ sơ nghiệm thu trước giao hàng ISO 2859-1 (AQL 2.5 lỗi nặng / 4.0 lỗi nhẹ)",
      ],
      specMetrics: [
        { label: "DÒ KIM LOẠI", value: "100% Băng tải Hashima" },
        { label: "KIẾN TRÚC CÁCH LY", value: "Cửa kính 1 chiều" },
        { label: "TIÊU CHUẨN NGHIỆM THU", value: "ISO 2859-1 AQL 2.5" },
        { label: "MOQ XUẤT KHẨU", value: "MOQ: 300pcs / SKU" },
      ],
      sections: [
        {
          heading: "Vì Sao Kiểm Soát Kim Gãy & Dị Vật Kim Loại Sống Còn Trong BHLĐ B2B Công Nghiệp",
          paragraphs: [
            "Đối với các tập đoàn thương mại Nhật Bản, nhà máy bán dẫn châu Âu, phòng sạch dược phẩm và nhà thầu bảo dưỡng lọc hóa dầu, chỉ một đầu kim may gãy sót lại trong đường cuốn sườn cũng là rủi ro an toàn lao động và trách nhiệm sản phẩm không thể chấp nhận.",
            "Tại nhà máy VINATEX VN (VTGS) Quận 12, TP.HCM, quy trình phòng ngừa bắt đầu ngay trên chuyền may với sổ quản lý đổi kim nghiêm ngặt—thợ may phải thu hồi đủ mảnh kim gãy trước khi nhận kim mới—và kết thúc bằng bước quét tự động 100% trên băng tải Hashima.",
          ],
        },
        {
          heading: "Kiến Trúc Phòng Hoàn Thành Tách Biệt & Cửa Chuyển Tiếp Hashima Một Chiều",
          paragraphs: [
            "Thành phẩm sau may được đưa vào phòng hoàn thành khép kín, chiếu sáng tiêu chuẩn tách rời khỏi xưởng may. Nhân viên QC kiểm tra đối xứng đường may, mật độ đính bọ chịu lực và thông số kích thước trước khi gấp và hàn kín từng sản phẩm trong túi chống ẩm có mã vạch size.",
            "Mỗi túi sản phẩm sau đó chạy qua băng tải dò kim Hashima. Đầu ra của băng tải xuyên trực tiếp qua vách kính vào phòng đóng thùng không kim loại. Kéo, ghim bấm, dao rọc và vật dụng kim loại cá nhân bị cấm tuyệt đối trong khu cách ly này để loại trừ mọi nguy cơ nhiễm chéo.",
          ],
        },
        {
          heading: "Đóng Thùng Lót Chống Ẩm & Hồ Sơ Truy Xuất Lô Cho Khách Hàng EU, Mỹ, Nhật & Hàn",
          paragraphs: [
            "Bên trong phòng đóng gói cách ly, kỹ thuật viên tiếp nhận hàng đạt chuẩn từ máng trượt băng tải và đóng vào thùng carton 5 lớp có lót màng PE chống ẩm—ngăn ngưng tụ hơi ẩm nhiệt đới trên hành trình đường biển từ cảng Cát Lái (VNCLI) đi Tokyo, Busan, Rotterdam, Hamburg hoặc Los Angeles.",
            "Mọi đơn hàng B2B từ MOQ: 300pcs đều được cấp bộ hồ sơ chất lượng gồm biên bản hiệu chuẩn 9 điểm Hashima, xác nhận phụ liệu phi từ tính (khóa kéo/nút đồng hoặc nhựa kỹ thuật) và báo cáo kiểm hàng ISO 2859-1 (AQL 2.5).",
          ],
        },
      ],
      paragraphs: [
        "Tại nhà máy VINATEX VN (VTGS) Quận 12, TP.HCM, 100% trang phục WORKX® và OEM đều đi qua máy dò kim băng tải Hashima chuẩn Nhật Bản.",
        "Băng tải đầu ra xuyên qua vách kính một chiều vào phòng đóng thùng cách ly không kim loại, ngăn tuyệt đối việc lẫn hàng chưa kiểm.",
        "Mọi lô hàng từ MOQ: 300pcs được đóng thùng lót chống ẩm kèm hồ sơ truy xuất ISO 2859-1 (AQL 2.5).",
      ],
    },
    ja: {
      programCode: "プログラム 01 · ゼロ異物混入 QC体制",
      badge: "工場品質管理 · ハシマ100%検針",
      dateLabel: "2026年12月 · VTGSホーチミン市12区工場",
      readTime: "読了目安 6分",
      title:
        "異物混入ゼロのPPE製造：VTGSにおける日本製ハシマ（Hashima）100%コンベア検針と一方通行クリーンルーム梱包",
      excerpt:
        "VINATEX VN（VTGS）が徹底する日本基準の折れ針管理、密閉クリーンルームでの防湿ポリ袋包装、およびガラス隔壁ハッチを通じた一方通行カートン梱包プロセスを公開。",
      imageCaption:
        "すべてのWORKX®製品およびOEM輸出ウェアは、箱詰め前に校正済み日本製ハシマ・コンベア検針トンネルを1着ずつ通過します。",
      gallery: [
        {
          caption:
            "工程 03 — 日本製ハシマ磁気誘導コンベア検針機が袋詰め済みの全製品を走査し、Fe 0.8–1.0 mmレベルの鉄片・折れ針を100%検知。",
          locationTag: "VTGS 検針クリーンルーム · ゲート",
        },
        {
          caption:
            "工程 04 — 一方通行ガラス隔壁室：検針合格品のみが隔離梱包ゾーンへ直接排出され、防湿ライナー付き輸出カートンへ箱詰めされます。",
          locationTag: "VTGS 隔離梱包室 · 日本向け輸出ライン",
        },
        {
          caption:
            "工程 01 — 縫製ラインから隔離された仕上げ室にて、糸切り、反射テープ密着度、仕上がり寸法を全数点検。",
          locationTag: "VTGS 仕上げホール · ホーチミン12区",
        },
        {
          caption:
            "工程 02 — 白色検査台でのサイズ別バーコード付き防湿ポリ袋シール工程。検針前に粉塵と湿気を遮断します。",
          locationTag: "VTGS 個包装QC · ロット追跡",
        },
      ],
      highlights: [
        "日本製ハシマ（Hashima）コンベア検針機による全数（100%）個別スキャン",
        "縫製・仕上げ区域と輸出箱詰め区域を物理的に遮断する一方通行ガラス隔壁",
        "輸出PO・ロット番号ごとに保管される毎日の9点テストピース校正記録",
        "コンテナ積込前に発行するISO 2859-1（AQL 2.5 / 4.0）出荷前検査報告書",
      ],
      specMetrics: [
        { label: "金属・検針検査", value: "100% ハシマコンベア" },
        { label: "隔離構造", value: "一方通行ガラスハッチ" },
        { label: "抜取検査規格", value: "ISO 2859-1 AQL 2.5" },
        { label: "最小発注数量", value: "MOQ: 300pcs / SKU" },
      ],
      sections: [
        {
          heading: "産業用B2Bユニフォーム・PPEにおいて折れ針・異物管理が不可欠な理由",
          paragraphs: [
            "日本の専門商社、欧州の半導体ファブ、医薬品クリーンルーム、石油化学プラントにおいて、巻き縫い内部に残留したわずか1本の折れ針先端は重大な労災および製造物責任リスクとなります。簡易なハンディ検針器による抜取検査では数千着規模のゼロ混入を保証できません。",
            "ホーチミン市12区のVINATEX VN（VTGS）工場では、破損した針の全破片を回収・台帳照合しないと新しい針を支給しない縫製現場の針交換管理から、最終コンベア自動検針まで一貫した防止体制を敷いています。",
          ],
        },
        {
          heading: "隔壁仕上げ室とハシマ検針コンベアの一方通行パススルー設計",
          paragraphs: [
            "縫製完了品はまずメイン縫製フロアから隔離された高照度仕上げ室へ搬入されます。専任検査員が縫い目の対称性、バータック補強密度、寸法公差を確認した上で折りたたみ、サイズバーコード付き防湿ポリ袋に密封します。",
            "密封された各製品はハシマ製コンベア検針機へ投入され、コンベア出口はガラス壁を貫通して施錠された「無針カートン梱包室」へ直結しています。この隔離室内ではハサミ、ホッチキス針、金属カッター、私物金属類の持ち込みが厳禁されており、未検査品との混在を物理的に防ぎます。",
          ],
        },
        {
          heading: "防湿ライナー付き輸出カートン梱包と日本・EU・北米向けロット追跡",
          paragraphs: [
            "隔離梱包室では物流担当者が合格品を受け取り、内側にポリエチレン防湿ライナーを敷いた強化ダブルウォール輸出カートンへ梱包し、カットライ港（VNCLI）から東京・大阪・ロッテルダム・ハンブルクへの海上輸送中の結露を防止します。",
            "MOQ: 300pcsからの全B2B注文に対し、ハシマ日常9点校正ログ、非磁性付属（真鍮・樹脂ファスナー等）確認書、およびISO 2859-1（AQL 2.5）出荷前検査レポートを完備しています。",
          ],
        },
      ],
      paragraphs: [
        "VINATEX VN（VTGS）工場では、すべてのWORKX®およびOEM製品に日本製ハシマ・コンベア検針機による100%検針を実施しています。",
        "検針機出口はガラス隔壁を通過して金属持込禁止の隔離梱包室へ直結し、未検針品の混入を完全に排除します。",
        "MOQ: 300pcsより防湿カートン梱包およびISO 2859-1（AQL 2.5）ロット検査記録を提供します。",
      ],
    },
    fr: {
      programCode: "PROGRAMME 01 · CONTRÔLE QUALITÉ ZÉRO MÉTAL",
      badge: "CQ USINE · DÉTECTION HASHIMA 100 %",
      dateLabel: "Décembre 2026 · Usine VTGS, District 12 HCMC",
      readTime: "6 min de lecture",
      title:
        "Fabrication EPI Sans Contamination : Au Cœur de la Détection d’Aiguilles sur Convoyeur Hashima 100 % & Salle Propre Isolée VTGS",
      excerpt:
        "Comment VINATEX VN (VTGS) applique le protocole japonais d’élimination des aiguilles brisées, l’ensachage anti-humidité et l’encartonnage à sens unique derrière cloison vitrée.",
      imageCaption:
        "Chaque vêtement export WORKX® et OEM traverse individuellement notre tunnel japonais de détection métallique Hashima avant mise en carton.",
      gallery: [
        {
          caption:
            "Étape 03 — Tunnel d’induction magnétique japonais Hashima contrôlant 100 % des vêtements ensachés pour détecter tout fragment ferreux jusqu’à Fe 0,8–1,0 mm.",
          locationTag: "SALLE PROPRE CQ VTGS · TUNNEL HASHIMA",
        },
        {
          caption:
            "Étape 04 — Salle d’isolement à guichet vitré unidirectionnel : seuls les articles validés débouchent dans la zone d’encartonnage doublée anti-humidité.",
          locationTag: "SALLE D’ISOLEMENT VTGS · LIGNE EXPORT",
        },
        {
          caption:
            "Étape 01 — Salle de finition cloisonnée où les techniciens VTGS vérifient l’ébarbage des fils, l’adhérence rétroréfléchissante et les tolérances dimensionnelles.",
          locationTag: "ATELIER FINITION VTGS · DISTRICT 12",
        },
        {
          caption:
            "Étape 02 — Ensachage individuel codé par taille sur tables blanches d’inspection, protégeant chaque pièce de l’humidité avant détection métallique.",
          locationTag: "CQ ENSACHAGE VTGS · TRAÇABILITÉ LOT",
        },
      ],
      highlights: [
        "Contrôle unitaire à 100 % sur détecteur d’aiguilles à convoyeur japonais Hashima",
        "Cloison vitrée unidirectionnelle séparant physiquement l’atelier couture de l’encartonnage export",
        "Registre quotidien d’étalonnage 9 points (carte test Fe) archivé par commande et numéro de lot",
        "Dossier d’inspection avant expédition ISO 2859-1 (NQA / AQL 2.5 Majeur / 4.0 Mineur)",
      ],
      specMetrics: [
        { label: "DÉTECTION MÉTAL", value: "Convoyeur Hashima 100 %" },
        { label: "ARCHITECTURE ISOLEMENT", value: "Guichet Vitré 1 Sens" },
        { label: "NORME ÉCHANTILLONNAGE", value: "ISO 2859-1 AQL 2.5" },
        { label: "MOQ EXPORT", value: "MOQ: 300pcs / SKU" },
      ],
      sections: [
        {
          heading: "Pourquoi la Maîtrise des Aiguilles Brisées Est Critique en EPI B2B Industriel",
          paragraphs: [
            "Pour les centrales d’achat européennes, salles blanches semi-conducteurs ou pharmaceutiques et sites pétrochimiques, une seule pointe d’aiguille oubliée dans une couture rabattue constitue un risque HSE et de responsabilité produit inacceptable.",
            "À l’usine VINATEX VN (VTGS) d’Hô Chi Minh-Ville, la prévention débute sur ligne avec un registre strict d’échange d’aiguilles — exigeant la restitution complète des fragments d’une aiguille cassée — et s’achève par une détection automatisée à 100 % sur convoyeur.",
          ],
        },
        {
          heading: "Finition Cloisonnée et Passage Unidirectionnel Hashima Sans Contamination Croisée",
          paragraphs: [
            "Les vêtements finis entrent d’abord dans une salle de finition fermée et lumineuse, séparée des lignes de montage. Nos contrôleurs vérifient la symétrie des piqûres, la densité des points d’arrêt et le barème de mesures avant pliage sous sachet barrière anti-humidité à code-barres.",
            "Chaque sachet scellé traverse ensuite le convoyeur japonais Hashima dont la sortie débouche directement à travers une paroi vitrée dans une salle d’encartonnage verrouillée sans métal (ciseaux, agrafes et cutters strictement interdits).",
          ],
        },
        {
          heading: "Cartons Export Doublés PE & Traçabilité Lot pour Acheteurs UE, Japon & Amérique du Nord",
          paragraphs: [
            "Dans la zone isolée, les opérateurs conditionnent les pièces validées en cartons double cannelure doublés d’une gaine polyéthylène anti-condensation pour le transit maritime depuis le port de Cat Lai (VNCLI) vers Le Havre, Rotterdam, Anvers, Hambourg ou Tokyo.",
            "Dès MOQ: 300pcs, chaque commande B2B est livrée avec ses relevés d’étalonnage Hashima 9 points, la validation des accessoires amagnétiques (zips laiton/résine) et le rapport ISO 2859-1 (AQL 2.5).",
          ],
        },
      ],
      paragraphs: [
        "À l’usine VINATEX VN (VTGS) d’Hô Chi Minh-Ville, 100 % des vêtements WORKX® et OEM traversent un détecteur d’aiguilles à convoyeur japonais Hashima.",
        "La sortie du tunnel débouche derrière une cloison vitrée unidirectionnelle en salle d’encartonnage sans métal, éliminant tout mélange de lots.",
        "Chaque expédition dès MOQ: 300pcs bénéficie d’un conditionnement anti-humidité et d’un contrôle ISO 2859-1 (AQL 2.5).",
      ],
    },
    de: {
      programCode: "PROGRAMM 01 · KONTAMINATIONSFREIE QS",
      badge: "WERKS-QS · 100 % HASHIMA-NADELDETEKTION",
      dateLabel: "Dezember 2026 · VTGS-Werk, Bezirk 12 HCMC",
      readTime: "6 Min. Lesezeit",
      title:
        "Kontaminationsfreie PSA-Fertigung: Einblick in die 100 % Hashima-Durchlauf-Nadeldetektion & den Isolier-Packraum bei VTGS",
      excerpt:
        "Wie VINATEX VN (VTGS) Nadelbruchkontrolle nach japanischem Standard, Feuchtigkeitsschutz-Einzelverpackung und Einweg-Reinraumkartonierung für jede Exportcharge umsetzt.",
      imageCaption:
        "Jedes versiegelte WORKX®- und OEM-Kleidungsstück durchläuft einzeln unseren kalibrierten japanischen Hashima-Metall- und Nadeldetektionstunnel vor der Kartonierung.",
      gallery: [
        {
          caption:
            "Stufe 03 — Kalibrierter japanischer Hashima-Magnetinduktionstunnel prüft 100 % der verpackten Bekleidung auf Eisenfragmente bis Fe 0,8–1,0 mm.",
          locationTag: "VTGS QS-REINRAUM · DETEKTIONSTUNNEL",
        },
        {
          caption:
            "Stufe 04 — Einweg-Glasschleuse in den Isolierraum: Geprüfte Ware gelangt direkt in die metallfreie Packzone mit PE-Feuchtigkeitsschutzlinern.",
          locationTag: "VTGS ISOLIERRRAUM · EXPORTLINIE",
        },
        {
          caption:
            "Stufe 01 — Abgetrennter Finishing-Saal zur Kontrolle von Fadenabschnitten, Reflexbandhaftung und Maßtoleranzen vor dem Falten.",
          locationTag: "VTGS FINISHING-HALLE · BEZIRK 12",
        },
        {
          caption:
            "Stufe 02 — Größencodierte Einzelverpackung im Feuchtigkeitsschutz-Polybeutel auf weißen Prüftischen vor dem Metallscan.",
          locationTag: "VTGS POLYBAG-QS · CHARGENRÜCKVERFOLGUNG",
        },
      ],
      highlights: [
        "100 % Einzelteilprüfung auf japanischem Hashima-Durchlauf-Nadeldetektor",
        "Physische Einweg-Glastrennwand zwischen Näh-/Finishing-Bereich und Exportkartonierung",
        "Tägliches 9-Punkt-Fe-Kalibrierprotokoll archiviert je Export-Bestellung & Chargennummer",
        "ISO 2859-1 (AQL 2.5 Hauptfehler / 4.0 Nebenfehler) Prüfbericht vor Containerverladung",
      ],
      specMetrics: [
        { label: "METALLDETEKTION", value: "100 % Hashima-Tunnel" },
        { label: "ISOLIERARCHITEKTUR", value: "Einweg-Glasschleuse" },
        { label: "STICHPROBENNORM", value: "ISO 2859-1 AQL 2.5" },
        { label: "EXPORT-MOQ", value: "MOQ: 300pcs / SKU" },
      ],
      sections: [
        {
          heading: "Warum Fremdkörper- & Nadelbruchkontrolle bei Industrie-PSA unverzichtbar ist",
          paragraphs: [
            "Für europäische Halbleiterwerke, Pharma-Reinräume, Chemieanlagen und japanische Handelshäuser stellt selbst eine winzige abgebrochene Nähnadelspitze in einer Kappnaht ein inakzeptables Arbeitsschutz- und Produkthaftungsrisiko dar.",
            "Im Werk VINATEX VN (VTGS) in Ho-Chi-Minh-Stadt beginnt die Prävention an der Nählinie mit einem strengen Nadeltausch-Buch — jede beschädigte Nadel muss vollständig rekonstruiert werden — und endet mit der obligatorischen 100-%-Durchlaufdetektion.",
          ],
        },
        {
          heading: "Abgetrenntes Finishing & Einweg-Hashima-Schleuse ohne Kreuzkontamination",
          paragraphs: [
            "Fertige Bekleidung gelangt zunächst in einen geschlossenen, hell ausgeleuchteten Finishing-Raum. VTGS-Prüfer kontrollieren Nahtsymmetrie, Riegelstichdichte und Maßtabellen, bevor jedes Teil in einem Barcode-Polybeutel versiegelt wird.",
            "Das Auslaufband des japanischen Hashima-Detektors führt direkt durch eine Glaswand in einen verschlossenen, metallfreien Packraum, in dem Scheren, Heftklammern und Cuttermesser strikt verboten sind.",
          ],
        },
        {
          heading: "Feuchtigkeitsgeschützte Exportkartons & Chargendossiers für DACH, EU, USA & Japan",
          paragraphs: [
            "Im Isolierraum verpacken Logistiktechniker die freigegebene Ware in doppelwellige Überseekartons mit PE-Innenfolien gegen Kondensfeuchte auf der Seefracht ab Hafen Cat Lai (VNCLI) nach Hamburg, Bremerhaven, Rotterdam oder Tokio.",
            "Jeder B2B-Auftrag ab MOQ: 300pcs erhält ein vollständiges Qualitätsdossier inklusive täglicher 9-Punkt-Hashima-Kalibrierprotokolle, Bestätigung nichtmagnetischer Messing-/Harzverschlüsse und ISO-2859-1-Prüfbericht (AQL 2.5).",
          ],
        },
      ],
      paragraphs: [
        "Im VTGS-Werk in Ho-Chi-Minh-Stadt durchläuft jedes WORKX®- und OEM-Kleidungsstück zu 100 % einen japanischen Hashima-Durchlauf-Nadeldetektor.",
        "Über eine physische Einweg-Glasschleuse gelangt geprüfte Ware direkt in einen metallfreien Reinraum-Packbereich.",
        "Ab MOQ: 300pcs erfolgt der Versand in PE-ausgekleideten Überseekartons mit vollständiger ISO 2859-1 (AQL 2.5) Chargendokumentation.",
      ],
    },
    ko: {
      programCode: "프로그램 01 · 무이물질·무검침 QC 시스템",
      badge: "공장 품질관리 · 하시마 100% 전수 검침",
      dateLabel: "2026년 12월 · 호치민시 12구 VTGS 공장",
      readTime: "6분 분량",
      title:
        "이물질 제로(Zero) PPE 제조: VTGS 일본 하시마(Hashima) 100% 컨베이어 검침 및 일방통행 클린룸 패킹 공정",
      excerpt:
        "VINATEX VN(VTGS)이 시행하는 일본 기준 부러진 바늘 관리, 밀폐 클린룸 방습 폴리백 포장 및 유리 격벽 일방통행 수출 카톤 패킹 프로세스를 소개합니다.",
      imageCaption:
        "모든 WORKX® 및 OEM 수출 의류는 카톤 적재 전 정밀 교정된 일본 하시마(Hashima) 컨베이어 검침 터널을 100% 개별 통과합니다.",
      gallery: [
        {
          caption:
            "공정 03 — 일본 하시마 자기유도 컨베이어 검침기가 폴리백 밀봉된 완제품을 100% 전수 스캔하여 Fe 0.8–1.0 mm 미세 철편까지 검출합니다.",
          locationTag: "VTGS 검침 클린룸 · 터널 게이트",
        },
        {
          caption:
            "공정 04 — 일방통행 유리 격벽 격리실: 하시마 센서를 통과한 합격품만 방습 라이너가 내장된 수출용 카톤 패킹 구역으로 직송됩니다.",
          locationTag: "VTGS 격리 패킹룸 · 수출 라인",
        },
        {
          caption:
            "공정 01 — 봉제 라인과 분리된 마감(Finishing) 룸에서 실밥 정리, 반사 테이프 접착력 및 치수 편차를 전수 점검합니다.",
          locationTag: "VTGS 피니싱 홀 · 호치민 12구",
        },
        {
          caption:
            "공정 02 — 백색 검사대 위에서 사이즈 바코드 방습 폴리백을 개별 밀봉하여 검침 전 먼지와 습기를 차단합니다.",
          locationTag: "VTGS 폴리백 QC · 로트 추적",
        },
      ],
      highlights: [
        "일본 하시마(Hashima) 컨베이어 검침기를 통한 완제품 100% 전수 개별 스캔",
        "봉제/마감 구역과 수출 카톤 포장 구역을 물리적으로 분리하는 일방통행 유리 격벽",
        "수출 PO 및 로트 번호별로 보관되는 일일 9포인트 Fe 테스트카드 교정 일지",
        "컨테이너 적입 전 발행되는 ISO 2859-1(AQL 2.5 중결함 / 4.0 경결함) 선적 전 검사 리포트",
      ],
      specMetrics: [
        { label: "금속·검침 검사", value: "100% 하시마 컨베이어" },
        { label: "격리 아키텍처", value: "일방통행 유리 해치" },
        { label: "샘플링 검사 규격", value: "ISO 2859-1 AQL 2.5" },
        { label: "수출 최소 수량", value: "MOQ: 300pcs / SKU" },
      ],
      sections: [
        {
          heading: "산업용 B2B 작업복 및 PPE에서 부러진 바늘·금속 이물질 통제가 핵심인 이유",
          paragraphs: [
            "한국·일본 반도체 및 이차전지 클린룸, 유럽 제약 플랜트, 석유화학 현장에서 쌈솔 솔기 내부에 남은 미세한 부러진 바늘 조각 하나는 중대한 산업안전 사고와 제조물 책임 리스크로 이어집니다.",
            "호치민시 12구 VINATEX VN(VTGS) 공장에서는 파손된 바늘의 모든 파편을 회수·대조해야만 새 바늘을 지급하는 현장 바늘 관리 대장부터 최종 100% 자동 컨베이어 검침까지 이중 방어 체계를 운영합니다.",
          ],
        },
        {
          heading: "분리형 마감 클린룸과 하시마 일방통행 패스스루(Pass-Through) 설계",
          paragraphs: [
            "봉제가 완료된 의류는 메인 봉제동과 분리된 고조도 마감실로 이동하여 솔기 대칭, 바텍 보강 밀도 및 완성 치수를 검수한 뒤 사이즈 바코드가 부착된 방습 폴리백에 개별 밀봉됩니다.",
            "밀봉된 각 제품은 하시마 컨베이어 검침기를 통과하며, 컨베이어 배출구는 물리적 유리벽을 관통해 가위·스테이플러·커터칼 반입이 엄격히 금지된 무금속 격리 포장실로 직결되어 교차 오염을 원천 차단합니다.",
          ],
        },
        {
          heading: "방습 라이너 수출 카톤 포장 및 한국·일본·EU·북미 바이어용 로트 추적 도시에",
          paragraphs: [
            "격리 포장실 내부에서는 전담 물류 기술자가 합격품을 수령하여 내부 폴리에틸렌 방습 비닐이 적용된 이중 골판지 수출 카톤에 적재함으로써 깟라이항(VNCLI)에서 부산, 인천, 도쿄, 로테르담, 함부르크까지의 해상 운송 중 결로를 방지합니다.",
            "MOQ: 300pcs부터 시작하는 모든 B2B 주문에는 일일 9포인트 검침 교정 기록, 비자성 부자재(황동/수지 지퍼·스냅) 검증서 및 ISO 2859-1(AQL 2.5) 선적 전 품질 검사서가 함께 제공됩니다.",
          ],
        },
      ],
      paragraphs: [
        "VINATEX VN(VTGS) 호치민 12구 공장에서 생산되는 모든 WORKX® 및 OEM 의류는 일본 하시마 컨베이어 검침기를 100% 통과합니다.",
        "검침 터널 배출구는 일방통행 유리 격벽을 통해 금속 반입이 금지된 격리 카톤 포장실로 직결됩니다.",
        "MOQ: 300pcs부터 방습 수출 포장 및 ISO 2859-1(AQL 2.5) 품질 보증 기록을 완비해 출하합니다.",
      ],
    },
  },

  "automated-technical-workwear-manufacturing-plant-vietnam": {
    vi: {
      programCode: "CHƯƠNG TRÌNH 02 · NHÀ MÁY MAY TỰ ĐỘNG HÓA",
      badge: "NHÀ MÁY VTGS · CNC & CHUYỀN ĐIỆN TỬ",
      dateLabel: "Tháng 12/2026 · Nhà máy Quận 12, TP.HCM",
      readTime: "7 phút đọc",
      title:
        "Bên Trong Nhà Máy May Tự Động Hóa VINATEX VN (VTGS): Bàn Cắt CNC, Chuyền Máy Bruce & Hikari Chế Tác Bảo Hộ Chịu Lực Cao",
      excerpt:
        "Tham quan sàn sản xuất Quận 12, TP.HCM để thấy cách bàn trải hút chân không, cắt CNC V9E, máy 1 kim/2 kim điện tử Bruce và vắt sổ Hikari đảm bảo độ bền đồng nhất từ MOQ: 300pcs.",
      imageCaption:
        "Toàn cảnh xưởng sản xuất VTGS Quận 12: các chuyền may điện tử đồng bộ song song với hệ bàn trải vải hút chân không và máy cắt tự động CNC.",
      gallery: [
        {
          caption:
            "Dòng chảy nguyên liệu tinh gọn trên một mặt sàn: kệ vải cuộn phía sau cấp thẳng lên bàn trải & cắt CNC, chuyển bán thành phẩm trực tiếp sang các chuyền may kế cận.",
          locationTag: "NHÀ MÁY VTGS · XƯỞNG SẢN XUẤT CHÍNH",
        },
        {
          caption:
            "Hệ thống máy may 1 kim và 2 kim điện tử Bruce & Brother kiểm soát lực căng chỉ đồng đều trên vải kaki công nghiệp dày 240–400 gsm và vải chống cháy FR.",
          locationTag: "CHUYỀN 01 & 02 · LẮP RÁP ĐƯỜNG MAY CHÍNH",
        },
        {
          caption:
            "Chuyền máy vắt sổ 5 chỉ truyền động trực tiếp Hikari dưới dải đèn LED độ hoàn màu cao giúp khóa mép vải chắc chắn, không bung xơ.",
          locationTag: "CHUYỀN 03 · VẮT SỔ HIKARI & GIA CỐ",
        },
        {
          caption:
            "Ba chuyền sản xuất đồng bộ tối ưu chuyển đổi mã hàng nhanh—đáp ứng linh hoạt cả đơn đồng phục B2B 300 sản phẩm lẫn hợp đồng xuất khẩu nguyên container.",
          locationTag: "VINATEX VN · CA SẢN XUẤT ĐỒNG BỘ",
        },
      ],
      highlights: [
        "Luồng sản xuất tinh gọn 1 mặt sàn từ kệ vải cuộn tới trải chân không & cắt CNC V9E (sai số < 1.0 mm)",
        "Dàn máy điện tử truyền động trực tiếp Bruce, Brother & Hikari kiểm soát sức căng chỉ ổn định",
        "May dưỡng lập trình CNC, dán seam PU khí nóng & chần bông tự động ngay tại xưởng",
        "Cân bằng chuyền mô-đun đáp ứng MOQ: 300pcs / SKU mà vẫn giữ nguyên chuẩn đường may nặng",
      ],
      specMetrics: [
        { label: "ĐỘ CHÍNH XÁC CẮT", value: "CNC Chân không (< 1.0 mm)" },
        { label: "HỆ MÁY CHUYÊN DỤNG", value: "Bruce · Brother · Hikari" },
        { label: "CHỐNG THẤM & KHO LẠNH", value: "Ép Seam PU Khí Nóng" },
        { label: "THỜI GIAN SẢN XUẤT", value: "25–50 Ngày lịch" },
      ],
      sections: [
        {
          heading: "Thiết Kế Chuyên Biệt Cho Trang Phục Bảo Hộ Kỹ Thuật — Không Phải Xưởng Gia Công Thời Trang Mỏng",
          paragraphs: [
            "Các xưởng may thời trang thông thường thường gặp lỗi bỏ mũi, nhăn đường may hoặc lệch thông số khi xử lý vải kaki cường lực 265–400 gsm, túi gối Oxford 600D, chỉ chống cháy para-aramid và băng phản quang 50 mm.",
            "VINATEX VN (VTGS) đầu tư nhà máy Quận 12, TP.HCM chuyên sâu cho quần áo bảo hộ kỹ thuật và áo khoác chống thời tiết. Bàn trải vải dài kết hợp máy cắt chân không tự động CNC V9E giữ dung sai chi tiết dưới 1.0 mm trên mọi hệ rập EU (S–4XL), Mỹ và Nhật Bản.",
          ],
        },
        {
          heading: "Bên Trong Các Chuyền May Điện Tử Bruce, Brother & Hikari",
          paragraphs: [
            "Đội ngũ công nhân lành nghề vận hành máy may điện tử Bruce, Brother cùng chuyền vắt sổ an toàn 5 chỉ Hikari dưới hệ thống đèn LED tuyến tính không bóng đổ, quạt trần công nghiệp HVLS và làm mát áp suất dương ổn định suốt ca làm việc.",
            "Các vị trí chịu lực cao như đáy quần, túi hộp xếp ly, quai treo dụng cụ, nẹp khóa kéo đồng 2 chiều và túi đệm gối 600D đều được may lập trình dưỡng CNC và đính bọ mật độ cao, chịu được giặt công nghiệp 60–75 °C.",
          ],
        },
        {
          heading: "Năng Lực MOQ: 300pcs Linh Hoạt Cho Nhà Phân Phối Khu Vực & Tập Đoàn FDI",
          paragraphs: [
            "Nhờ kết hợp cắt tự động CNC với cân bằng chuyền mô-đun, VTGS xóa bỏ rào cản MOQ 3.000 chiếc của các nhà máy truyền thống. Nhà phân phối BHLĐ quốc tế và doanh nghiệp FDI có thể đặt bất kỳ mẫu nào trong 140 SKU WORKX® hoặc đặt OEM phối màu riêng từ MOQ: 300pcs / SKU (trộn size linh hoạt).",
            "Với dòng áo mưa EN 343 và áo khoác kho lạnh EN 342, bán thành phẩm chuyển thẳng qua trạm dán băng keo PU khí nóng và máy chần bông tự động trước khi vào phòng sạch dò kim Hashima 100%.",
          ],
        },
      ],
      paragraphs: [
        "Nhà máy VINATEX VN (VTGS) Quận 12 tích hợp kho vải cuộn, bàn trải và cắt CNC V9E (< 1.0 mm) cùng 3 chuyền may điện tử trên một mặt sàn khép kín.",
        "Hệ máy Bruce, Brother, Hikari kết hợp may dưỡng lập trình, cuốn 2 kim và ép seam PU xử lý hoàn hảo vải kỹ thuật 195–400 gsm.",
        "Mô hình chuyền mô-đun cho phép triển khai đơn hàng WORKX® và OEM từ MOQ: 300pcs / SKU với tiến độ 25–50 ngày.",
      ],
    },
    ja: {
      programCode: "プログラム 02 · 自動化ガーメント工場",
      badge: "VTGS自社工場 · CNC裁断＆ダイレクトドライブ縫製",
      dateLabel: "2026年12月 · ホーチミン市12区工場",
      readTime: "読了目安 7分",
      title:
        "VINATEX VN（VTGS）自動化縫製工場の内部：精密CNC裁断とBruce・Hikariラインが生み出す高耐久ワークウェア",
      excerpt:
        "ホーチミン市12区の生産フロアより、長尺真空延反・CNC自動裁断、Bruce電子本縫い、HikariダイレクトドライブオーバーロックがMOQ: 300pcsから安定した産業用耐久性を実現する仕組みを解説。",
      imageCaption:
        "VTGSホーチミン12区工場の俯瞰：手前に電子制御ミシンライン、奥に長尺真空延反テーブルとCNC自動裁断機を並列配置。",
      gallery: [
        {
          caption:
            "ワンフロア一貫生産フロー：後方の原反ラックから長尺延反・CNC裁断台へ直結し、裁断パーツを隣接する縫製ラインへ即座に供給。",
          locationTag: "VTGS工場 · メイン生産ベイ",
        },
        {
          caption:
            "240–400 gsmの厚手ツイルや難燃生地でも均一な糸調子を維持するBruce・Brother電子本縫い＆2本針ステーション。",
          locationTag: "ライン 01 & 02 · 本縫い・巻き縫い工程",
        },
        {
          caption:
            "高演色LEDライン照明の下、ほつれのない強固な縫い代処理を行うHikariダイレクトドライブ5本糸オーバーロックライン。",
          locationTag: "ライン 03 · Hikariオーバーロック＆補強",
        },
        {
          caption:
            "迅速な品番切り替えに対応した3本の同期縫製ライン。300着の企業ユニフォーム導入からコンテナ単位のOEM供給まで柔軟に対応。",
          locationTag: "VINATEX VN · マルチライン稼働",
        },
      ],
      highlights: [
        "原反ラックから真空延反・CNC V9E自動裁断（誤差1.0 mm未満）までのワンフロアリーン動線",
        "自動糸調子制御を備えたBruce・Brother・Hikariダイレクトドライブ工業用ミシン群",
        "プログラム式テンプレート縫製、PUホットエアシームシール、自動多針キルティングを工場内完備",
        "重作業用シーム品質を損なわずMOQ: 300pcs / SKUを実現するモジュラーライン編成",
      ],
      specMetrics: [
        { label: "裁断精度", value: "CNC真空裁断 (< 1.0 mm)" },
        { label: "縫製設備", value: "Bruce · Brother · Hikari" },
        { label: "防水・防寒加工", value: "熱風PUシームシール" },
        { label: "標準生産納期", value: "25–50 暦日" },
      ],
      sections: [
        {
          heading: "ファッション下請けではなく「産業用テクニカルワークウェア専用」に設計された工場",
          paragraphs: [
            "一般的なアパレル工場では、265–400 gsmの高強力ツイル、600Dオックスフォード膝当て、アラミド難燃糸、50 mm反射テープの縫製時に目飛びやパッカリング、サイズばらつきが頻発します。",
            "VINATEX VN（VTGS）はホーチミン市12区工場を産業用防護服・防水防寒ウェア専用として設計。原反倉庫から長尺延反台・CNC V9E真空裁断機へ直結し、欧州・米国・日本サイズグレーディングで1.0 mm未満の裁断公差を維持します。",
          ],
        },
        {
          heading: "Bruce・Brother・Hikariコンピュータ制御ミシンセルによる高耐久補強",
          paragraphs: [
            "主要縫製ラインではBruce・Brother電子本縫い機とHikariインターロック（5本糸安全縫い）機を配置し、連続LED照明とHVLS大型シーリングファン・空調ダクトにより安定した作業環境を確保しています。",
            "股ぐりガゼット、立体カーゴポケット、工具ループ、二重前立て真鍮ファスナー、600D膝パッドポケットなどの高負荷部位にはCNCテンプレート縫製と高密度バータックを施し、60–75 °Cの工業洗濯に耐える強度を実現します。",
          ],
        },
        {
          heading: "地域ディストリビューターと日系FDI工場を支える統一 MOQ: 300pcs 体制",
          paragraphs: [
            "自動CAD/CNC裁断とモジュラーライン編成の組み合わせにより、従来の大工場が課していた3,000着ロット制限を解消。全140種のWORKX®カタログ製品およびコーポレートカラー別注OEMをMOQ: 300pcs（サイズ混載可）から発注いただけます。",
            "さらにEN 343防水レインウェアやEN 342冷凍庫用防寒パーカは、同フロア内の熱風PUシームシーラーおよび自動中綿キルティング機を経て、100%ハシマ検針クリーンルームへ直行します。",
          ],
        },
      ],
      paragraphs: [
        "VTGSホーチミン12区工場は原反保管、CNC V9E真空自動裁断（公差1.0 mm未満）、3本の電子制御縫製ラインを単一フロアに統合しています。",
        "テンプレート自動縫製、2本針巻き縫い、熱風シームシールを自社内製化し、195–400 gsmの機能性素材を高精度に加工します。",
        "MOQ: 300pcs / SKUから25–50暦日で高品質なWORKX®およびOEM製品を輸出出荷します。",
      ],
    },
    fr: {
      programCode: "PROGRAMME 02 · USINE DE CONFECTION AUTOMATISÉE",
      badge: "USINE VTGS · COUPE CNC & LIGNES BRUCE / HIKARI",
      dateLabel: "Décembre 2026 · Usine District 12, HCMC",
      readTime: "7 min de lecture",
      title:
        "Au Cœur de l’Usine Automatisée VINATEX VN (VTGS) : Coupe CNC et Lignes Bruce & Hikari pour Vêtements de Travail Intensifs",
      excerpt:
        "Visitez notre atelier du District 12 à Hô Chi Minh-Ville : matelassage sous vide, coupe CNC V9E, piqueuses électroniques Bruce et surjeteuses Hikari assurant une robustesse constante dès MOQ: 300pcs.",
      imageCaption:
        "Vue panoramique de l’atelier VTGS District 12 : lignes de couture informatisées parallèles à notre table de matelassage sous vide et coupe CNC automatisée.",
      gallery: [
        {
          caption:
            "Flux lean sur un seul niveau : les racks de rouleaux alimentent directement la table de coupe CNC avant transfert immédiat des paquets vers les lignes d’assemblage.",
          locationTag: "USINE VTGS · HALL DE PRODUCTION",
        },
        {
          caption:
            "Postes informatisés Bruce et Brother simple et double aiguille garantissant une tension régulière sur croisés lourds 240–400 g/m² et tissus ignifuges.",
          locationTag: "LIGNES 01 & 02 · ASSEMBLAGE PIQÛRE PLATE",
        },
        {
          caption:
            "Ligne dédiée de surjeteuses 5 fils à entraînement direct Hikari sous éclairage LED linéaire haute précision.",
          locationTag: "LIGNE 03 · SURJET HIKARI & RENFORTS",
        },
        {
          caption:
            "Trois lignes synchronisées à changement rapide, adaptées tant aux déploiements B2B de 300 pièces qu’aux contrats distributeurs multi-conteneurs.",
          locationTag: "VINATEX VN · CADENCE MULTI-LIGNES",
        },
      ],
      highlights: [
        "Flux continu de plain-pied du stockage rouleaux à la coupe aspirante CNC V9E (tolérance < 1,0 mm)",
        "Machines électroniques à entraînement direct Bruce, Brother & Hikari à tension régulée",
        "Automates à gabarit CNC, thermocollage PU à air chaud & matelassage thermique intégrés sur site",
        "Équilibrage modulaire permettant un MOQ: 300pcs / SKU sans compromis sur les coutures renforcées",
      ],
      specMetrics: [
        { label: "PRÉCISION DE COUPE", value: "CNC Sous Vide (< 1,0 mm)" },
        { label: "PARC MACHINES", value: "Bruce · Brother · Hikari" },
        { label: "ÉTANCHÉITÉ", value: "Coutures Étanchées Air Chaud" },
        { label: "DÉLAI PRODUCTION", value: "25–50 Jours calendaires" },
      ],
      sections: [
        {
          heading: "Une Usine Conçue Spécifiquement pour le Workwear Technique — Pas la Fast-Fashion",
          paragraphs: [
            "Les ateliers d’habillement léger peinent face aux contraintes EPI : croisés haute ténacité 265–400 g/m², genouillères Oxford 600D, fils para-aramide et bandes rétroréfléchissantes 50 mm provoquent points sautés et déformations.",
            "VINATEX VN (VTGS) a dimensionné son usine du District 12 autour du vêtement professionnel et intempéries, maintenant une tolérance de coupe inférieure à 1,0 mm sur les barèmes européens (S–4XL), nord-américains et asiatiques.",
          ],
        },
        {
          heading: "Cellules Informatisées Bruce, Brother & Hikari et Renforts Lavage Industriel",
          paragraphs: [
            "Sous rampes LED continues sans ombre et ventilation industrielle HVLS, nos opérateurs assemblent chaque pièce sur piqueuses Bruce/Brother et surjeteuses 5 fils Hikari.",
            "Les zones de forte traction — soufflets d’entrejambe, poches cargo, passants porte-outils, rabats zip laiton et poches genouillères 600D — reçoivent une couture par automate à gabarit CNC et des points d’arrêt haute densité résistant au lavage tunnel 60–75 °C.",
          ],
        },
        {
          heading: "Agilité MOQ: 300pcs pour Distributeurs Régionaux & Programmes Corporate",
          paragraphs: [
            "L’alliance de la coupe CNC et de l’équilibrage modulaire supprime les minimums de 3 000 pièces des méga-usines : commandez parmi nos 140 références WORKX® ou lancez votre série OEM bicolore dès MOQ: 300pcs par SKU (tailles panachées).",
            "Les gammes pluie EN 343 et grand froid EN 342 passent directement sur nos soudeuses de bandes PU à air chaud et matelasseuses multi-aiguilles avant contrôle Hashima à 100 %.",
          ],
        },
      ],
      paragraphs: [
        "L’usine VTGS District 12 réunit stockage tissus, coupe CNC V9E (< 1,0 mm) et 3 lignes informatisées sur un plateau unique climatisé.",
        "Automates à gabarit, coutures rabattues double aiguille et étanchéité PU traitent les tissus techniques de 195 à 400 g/m².",
        "L’organisation modulaire ouvre l’accès direct usine dès MOQ: 300pcs / SKU sous 25–50 jours calendaires.",
      ],
    },
    de: {
      programCode: "PROGRAMM 02 · AUTOMATISIERTES BEKLEIDUNGSWERK",
      badge: "VTGS-WERK · CNC-ZUSCHNITT & DIREKTANTRIEBSLINIEN",
      dateLabel: "Dezember 2026 · Werk Bezirk 12, HCMC",
      readTime: "7 Min. Lesezeit",
      title:
        "Einblick in das automatisierte Bekleidungswerk VINATEX VN (VTGS): Präzisionszuschnitt sowie Bruce- & Hikari-Linien für Schwerlast-Workwear",
      excerpt:
        "Rundgang durch unsere Produktionshalle in Ho-Chi-Minh-Stadt: Vakuum-Legetische, CNC-Zuschnitt, computergesteuerte Bruce-Steppstich- und Hikari-Overlocklinien ab MOQ: 300pcs.",
      imageCaption:
        "Blick über die VTGS-Fertigungshalle im Bezirk 12: Computergesteuerte Nählinien parallel zum vollflächigen Vakuum-Lege- und CNC-Zuschnitttisch.",
      gallery: [
        {
          caption:
            "Durchgängiger Ein-Ebenen-Materialfluss: Rohwarenregale speisen direkt den langen Lege- und CNC-Schneidetisch mit direkter Übergabe an die Nählinien.",
          locationTag: "VTGS-WERK · HAUPTFERTIGUNGSHALLE",
        },
        {
          caption:
            "Computergesteuerte Bruce- und Brother-Doppelsteppstich- & Zweinadelstationen für gleichmäßige Fadenspannung bei 240–400 g/m² Köper- und FR-Geweben.",
          locationTag: "LINIE 01 & 02 · STEPPSTICH-MONTAGE",
        },
        {
          caption:
            "Dedizierte Hikari-Direktantriebs-Overlock- und Sicherheitsnahtlinie unter schattenfreier LED-Bandbeleuchtung.",
          locationTag: "LINIE 03 · HIKARI OVERLOCK & VERSTÄRKUNG",
        },
        {
          caption:
            "Drei synchronisierte Produktionslinien für schnelle Modellwechsel — ideal für 300-Stück-Firmenausstattungen bis hin zu Container-Großaufträgen.",
          locationTag: "VINATEX VN · MEHRLINIEN-BETRIEB",
        },
      ],
      highlights: [
        "Schlanker Materialfluss vom Rollenlager bis zum Vakuum-CNC-V9E-Zuschnitt (< 1,0 mm Toleranz)",
        "Computergesteuerte Bruce-, Brother- & Hikari-Direktantriebsmaschinen mit konstanter Fadenspannung",
        "Programmierbare CNC-Schablonennähte, Heißluft-PU-Nahtversiegelung & Steppwatte-Quilting im Haus",
        "Modulare Linientaktung ermöglicht MOQ: 300pcs je SKU bei voller Industrienaht-Belastbarkeit",
      ],
      specMetrics: [
        { label: "ZUSCHNITTSPRÄZISION", value: "CNC-Vakuum (< 1,0 mm)" },
        { label: "NÄHTECHNOLOGIE", value: "Bruce · Brother · Hikari" },
        { label: "WETTERSCHUTZ", value: "Heißluft-Seam-Sealing" },
        { label: "PRODUKTIONSZEIT", value: "25–50 Kalendertage" },
      ],
      sections: [
        {
          heading: "Speziell für technische Arbeitskleidung konzipiert — nicht für Fast-Fashion",
          paragraphs: [
            "Herkömmliche Modebetriebe stoßen bei 265–400 g/m² Schwergeweben, 600D-Oxford-Knietaschen, Aramid-Flammschutzgarnen und 50-mm-Reflexstreifen schnell an technische Grenzen.",
            "VINATEX VN (VTGS) hat sein Werk im Bezirk 12 gezielt auf technische Berufskleidung und Wetterschutz ausgelegt und hält auf der CNC-V9E-Vakuumanlage Schnitttoleranzen unter 1,0 mm über alle EU-, US- und Asien-Größenspiegel ein.",
          ],
        },
        {
          heading: "Computergesteuerte Bruce-, Brother- & Hikari-Nähzellen für Industriewäsche",
          paragraphs: [
            "Unter durchgehenden LED-Lichtbändern und HVLS-Klimatisierung fertigen unsere Fachkräfte auf Bruce/Brother-Steppstich- und Hikari-5-Faden-Sicherheitsnahtmaschinen.",
            "Belastungszonen wie Schrittkeile, Blasebalgtaschen, Werkzeugschlaufen, Zwei-Wege-Messingreißverschlüsse und 600D-Kniepolstertaschen werden per CNC-Schablonenautomat und Riegelstichen für 60–75 °C Industriewäsche verstärkt.",
          ],
        },
        {
          heading: "Flexible MOQ: 300pcs Kapazität für PSA-Fachhändler & Konzernprogramme",
          paragraphs: [
            "Durch automatisierten Zuschnitt und modulare Linientaktung entfällt der branchenübliche 3.000-Stück-Mindestabnahmezwang: Alle 140 WORKX®-Modelle sowie kundenindividuelle OEM-Farbkombinationen starten ab MOQ: 300pcs pro SKU (Größenmix frei).",
            "EN-343-Regenkleidung und EN-342-Tiefkühlparkas durchlaufen direkt im Werk unsere PU-Heißluft-Nahtversiegelung und Mehrnadel-Steppanlagen vor der 100-%-Hashima-Nadelprüfung.",
          ],
        },
      ],
      paragraphs: [
        "Das VTGS-Werk im Bezirk 12 vereint Stoffrollenlager, CNC-V9E-Vakuumzuschnitt (< 1,0 mm) und drei computergesteuerte Nählinien auf einer klimatisierten Ebene.",
        "Schablonenautomaten, Zweinadel-Kappnähte und PU-Heißluftversiegelung verarbeiten technische Gewebe von 195 bis 400 g/m².",
        "Modulare Linien erlauben zertifizierte WORKX®- oder Private-Label-Programme ab MOQ: 300pcs je SKU in 25–50 Kalendertagen.",
      ],
    },
    ko: {
      programCode: "프로그램 02 · 자동화 의류 제조 플랜트",
      badge: "VTGS 직영 공장 · CNC 재단 및 전자식 봉제 라인",
      dateLabel: "2026년 12월 · 호치민시 12구 공장",
      readTime: "7분 분량",
      title:
        "VINATEX VN(VTGS) 자동화 작업복 공장 투어: 정밀 CNC 진공 재단과 Bruce·Hikari 라인이 구현하는 고내구성 워크웨어",
      excerpt:
        "호치민시 12구 생산 현장의 장척 진공 연단·CNC 자동 재단기, Bruce 컴퓨터 본봉/쌍침기, Hikari 다이렉트 드라이브 오버록 라인이 MOQ: 300pcs부터 일관된 산업용 내구성을 완성하는 과정을 확인하세요.",
      imageCaption:
        "VTGS 호치민 12구 생산동 전경: 전면에 배치된 전자식 다중 봉제 라인과 후면의 장척 진공 연단 테이블 및 자동 CNC 재단 설비.",
      gallery: [
        {
          caption:
            "단일 층 린(Lean) 자재 동선: 후면 원단 랙에서 장척 연단·CNC 재단 테이블로 직결되어 재단물이 인접 봉제 라인으로 즉시 투입됩니다.",
          locationTag: "VTGS 플랜트 · 메인 생산 베이",
        },
        {
          caption:
            "240–400 gsm 고중량 산업용 트윌 및 방염(FR) 원단에서도 균일한 장력을 유지하는 Bruce 및 Brother 전자식 본봉·쌍침 라인.",
          locationTag: "라인 01 & 02 · 본봉 및 쌈솔 조립",
        },
        {
          caption:
            "고연색 선형 LED 작업등 아래 올 풀림 없는 견고한 시접 처리를 수행하는 Hikari 다이렉트 드라이브 5실 오버록 라인.",
          locationTag: "라인 03 · Hikari 오버록 및 보강",
        },
        {
          caption:
            "빠른 스타일 교체에 최적화된 3개 동기화 생산 라인으로 300벌 기업 유니폼부터 다중 컨테이너 수출 물량까지 유연하게 대응합니다.",
          locationTag: "VINATEX VN · 멀티 라인 가동",
        },
      ],
      highlights: [
        "원단 롤 랙에서 진공 연단 및 CNC V9E 자동 재단(오차 1.0 mm 미만)까지 단일 층 통합 공정",
        "자동 실 장력 제어 기능을 갖춘 Bruce, Brother 및 Hikari 다이렉트 드라이브 공업용 재봉기",
        "CNC 템플릿 자동 봉제, 핫에어 PU 테이프 심실링 및 다침 보온 퀼팅 설비 인하우스 보유",
        "고강도 산업용 봉제 사양을 유지하면서 MOQ: 300pcs / SKU 소량 다품종 생산 지원",
      ],
      specMetrics: [
        { label: "재단 정밀도", value: "CNC 진공 재단 (< 1.0 mm)" },
        { label: "봉제 설비", value: "Bruce · Brother · Hikari" },
        { label: "방수·방한 공법", value: "핫에어 PU 심실링" },
        { label: "양산 리드타임", value: "25–50 일(달력일)" },
      ],
      sections: [
        {
          heading: "일반 패션 하청이 아닌 ‘산업용 기능성 작업복 전용’으로 설계된 스마트 팩토리",
          paragraphs: [
            "일반 의류 공장은 265–400 gsm 고강도 트윌, 600D 옥스포드 무릎 패드 포켓, 파라아라미드 방염사 및 50 mm 반사 테이프 봉제 시 땀뜀, 퍼커링, 대형 사이즈 치수 틀어짐 문제를 겪기 쉽습니다.",
            "VINATEX VN(VTGS)은 호치민 12구 공장을 기술 작업복 및 방수 아우터웨어 전용으로 설계하여 유럽(S–4XL), 북미, 한국/일본 사이즈 그레이딩 전반에서 1.0 mm 미만의 CNC 재단 정밀도를 유지합니다.",
          ],
        },
        {
          heading: "컴퓨터 제어 Bruce·Brother·Hikari 봉제 셀과 산업용 세탁 내구성 보강",
          paragraphs: [
            "전 라인에 그림자 없는 선형 LED 조명과 대형 HVLS 실링팬·공조 덕트를 구축하고, 숙련된 작업자가 Bruce/Brother 전자식 재봉기와 Hikari 5실 안전 오버록 라인을 운용합니다.",
            "가랑이 거싯, 건빵 포켓, 공구 루프, 양방향 황동 지퍼 스톰 플랩, 600D 무릎 보호대 포켓 등 하중 집중 부위는 CNC 템플릿 자동 재봉과 고밀도 바텍으로 보강하여 60–75 °C 산업용 터널 세탁을 견딥니다.",
          ],
        },
        {
          heading: "지역 유통사 및 FDI 제조 법인을 위한 유연한 MOQ: 300pcs 공급 역량",
          paragraphs: [
            "자동 패턴 재단과 모듈형 라인 밸런싱을 결합해 대형 공장의 3,000장 최소 수량 장벽을 해소했습니다. 글로벌 유통사와 다국적 FDI 공장은 140종 WORKX® 전 품목 또는 맞춤 배색 OEM 유니폼을 SKU당 MOQ: 300pcs(사이즈 혼합 가능)로 발주할 수 있습니다.",
            "EN 343 방수 우의 및 EN 342 냉동창고용 방한 파카는 사내 핫에어 PU 심실링 및 자동 퀼팅 공정을 거친 뒤 100% 하시마 검침 클린룸으로 직행합니다.",
          ],
        },
      ],
      paragraphs: [
        "VTGS 호치민 12구 공장은 원단 보관, CNC V9E 진공 자동 재단(< 1.0 mm), 3개 전자식 봉제 라인을 단일 공조 플로어에 통합했습니다.",
        "자동 템플릿 봉제, 쌍침 쌈솔, 핫에어 PU 심실링 설비로 195–400 gsm 기능성 원단을 완벽히 가공합니다.",
        "모듈형 라인 설계를 통해 MOQ: 300pcs / SKU부터 25–50일 리드타임으로 수출 공급합니다.",
      ],
    },
  },

  "4-point-fabric-inspection-32-functional-textile-archive": {
    vi: {
      programCode: "CHƯƠNG TRÌNH 03 · KHO 32 MÃ VẢI CHỨC NĂNG TH-",
      badge: "PHÒNG LAB VẢI · SOI VẢI 4 ĐIỂM & 32 MÃ TH-",
      dateLabel: "Tháng 12/2026 · Kho Vải VTGS & Gian hàng M-01",
      readTime: "6 phút đọc",
      title:
        "Triệt Tiêu Lệch Màu Giữa Các Đợt Cấp Phát Đồng Phục Nhiều Năm: Bên Trong Kho 32 Mã Vải TH- & Máy Soi Vải Đèn Ngược 4 Điểm",
      excerpt:
        "Khám phá hệ kệ kho cao tầng phân lô nhuộm, móc mẫu vải vật lý VTGS gắn mã QR và máy soi vải đèn LED 4 điểm đảm bảo đồng nhất ánh màu và cơ lý cho mọi đơn hàng lặp lại.",
      imageCaption:
        "Bộ móc mẫu vải vật lý VTGS gắn mã QR ngay tại kho cuộn cao tầng—giúp khách hàng B2B tra cứu tức thì 32 mã vải chức năng TH- và hơn 70 tông màu lưu kho.",
      gallery: [
        {
          caption:
            "32 mã vải chuẩn hóa TH- lưu kho kệ cao tầng: kaki công nghiệp 3/1 dày, kaki thun co giãn cơ học, vải phòng sạch ESD lưới carbon 5 mm và kaki y tế.",
          locationTag: "KHO VẢI TH- VTGS · HƠN 70 MÀU SẴN KHO",
        },
        {
          caption:
            "Kiểm vải theo hệ thống 4 điểm ASTM D5430: cuộn vải đầu vào chạy qua bàn đèn LED chiếu ngược để phát hiện lỗi sợi, lệch khổ và sai khác màu biên–giữa trước khi cắt.",
          locationTag: "BÀN QC VẢI VTGS · ĐÈN SOI 4 ĐIỂM",
        },
        {
          caption:
            "Lưu trữ cuộn vải bọc màng PE trên hệ kệ thép tải trọng lớn cùng xe nâng điện reach-truck, bảo vệ lô nhuộm khỏi hơi ẩm, tia UV và trầy xước.",
          locationTag: "KHO CUỘN VTGS · PHÂN TÁCH LÔ NHUỘM",
        },
        {
          caption:
            "Từ kệ kho đến sàn triển lãm quốc tế: khách mua hàng châu Âu trực tiếp kiểm tra móc mẫu vải ESD và kaki công nghiệp TH- tại Gian hàng M-01 ASIAFAS 2026.",
          locationTag: "ASIAFAS 2026 · TƯỜNG VẢI GIAN M-01",
        },
      ],
      highlights: [
        "32 mã vải chức năng TH- chuẩn hóa kèm chứng chỉ OEKO-TEX® Standard 100 & hồ sơ test cơ lý",
        "100% lô vải qua máy soi đèn LED chiếu ngược 4 điểm ASTM D5430 trước khi đưa lên bàn trải",
        "Kho kệ thép cao tầng phân tách từng mẻ nhuộm trên hơn 70 màu công nghiệp & y tế chủ lực",
        "Chuyển phát nhanh móc mẫu vải VTGS gắn mã QR qua DHL/FedEx trong 24–48 giờ",
      ],
      specMetrics: [
        { label: "KHO VẢI CHUẨN HÓA", value: "32 Mã TH- · 70+ Màu" },
        { label: "QUY TRÌNH QC CUỘN", value: "Bàn Đèn LED 4 Điểm" },
        { label: "CHỨNG CHỈ ĐẦU VÀO", value: "OEKO-TEX 100 · EN 1149 · FR" },
        { label: "GỬI MẪU SWATCH", value: "24–48h DHL / FedEx" },
      ],
      sections: [
        {
          heading: "Giải Quyết Bài Toán Đau Đầu Nhất Của Thu Mua Đồng Phục B2B: Lệch Màu Đợt Bổ Sung",
          paragraphs: [
            "Mọi nhà phân phối đồng phục và giám đốc HSE đa nhà máy đều hiểu rủi ro khi mua vải trôi nổi ngoài chợ: lô hàng đặt bổ sung sau 12 tháng bị lệch ánh màu hoặc hụt định lượng gsm so với đợt đầu, gây trả hàng tốn kém.",
            "VINATEX VN (VTGS) giải quyết triệt để nhờ kho lưu trữ 32 mã vải chức năng chuẩn hóa (hệ mã TH-) trên kệ cao tầng quản lý theo số lô: từ kaki công nghiệp 195–280 gsm (70+ màu), kaki thun 248 gsm, denim thợ hàn 11.5–12.5 oz, vải ESD sợi carbon 5 mm (EN 1149-5) đến vải chống cháy 270–400 gsm (EN ISO 11612) khóa chuẩn màu quang phổ ΔE.",
          ],
        },
        {
          heading: "Quy Trình Soi Vải Đèn Ngược 4 Điểm Trước Khi Đưa Lên Bàn Cắt CNC",
          paragraphs: [
            "Trước khi xuất vải ra bàn trải, kỹ thuật viên QC chạy cuộn mẫu qua máy soi vải đèn LED nghiêng theo chuẩn ASTM D5430 4-Point System nhằm phát hiện tức thì gút sợi, sọc khổ, lỗ kim lớp phủ PU 300D hoặc lệch màu biên–giữa.",
            "Đồng thời, khổ vải thực tế, định lượng gsm và độ co giặt được ghi nhận theo từng mẻ nhuộm để phòng rập CAD hiệu chỉnh sơ đồ cắt chính xác, giữ chuẩn phom sau giặt công nghiệp 60–75 °C.",
          ],
        },
        {
          heading: "Yêu Cầu Móc Mẫu Vải Vật Lý VTGS Mã QR Trước Khi Chốt Đơn Hàng",
          paragraphs: [
            "Như trưng bày tại Gian hàng M-01 triển lãm ASIAFAS 2026, toàn bộ 32 mã vải TH- đều được đóng thành bộ móc mẫu vật lý gắn mã QR ghi rõ thành phần xơ, kiểu dệt, định lượng gsm và tiêu chuẩn đạt được.",
            "Đội ngũ thu mua có thể yêu cầu gửi móc mẫu tận văn phòng tại châu Âu, Mỹ, Nhật Bản, Hàn Quốc hoặc Trung Đông trong 24–48 giờ và ghép với bất kỳ mẫu nào trong 140 SKU WORKX® từ MOQ: 300pcs.",
          ],
        },
      ],
      paragraphs: [
        "VINATEX VN (VTGS) vận hành kho 32 mã vải chức năng TH- với hơn 70 màu kaki công nghiệp, vải ESD EN 1149-5, vải y tế OEKO-TEX® 100 và vải chống cháy EN ISO 11612.",
        "Mọi lô vải đều được kiểm tra trên máy soi đèn ngược 4 điểm ASTM D5430 trước khi chuyển sang bộ phận cắt CNC.",
        "Bộ móc mẫu vải VTGS mã QR được gửi DHL/FedEx toàn cầu trong 24–48 giờ để khóa mẫu màu chuẩn trước sản xuất (MOQ: 300pcs).",
      ],
    },
    ja: {
      programCode: "プログラム 03 · 32種 TH- 機能性生地アーカイブ",
      badge: "テキスタイルQC · 4点法検反＆32標準生地",
      dateLabel: "2026年12月 · VTGS原反倉庫＆展示ブースM-01",
      readTime: "読了目安 6分",
      title:
        "複数年ユニフォーム導入におけるロット色ブレを解消：32種 TH- 機能性生地アーカイブとLED透過4点法検反",
      excerpt:
        "高層ラック原反倉庫、QRコード付きVTGS実物スワッチハンガー、およびバックライト付き4点法検反機により、リピートB2B発注でも色調と物性の連続性を保証する仕組みを紹介。",
      imageCaption:
        "多段原反倉庫とQRコード付きVTGS公式スワッチハンガー。32種の標準化TH-機能性織物と70色以上の常備カラーへ即座にアクセス可能。",
      gallery: [
        {
          caption:
            "天井高ラックに常備された32種のTH-生地コード：高耐久3/1ツイル、メカニカルストレッチ、5 mmカーボン格子ESD生地、医療用ツイル。",
          locationTag: "VTGS 生地アーカイブ · 70色以上常備",
        },
        {
          caption:
            "ASTM D5430 4点法検反システム：裁断前に傾斜LEDライトボックス上で織りキズ、緯糸切れ、幅変動、耳〜中央の色差を検査。",
          locationTag: "VTGS 検反デスク · 4点法ライトボックス",
        },
        {
          caption:
            "ポリエチレン防湿包装を施した高層スチールラック保管と電動リーチフォークリフト荷役により、湿気・紫外線退色・擦れを防止。",
          locationTag: "VTGS 原反倉庫 · 染色ロット分別管理",
        },
        {
          caption:
            "倉庫から国際展示会へ：ASIAFAS 2026 ブースM-01にてTH- ESDおよび産業用スワッチハンガーを直接確認する欧州バイヤー。",
          locationTag: "ASIAFAS 2026 · ブースM-01 生地ウォール",
        },
      ],
      highlights: [
        "OEKO-TEX® Standard 100および試験成績書に裏付けられた32種の標準化TH-機能性生地",
        "真空延反前に必ず実施するASTM D5430バックライト4点法ロール検反",
        "産業・医療向け70色以上を染色ロット別に管理する高層パレットラック倉庫",
        "QRコード付きVTGS実物スワッチハンガーをDHL/FedExにて24–48時間以内に発送",
      ],
      specMetrics: [
        { label: "常備生地アーカイブ", value: "32種 TH- · 70色以上" },
        { label: "ロール検査基準", value: "4点法 LED検反機" },
        { label: "認証原反", value: "OEKO-TEX 100 · EN 1149 · FR" },
        { label: "スワッチ発送", value: "24–48h DHL / FedEx" },
      ],
      sections: [
        {
          heading: "法人ユニフォーム調達最大の課題「追加発注時の色ブレ（シェードドリフト）」を解決",
          paragraphs: [
            "多拠点工場やユニフォーム商社にとって、市中スポット生地調達の最大のリスクは、1年後の追加生産ロットで色味や目付（gsm）が初回納入分と微妙に異なり、現場での混用や返品が発生することです。",
            "VINATEX VN（VTGS）は、32コードの機能性テキスタイルアーカイブ（TH-シリーズ）をロット別高層ラックで自社管理し、ΔE分光測色マスター基準で色調を固定しています（195–280 gsm産業用ツイル70色以上、248 gsmストレッチツイル、11.5–12.5 oz溶接デニム、EN 1149-5 ESD生地、EN ISO 11612難燃生地）。",
          ],
        },
        {
          heading: "裁断前のバックライトLED 4点法（ASTM D5430）ロール検反プロセス",
          paragraphs: [
            "延反テーブルへ投入する前に、品質技術者が原反ロールを透過LED検反機にセットし、平置きでは見えないネップ、筬筋、300D防水コーティングのピンホール、耳〜中央の濃度差を検出します。",
            "同時に実測生地幅・gsm重量・縮率を染色ロットごとに記録し、CADパターン室が60–75 °C工業洗濯後の寸法変化を見越してマーカーを精密補正します。",
          ],
        },
        {
          heading: "正式発注前にQRコード付きVTGS実物スワッチハンガーをご請求ください",
          paragraphs: [
            "ASIAFAS 2026のブースM-01でも好評を博した通り、全TH-コードは混용率・織り組織・目付・適合規格を明記したQR付き実物スワッチハンガーとしてご用意しています。",
            "日本・欧州・北米の購買部門へ24–48時間以内にクーリエ発送し、全140種のWORKX®モデルと組み合わせてMOQ: 300pcsから量産可能です。",
          ],
        },
      ],
      paragraphs: [
        "VTGSは70色以上の産業用ツイル、EN 1149-5制電生地、OEKO-TEX® 100医療ツイル、EN ISO 11612難燃生地を含む32種TH-アーカイブを常備しています。",
        "入荷ロールはCNC裁断前にASTM D5430 4点法LED検反機で織り品質と色調均一性を検査します。",
        "QR付き実物スワッチハンガーを24–48時間以内に世界発送し、MOQ: 300pcsから安定したリピート供給を実現します。",
      ],
    },
    fr: {
      programCode: "PROGRAMME 03 · ARCHIVE 32 TISSUS FONCTIONNELS TH-",
      badge: "LABO TEXTILE · CONTRÔLE 4 POINTS & 32 TISSUS",
      dateLabel: "Décembre 2026 · Entrepôt VTGS & Stand M-01",
      readTime: "6 min de lecture",
      title:
        "Éliminer les Écarts de Nuance sur les Déploiements Pluriannuels : Archive 32 Tissus TH- & Inspection Rétroéclairée 4 Points",
      excerpt:
        "Découvrez notre entrepôt grande hauteur indexé par bain de teinture, nos liasses physiques VTGS à QR code et nos visiteuses LED 4 points garantissant la continuité colorimétrique.",
      imageCaption:
        "Liasses d’échantillons physiques VTGS à QR code au sein de notre entrepôt de rouleaux — offrant un accès direct à 32 armures techniques TH- et plus de 70 coloris suivis.",
      gallery: [
        {
          caption:
            "32 références textiles TH- standardisées sur racks grande hauteur : croisés industriels 3/1, stretch mécanique, tissus salles blanches ESD grille carbone 5 mm et croisés médicaux.",
          locationTag: "ARCHIVE TEXTILE VTGS · 70+ COLORIS",
        },
        {
          caption:
            "Contrôle rouleaux ASTM D5430 (système 4 points) sur table lumineuse inclinée pour détecter défauts de tissage, variations de laize et écarts lisière-centre avant coupe.",
          locationTag: "POSTE CQ VTGS · TABLE LUMINEUSE 4 POINTS",
        },
        {
          caption:
            "Stockage sous film polyéthylène sur palettiers lourds servis par chariot rétractable électrique, protégeant les bains de l’humidité et des UV.",
          locationTag: "ENTREPÔT ROULEAUX VTGS · SÉGRÉGATION LOTS",
        },
        {
          caption:
            "De l’entrepôt au salon international : acheteur européen examinant les liasses TH- ESD et workwear sur le Stand M-01 lors d’ASIAFAS 2026.",
          locationTag: "ASIAFAS 2026 · MUR TEXTILE STAND M-01",
        },
      ],
      highlights: [
        "32 tissus fonctionnels TH- standardisés appuyés par dossiers OEKO-TEX® Standard 100 & rapports labo",
        "Visite systématique ASTM D5430 (4 points) sur table LED rétroéclairée avant matelassage",
        "Stockage grande hauteur séparé par bain de teinture sur plus de 70 teintes industrielles & médicales",
        "Envoi express DHL/FedEx des liasses physiques VTGS à QR code sous 24 à 48 heures",
      ],
      specMetrics: [
        { label: "ARCHIVE EN STOCK", value: "32 Codes TH- · 70+ Teintes" },
        { label: "PROTOCOLE ROULEAUX", value: "Table LED 4 Points" },
        { label: "INTRANTS CERTIFIÉS", value: "OEKO-TEX 100 · EN 1149 · FR" },
        { label: "ENVOI LIASSES", value: "24–48h DHL / FedEx" },
      ],
      sections: [
        {
          heading: "Résoudre le Risque N°1 des Marchés Uniformes B2B : la Dérive Colorimétrique de Réassort",
          paragraphs: [
            "Tout distributeur EPI ou acheteur HSE multi-sites connaît le danger des achats tissus ponctuels : un réassort commandé 12 mois plus tard arrive avec une nuance ou un grammage différent du lot initial.",
            "VINATEX VN (VTGS) verrouille la continuité grâce à une archive interne de 32 références TH- (croisés 195–280 g/m² en 70+ coloris, stretch 248 g/m², denim soudure 11,5–12,5 oz, ESD carbone EN 1149-5 et ignifuges EN ISO 11612 de 270–400 g/m²) pilotée par standards spectrophotométriques ΔE.",
          ],
        },
        {
          heading: "Inspection Pré-Coupe 4 Points sur Visiteuse LED Rétroéclairée",
          paragraphs: [
            "Avant tout lancement en coupe, nos contrôleurs passent les rouleaux sur visiteuse rétroéclairée selon la norme ASTM D5430 afin de révéler grosseurs de fil, micro-perforations d’enduction 300D ou écarts de teinte bord à bord.",
            "Laize réelle, grammage et retrait lavage sont enregistrés par bain afin que le bureau CAD ajuste les placements avant lavage industriel à 60–75 °C.",
          ],
        },
        {
          heading: "Recevez Vos Liasses Physiques VTGS à QR Code Avant Validation de Commande",
          paragraphs: [
            "Présentées sur le Stand M-01 d’ASIAFAS 2026, toutes nos références TH- existent en liasses physiques indiquant composition, armure, g/m² et normes.",
            "Demandez leur expédition sous 24–48 h vers vos bureaux en Europe, au Japon ou en Amérique du Nord, puis associez-les à nos 140 modèles WORKX® dès MOQ: 300pcs.",
          ],
        },
      ],
      paragraphs: [
        "VTGS gère une archive interne de 32 tissus fonctionnels TH- couvrant plus de 70 coloris croisés, tissus ESD EN 1149-5, médicaux OEKO-TEX® 100 et ignifuges EN ISO 11612.",
        "Chaque lot est inspecté sur visiteuse LED 4 points (ASTM D5430) avant découpe CNC.",
        "Des liasses d’échantillons physiques à QR code sont expédiées par DHL/FedEx en 24–48 h dès MOQ: 300pcs.",
      ],
    },
    de: {
      programCode: "PROGRAMM 03 · 32 FUNKTIONSGEWEBE-ARCHIV (TH-)",
      badge: "TEXTILLABOR · 4-PUNKT-WARENSCHAU & 32 GEWEBE",
      dateLabel: "Dezember 2026 · VTGS-Rollenlager & Stand M-01",
      readTime: "6 Min. Lesezeit",
      title:
        "Keine Farbabweichungen bei mehrjährigen Uniform-Rollouts: Unser 32-Gewebe-TH-Archiv & die 4-Punkt-Durchlichtprüfung",
      excerpt:
        "Hochregal-Stoffrollenlager, QR-codierte physische VTGS-Farbkartenbügel und LED-Durchlicht-Warenschaumaschinen sichern Farbtreue und Reißfestigkeit bei Nachbestellungen.",
      imageCaption:
        "Offizielle QR-codierte VTGS-Stoffmusterbügel im mehrstöckigen Rollenlager — direkter Zugriff auf 32 standardisierte TH-Funktionsgewebe und über 70 Lagerfarben.",
      gallery: [
        {
          caption:
            "32 standardisierte TH-Gewebecodes im Hochregallager: schwere 3/1-Industrieköper, Stretchgewebe, 5-mm-Karbongitter-ESD-Stoffe und Medizin-Twills.",
          locationTag: "VTGS TEXTILARCHIV · 70+ LAGERFARBEN",
        },
        {
          caption:
            "ASTM D5430 4-Punkt-Rollenprüfung: Vor dem Zuschnitt laufen Rollen über das schräge LED-Durchlichtpult zur Erkennung von Webfehlern, Breiten- und Farbabweichungen.",
          locationTag: "VTGS QS-LEITSTAND · 4-PUNKT-LEUCHTPULT",
        },
        {
          caption:
            "PE-folienverpackte Rollenlagerung auf Schwerlastregalen mit Elektro-Schubmaststapler zum Schutz vor Feuchte, UV-Licht und Abrieb.",
          locationTag: "VTGS ROLLENLAGER · PARTIENTRENNUNG",
        },
        {
          caption:
            "Vom Lager auf die Fachmesse: Europäischer Einkäufer prüft physische TH-ESD- und Workwear-Musterbügel am Stand M-01 auf der ASIAFAS 2026.",
          locationTag: "ASIAFAS 2026 · STAND M-01 TEXTILWAND",
        },
      ],
      highlights: [
        "32 standardisierte TH-Funktionsgewebe mit OEKO-TEX® Standard 100 & Werksprüfzeugnissen",
        "Verbindliche ASTM-D5430-4-Punkt-Durchlichtprüfung vor der Vakuum-Legeanlage",
        "Farbpartiengetrennte Hochregallagerung über mehr als 70 Industrie- & Healthcare-Farbtöne",
        "QR-codierte physische VTGS-Stoffmusterbügel in 24–48 Stunden per DHL/FedEx zugestellt",
      ],
      specMetrics: [
        { label: "LAGERARCHIV", value: "32 TH-Codes · 70+ Farben" },
        { label: "ROLLEN-QS", value: "4-Punkt-LED-Durchlicht" },
        { label: "GEPRÜFTE GEWEBE", value: "OEKO-TEX 100 · EN 1149 · FR" },
        { label: "MUSTERVERSAND", value: "24–48h DHL / FedEx" },
      ],
      sections: [
        {
          heading: "Lösung des größten Risikos im B2B-Berufskleidungseinkauf: Farbabweichung bei Nachkauf",
          paragraphs: [
            "Jeder PSA-Händler und HSE-Einkäufer kennt das Problem wechselnder Spotmarkt-Stoffe: Eine Nachbestellung nach zwölf Monaten weicht in Farbton oder Flächengewicht (g/m²) sichtbar von der Erstausstattung ab.",
            "VINATEX VN (VTGS) verhindert dies durch ein standardisiertes 32-Code-Funktionsgewebearchiv (TH-Serie) mit spektrophotometrisch fixierten ΔE-Farbstandards — von 195–280 g/m² Köper in 70+ Farben über Stretch und Schweißerdenim bis zu EN-1149-5-ESD- und EN-ISO-11612-Flammschutzgeweben.",
          ],
        },
        {
          heading: "4-Punkt-LED-Durchlicht-Warenschau vor der CNC-Schnittfreigabe",
          paragraphs: [
            "Vor der Freigabe für den Legetisch prüfen QS-Techniker die Rollen nach dem ASTM-D5430-4-Punkte-System auf dem LED-Leuchtpult auf Garnverdickungen, Beschichtungsporen bei 300D-Wetterschutz oder Kanten-Mitte-Schattierungen.",
            "Rollenbreite, tatsächliches Flächengewicht und Krumpfwerte werden je Farbpartie protokolliert, damit die CAD-Abteilung die Schnittbilder für 60–75 °C Industriewäsche exakt kalibriert.",
          ],
        },
        {
          heading: "Fordern Sie physische QR-Stoffmusterbügel vor Ihrer Auftragsvergabe an",
          paragraphs: [
            "Wie am Stand M-01 auf der ASIAFAS 2026 präsentiert, steht jeder TH-Gewebecode als physischer QR-Musterbügel mit Faserzusammensetzung, Bindung, Grammatur und Normumfang bereit.",
            "Einkaufsteams in der DACH-Region, der EU, den USA oder Japan erhalten Musterbügel binnen 24–48 Stunden per Kurier — kombinierbar mit allen 140 WORKX®-Modellen ab MOQ: 300pcs.",
          ],
        },
      ],
      paragraphs: [
        "VTGS unterhält ein internes 32-Code-TH-Funktionsgewebearchiv mit über 70 Köperfarben, EN-1149-5-ESD-Geweben, OEKO-TEX® 100 Medizingeweben und EN-ISO-11612-Flammschutzstoffen.",
        "Eingehende Stoffrollen durchlaufen vor dem CNC-Zuschnitt eine 4-Punkt-LED-Durchlichtprüfung nach ASTM D5430.",
        "Physische QR-Stoffmusterbügel werden weltweit binnen 24–48 Stunden per DHL/FedEx versandt (MOQ: 300pcs).",
      ],
    },
    ko: {
      programCode: "프로그램 03 · 32종 TH- 기능성 원단 아카이브",
      badge: "텍스타일 랩 · 4포인트 검단 및 32종 표준 원단",
      dateLabel: "2026년 12월 · VTGS 원단 물류창고 & 부스 M-01",
      readTime: "6분 분량",
      title:
        "다년차 유니폼 추가 발주 시 탕차(색상 편차) 원천 차단: 32종 TH- 기능성 원단 아카이브 및 백라이트 4포인트 검단 시스템",
      excerpt:
        "염색 로트별로 구분된 하이베이 원단 랙, QR 코드 실물 스와치 행거, LED 역광 4포인트 검단기를 통해 반복 B2B 발주에서도 완벽한 색상 연속성과 인장 강도를 보장합니다.",
      imageCaption:
        "다단 원단 롤 창고 내 공식 QR 코드 VTGS 실물 스와치 행거 — 32종 표준 TH- 기능성 직물과 70여 가지 상시 재고 색상을 즉시 확인할 수 있습니다.",
      gallery: [
        {
          caption:
            "하이베이 랙에 상시 비축된 32종 표준 TH- 원단 코드: 고강도 3/1 산업용 트윌, 스트레치 직물, 5 mm 카본 그리드 ESD 제전 원단 및 메디컬 트윌.",
          locationTag: "VTGS 원단 아카이브 · 70+ 상시 컬러",
        },
        {
          caption:
            "ASTM D5430 4포인트 시스템 롤 검단: 재단 투입 전 경사형 LED 라이트박스 위에서 원사 뭉침, 폭 편차, 변~중앙 색상 차이를 정밀 검출합니다.",
          locationTag: "VTGS QC 데스크 · 4포인트 라이트박스",
        },
        {
          caption:
            "폴리에틸렌 방습 래핑 및 전동 리치 지게차 핸들링이 적용된 중량 스틸 파렛트 랙 보관으로 습기, 자외선 변색 및 마찰 손상을 방지합니다.",
          locationTag: "VTGS 롤 물류창고 · 염색 로트 분리",
        },
        {
          caption:
            "물류창고에서 국제 전시회까지: ASIAFAS 2026 M-01 부스에서 TH- ESD 및 산업용 스와치 행거를 직접 검토하는 유럽 바이어.",
          locationTag: "ASIAFAS 2026 · M-01 부스 원단 월",
        },
      ],
      highlights: [
        "OEKO-TEX® Standard 100 및 시험 성적서가 뒷받침하는 32종 표준화 TH- 기능성 원단",
        "진공 연단 투입 전 필수 시행하는 ASTM D5430 백라이트 LED 4포인트 롤 검단",
        "70여 종 산업·의료용 색상을 염색 로트(Dye-lot)별로 분리 적재하는 하이베이 스틸 랙",
        "QR 코드 실물 VTGS 스와치 행거 24–48시간 이내 DHL/FedEx 글로벌 특송",
      ],
      specMetrics: [
        { label: "상시 비축 아카이브", value: "32종 TH- · 70+ 컬러" },
        { label: "원단 롤 QC 규격", value: "4포인트 LED 검단기" },
        { label: "인증 원단 스펙", value: "OEKO-TEX 100 · EN 1149 · FR" },
        { label: "스와치 발송", value: "24–48h DHL / FedEx" },
      ],
      sections: [
        {
          heading: "기업 유니폼 구매의 최대 난제 ‘추가 발주 시 로트 간 색상 편차’ 해결",
          paragraphs: [
            "다수 사업장을 운영하는 HSE 구매팀과 유니폼 유통사가 겪는 가장 큰 문제는 1년 뒤 추가 발주한 작업복의 색감이나 중량(gsm)이 초기 납품분과 달라지는 현상입니다.",
            "VINATEX VN(VTGS)은 32종 표준 기능성 원단 아카이브(TH- 시리즈: 195–280 gsm 산업용 트윌 70+ 컬러, 248 gsm 스트레치 트윌, 11.5–12.5 oz 용접 데님, EN 1149-5 카본 ESD 원단, EN ISO 11612 방염 원단)를 ΔE 분광 측색 마스터 기준으로 고정 관리하여 이 문제를 근본적으로 해결합니다.",
          ],
        },
        {
          heading: "재단 투입 전 백라이트 LED 4포인트(ASTM D5430) 정밀 검단 공정",
          paragraphs: [
            "연단 테이블에 오르기 전 모든 원단 로트는 경사형 LED 투과 조명 검단기를 통과하며 평면 검사대에서 보이지 않는 미세 직조 결점, 300D 방수 코팅 핀홀, 좌우 변색 여부를 검증받습니다.",
            "동시에 실측 원단 폭, 중량 및 세탁 수축률을 로트별로 기록해 CAD 패턴실에서 60–75 °C 산업용 세탁 후 치수 변형이 없도록 마커를 정밀 보정합니다.",
          ],
        },
        {
          heading: "발주 확정 전 QR 코드가 부착된 VTGS 실물 스와치 행거를 요청하세요",
          paragraphs: [
            "ASIAFAS 2026 M-01 부스에서 선보인 모든 TH- 원단 코드는 혼용률, 직조 조직, 중량(gsm) 및 인증 범위가 표기된 실물 QR 스와치 행거로 제공됩니다.",
            "한국, 일본, 유럽, 북미 구매팀 사무실로 24–48시간 내 발송되며, 140종 WORKX® 전 모델과 결합해 MOQ: 300pcs부터 발주 가능합니다.",
          ],
        },
      ],
      paragraphs: [
        "VTGS는 70여 컬러 산업용 트윌, EN 1149-5 제전 원단, OEKO-TEX® 100 의료용 트윌, EN ISO 11612 방염 원단으로 구성된 32종 TH- 아카이브를 운영합니다.",
        "입고된 원단 롤은 CNC 재단 전 ASTM D5430 백라이트 4포인트 검단기를 통해 품질과 색상 균일도를 검증합니다.",
        "실물 QR 스와치 행거를 24–48시간 내 DHL/FedEx로 발송하여 마스터 색상을 확정한 뒤 양산합니다(MOQ: 300pcs).",
      ],
    },
  },

  "asiafas-2026-european-fr-arc-flash-workwear-inspection": {
    vi: {
      programCode: "CHƯƠNG TRÌNH 04 · CHỐNG CHÁY FR & HỒ QUANG ASIAFAS 2026",
      badge: "TRIỂN LÃM QUỐC TẾ · FR DẦU KHÍ & HỒ QUANG ĐIỆN",
      dateLabel: "Tháng 12/2026 · Triển lãm ASIAFAS & Nhà máy VTGS",
      readTime: "6 phút đọc",
      title:
        "Báo Cáo Thực Địa ASIAFAS 2026: Khách Mua Hàng Châu Âu Kiểm Định Chi Tiết Đường May Đồ Chống Cháy & Hồ Quang CAT-2 WORKX®",
      excerpt:
        "Vì sao các nhà nhập khẩu dầu khí ngoài khơi, lọc hóa dầu và điện lực châu Âu đi thẳng từ buổi kiểm tra đường may chống cháy tại gian hàng ASIAFAS 2026 xuống thẩm định chuyền may Quận 12.",
      imageCaption:
        "Kiểm định kết cấu trực tiếp tại ASIAFAS 2026: chuyên gia thu mua châu Âu kiểm tra nẹp cách nhiệt khóa kéo đồng ẩn và dải phản quang chống cháy trên bộ đồ dầu khí WORKX®.",
      gallery: [
        {
          caption:
            "Kiểm tra cận cảnh kết cấu nẹp chắn lửa kép, cổ cao bảo vệ vùng họng và băng phản quang chống cháy FR 50 mm chịu giặt công nghiệp.",
          locationTag: "ASIAFAS 2026 · KIỂM ĐỊNH KẾT CẤU MẪU",
        },
        {
          caption:
            "Đối thoại kỹ thuật trực tiếp: Ban điều hành và Merchandiser xuất khẩu VTGS rà soát định mức BOM EN ISO 11612 / NFPA 2112 cùng hệ thông số size châu Âu với khách hàng.",
          locationTag: "ASIAFAS 2026 · BÀN TƯ VẤN KỸ THUẬT VTGS",
        },
        {
          caption:
            "Chỉ 25 phút từ trung tâm triển lãm: mọi lô vải chống cháy và chống tĩnh điện đều được kiểm trên máy soi đèn ngược tại nhà máy Quận 12 trước khi trải cắt tự động.",
          locationTag: "NHÀ MÁY VTGS · QC SOI VẢI TRƯỚC CẮT",
        },
        {
          caption:
            "Thực thi trên chuyền may: máy điện tử và đường cuốn sườn 2 kim ngăn bục đường may khi co nhiệt do tia lửa cháy bùng.",
          locationTag: "NHÀ MÁY VTGS · CHUYỀN MAY ĐỒ FR CHỊU LỰC",
        },
      ],
      highlights: [
        "Hệ vải Meta-Aramid nguyên bản, C98/ESD2 chống cháy tĩnh điện (270 gsm) & 88/12 CAT-2 (12 cal/cm²)",
        "100% đường may kết cấu sử dụng chỉ para-aramid không nóng chảy khi tiếp xúc ngọn lửa",
        "Khóa kéo đồng 2 chiều hạng nặng cách ly hoàn toàn sau nẹp vải kép chống dẫn nhiệt vào da",
        "Nhà máy Quận 12 cách trung tâm TP.HCM 25 phút thuận tiện cho khách quốc tế thẩm định trong ngày",
      ],
      specMetrics: [
        { label: "TIÊU CHUẨN NHIỆT", value: "EN ISO 11612 · NFPA 2112" },
        { label: "CHỐNG HỒ QUANG", value: "CAT-2 · ATPV 12 cal/cm²" },
        { label: "KẾT CẤU ĐƯỜNG MAY", value: "Cuốn 2 Kim Chỉ Aramid" },
        { label: "SỐ LƯỢNG TỐI THIỂU", value: "MOQ: 300pcs / Mẫu" },
      ],
      sections: [
        {
          heading: "Điểm Đầu Tiên Chuyên Gia HSE Châu Âu Kiểm Tra Trên Trang Phục Chống Cháy FR",
          paragraphs: [
            "Riêng vải chống cháy đạt chuẩn chưa đủ tạo nên bộ trang phục giàn khoan hay trạm biến áp an toàn. Tại triển lãm ASIAFAS 2026 ở TP.HCM, các nhà nhập khẩu BHLĐ châu Âu lập tức lộn mặt trong bộ liền thân WORKX® để kiểm tra phụ liệu đi kèm có đồng cấp chịu nhiệt với lớp vải chính hay không.",
            "Trong sự cố cháy bùng (NFPA 2112) và bức xạ nhiệt (EN ISO 11612), chỉ may polyester thông thường nóng chảy ở khoảng 255 °C làm toác đường may. Mọi mẫu quần áo FR WORKX® đều được may bằng chỉ chịu nhiệt aramid, dải phản quang FR 50 mm và khóa kéo đồng 2 chiều có nẹp vải kép cách nhiệt.",
          ],
        },
        {
          heading: "Kết Nối Trực Tiếp Từ Gian Hàng Triển Lãm Đến Chuyền Sản Xuất Quận 12 Trong Cùng Ngày",
          paragraphs: [
            "Vì VINATEX VN (VTGS) vận hành trực tiếp nhà máy tự động hóa tại Quận 12—chỉ cách trung tâm hội chợ TP.HCM 25 phút di chuyển—khách mua quốc tế dễ dàng kết hợp xem mẫu tại gian hàng và thẩm định thực tế xưởng sản xuất ngay trong chuyến công tác.",
            "Tại xưởng, khách hàng kiểm chứng quy trình vải FR chống tĩnh điện (TH-Y-FR1 270 gsm và TH-Y-FR2 400 gsm) qua bàn đèn soi 4 điểm, cắt CNC chính xác, cuốn sườn 2 kim, đính bọ dày và dò kim băng tải Hashima 100%.",
          ],
        },
        {
          heading: "9 Mẫu Trang Phục Chống Cháy & Hồ Quang Điện WORKX® Sẵn Sàng Từ MOQ: 300pcs",
          paragraphs: [
            "Phân nhóm Chống cháy & Hồ quang của WORKX® bao gồm bộ liền thân giàn khoan Meta-Aramid (WX-AP-F13, WX-AP-F15), sơ mi & quần túi hộp điện lực 88/12 CAT-2 12 cal/cm² (WX-AP-S18, WX-AP-T39, WX-AP-F12), bộ thợ hàn (WX-CV-FR-01) và áo mưa chống cháy hóa chất EN ISO 14116 (WX-AP-RC501).",
            "Toàn bộ 9 mẫu đều nhận xuất khẩu trực tiếp hoặc gia công OEM nhãn riêng từ MOQ: 300pcs / SKU theo điều kiện FOB, CIF hoặc DDP.",
          ],
        },
      ],
      paragraphs: [
        "Tại ASIAFAS 2026 TP.HCM, các nhà phân phối BHLĐ châu Âu trực tiếp thẩm định kết cấu dòng trang phục chống cháy dầu khí và hồ quang điện CAT-2 (12 cal/cm²) của WORKX®.",
        "Các chi tiết an toàn sinh mạng gồm chỉ may para-aramid không nóng chảy, khóa kéo đồng 2 chiều nẹp cách nhiệt kép và phản quang FR 50 mm được kiểm chứng kỹ lưỡng.",
        "Cả 9 mẫu chống cháy WORKX® được sản xuất tại nhà máy Quận 12 và xuất khẩu trực tiếp từ MOQ: 300pcs.",
      ],
    },
    ja: {
      programCode: "プログラム 04 · ASIAFAS 2026 難燃・耐アークプログラム",
      badge: "国際展示会レポート · オフショア難燃＆アーク防護",
      dateLabel: "2026年12月 · ASIAFAS展示会＆VTGS工場",
      readTime: "読了目安 6分",
      title:
        "ASIAFAS 2026 現地レポート：欧州バイヤーによるWORKX® オフショア難燃服・CAT-2耐アーク防護服の構造検証と工場監査",
      excerpt:
        "なぜ海外の石油ガス・電力ユーティリティ調達責任者は、ASIAFAS 2026ブースでの難燃シーム確認の後、そのままホーチミン12区工場の製造ライン監査へ向かったのか。",
      imageCaption:
        "ASIAFAS 2026での実物構造チェック：WORKX®オフショア難燃スーツの二重ストームフラップ裏真鍮ファスナー断熱構造と難燃反射テープを確認する欧州バイヤー。",
      gallery: [
        {
          caption:
            "二重ストームフラップ前立て構造、喉元を守るハイカラー、工業洗濯対応50 mm難燃再帰反射バンドの近接検品。",
          locationTag: "ASIAFAS 2026 · 実物構造検証",
        },
        {
          caption:
            "直接技術協議：EN ISO 11612 / NFPA 2112資材仕様（BOM）および欧州サイズ規格をバイヤーと精査するVTGS経営陣・輸出マーチャンダイザー。",
          locationTag: "ASIAFAS 2026 · VTGS商談デスク",
        },
        {
          caption:
            "展示会場から車で25分：12区工場にてすべての難燃・制電原反ロットを自動延反前に透過ライトボックスで検査。",
          locationTag: "VTGS工場 · 裁断前ライトボックスQC",
        },
        {
          caption:
            "製造ライン実装：フラッシュファイア熱収縮時の縫い目破断を防ぐ電子制御2本針巻き縫いアセンブリ。",
          locationTag: "VTGS工場 · 難燃・重作業縫製ライン",
        },
      ],
      highlights: [
        "メタアラミド本質難燃、C98/ESD2制電難燃（270 gsm）、88/12 CAT-2（12 cal/cm²）耐アーク生地",
        "構造縫い目に100%パラアラミド難燃ミシン糸を使用し、火炎曝露時の糸溶融・目開きを防止",
        "肌への熱伝導を遮断する二重ストームフラップ内蔵ヘビーデューティー双方向真鍮ファスナー",
        "ホーチミン市中心部から25分の自社工場により、同日中の現地テクニカル監査に対応",
      ],
      specMetrics: [
        { label: "耐熱・防炎規格", value: "EN ISO 11612 · NFPA 2112" },
        { label: "耐アーク性能", value: "CAT-2 · ATPV 12 cal/cm²" },
        { label: "シーム構造", value: "パラアラミド糸巻き縫い" },
        { label: "最小発注ロット", value: "MOQ: 300pcs / 型番" },
      ],
      sections: [
        {
          heading: "熟練の欧州HSEバイヤーが難燃（FR）ウェアで真っ先に確認するポイント",
          paragraphs: [
            "認証済みの難燃生地を使うだけでは、適合オフショア・変電所ウェアにはなりません。ホーチミン市で開催されたASIAFAS 2026では、欧州のワークウェア輸入業者がWORKX®つなぎ服を即座に裏返し、副資材が表地と同等の耐熱等級を備えているかを確認しました。",
            "フラッシュファイア（NFPA 2112）や輻射熱（EN ISO 11612）環境下では、一般的なポリエステル縫製糸は約255 °Cで溶融し縫い目が裂けます。WORKX®の全難燃モデルはアラミド耐熱縫製糸、難燃認証50 mm反射テープ、二重フラップで肌から隔離した真鍮ファスナーを標準採用しています。",
          ],
        },
        {
          heading: "展示会商談から25分のホーチミン12区自社ライン監査へシームレスに連携",
          paragraphs: [
            "VINATEX VN（VTGS）は展示会場からわずか25分のホーチミン市12区に自社自動化工場を構えているため、海外バイヤーは同一出張内でサンプル確認から実ライン監査まで完了できます。",
            "工場ではTH-Y-FR1（270 gsm制電難燃）やTH-Y-FR2（400 gsm鋳造・溶接ツイル）の4点法検反、CNC精密裁断、2本針巻き縫い、高密度バータック、ハシマ100%検針まで全工程を確認いただけます。",
          ],
        },
        {
          heading: "全9モデルのWORKX® 難燃・耐アーク防護シリーズを MOQ: 300pcs から供給",
          paragraphs: [
            "メタアラミドつなぎ服（WX-AP-F13、WX-AP-F15）、88/12 CAT-2 12 cal/cm²電力ユーティリティシャツ＆カーゴパンツ（WX-AP-S18、WX-AP-T39、WX-AP-F12）、重溶接カバーオール（WX-CV-FR-01）、難燃防水レインオーバーオール（WX-AP-RC501）を展開。",
            "全9モデルともFOB・CIF・DDP条件にてMOQ: 300pcs / SKUから工場直販およびOEM生産に対応します。",
          ],
        },
      ],
      paragraphs: [
        "ASIAFAS 2026にて欧州PPEディストリビューターがWORKX®オフショア難燃服およびCAT-2耐アーク服の構造監査を実施しました。",
        "不融パラアラミド縫製糸、二重断熱フラップ付き真鍮ファスナー、工業洗濯対応50 mm難燃反射材などの安全設計が高く評価されました。",
        "ホーチミン12区自社工場より全9種の難燃モデルをMOQ: 300pcsから直接輸出します。",
      ],
    },
    fr: {
      programCode: "PROGRAMME 04 · PROGRAMME IGNIFUGE & ARC ASIAFAS 2026",
      badge: "SALON INTERNATIONAL · FR OFFSHORE & ARC-FLASH",
      dateLabel: "Décembre 2026 · Salon ASIAFAS & Usine VTGS",
      readTime: "6 min de lecture",
      title:
        "Reportage ASIAFAS 2026 : Audit Technique par les Acheteurs Européens des Vêtements Ignifuges & Arc-Flash CAT-2 WORKX®",
      excerpt:
        "Pourquoi les acheteurs offshore, pétrochimie et réseaux électriques sont passés directement de l’inspection des coutures FR sur notre stand ASIAFAS 2026 à l’audit de nos lignes du District 12.",
      imageCaption:
        "Inspection détaillée à ASIAFAS 2026 : un spécialiste achats européen vérifie le double rabat d’isolation thermique sur zip laiton et les bandes rétroréfléchissantes FR d’une tenue offshore WORKX®.",
      gallery: [
        {
          caption:
            "Contrôle rapproché de la géométrie du double rabat tempête, du col montant protège-gorge et des bandes rétroréfléchissantes FR 50 mm.",
          locationTag: "ASIAFAS 2026 · AUDIT COUTURES EN DIRECT",
        },
        {
          caption:
            "Dialogue ingénierie direct : direction VTGS et merchandisers export passant en revue les nomenclatures EN ISO 11612 / NFPA 2112 et barèmes européens.",
          locationTag: "ASIAFAS 2026 · BUREAU MERCHANDISING VTGS",
        },
        {
          caption:
            "À 25 minutes du parc des expositions : chaque lot textile ignifuge et antistatique est vérifié sur visiteuse rétroéclairée avant matelassage CNC.",
          locationTag: "USINE VTGS · CQ ROULEAUX PRÉ-COUPE",
        },
        {
          caption:
            "Exécution industrielle : assemblage double aiguille en coutures rabattues empêchant l’éclatement des joints sous retrait thermique flash-fire.",
          locationTag: "USINE VTGS · LIGNE COUTURES FR LOURDES",
        },
      ],
      highlights: [
        "Armures Méta-Aramide inhérent, FR antistatique C98/ESD2 (270 g/m²) & 88/12 CAT-2 (12 cal/cm²)",
        "Fil à coudre 100 % para-aramide sur coutures structurelles : aucune fusion sous flamme vive",
        "Zips laiton double curseur isolés derrière double patte évitant toute conduction thermique cutanée",
        "Usine située à 25 minutes du centre d’Hô Chi Minh-Ville pour audits techniques le jour même",
      ],
      specMetrics: [
        { label: "NORMES THERMIQUES", value: "EN ISO 11612 · NFPA 2112" },
        { label: "PROTECTION ARC", value: "CAT-2 · ATPV 12 cal/cm²" },
        { label: "COUTURES", value: "Rabattues Fil Para-Aramide" },
        { label: "COMMANDE MINIMALE", value: "MOQ: 300pcs / Modèle" },
      ],
      sections: [
        {
          heading: "Ce que les Acheteurs HSE Européens Vérifient en Premier sur un Vêtement Ignifuge",
          paragraphs: [
            "Un tissu certifié FR ne suffit pas à garantir une combinaison offshore conforme. Lors d’ASIAFAS 2026 à Hô Chi Minh-Ville, les importateurs européens ont immédiatement retourné les combinaisons WORKX® sur l’envers pour inspecter la résistance thermique des fournitures.",
            "Sous flash-fire (NFPA 2112) ou chaleur radiante (EN ISO 11612), un fil polyester fond vers 255 °C et ouvre les coutures. Chaque modèle FR WORKX® est assemblé au fil aramide thermorésistant avec bandes rétroréfléchissantes FR 50 mm et zips laiton isolés par double rabat.",
          ],
        },
        {
          heading: "Du Stand d’Exposition à Notre Ligne de Production du District 12 le Même Jour",
          paragraphs: [
            "Implantée à seulement 25 minutes du centre des congrès d’Hô Chi Minh-Ville, l’usine automatisée VINATEX VN (VTGS) permet aux acheteurs internationaux d’auditer la production réelle dès l’issue de leur visite salon.",
            "Ils y contrôlent la visite 4 points des rouleaux FR antistatiques (TH-Y-FR1 270 g/m² et TH-Y-FR2 400 g/m²), la coupe CNC, le rabattage double aiguille et la détection d’aiguilles Hashima à 100 %.",
          ],
        },
        {
          heading: "9 Modèles WORKX® Ignifuges & Arc-Flash Disponibles dès MOQ: 300pcs",
          paragraphs: [
            "Notre gamme couvre les combinaisons offshore méta-aramide (WX-AP-F13, WX-AP-F15), chemises et pantalons cargo électricien 88/12 CAT-2 12 cal/cm² (WX-AP-S18, WX-AP-T39, WX-AP-F12), combinaisons soudage (WX-CV-FR-01) et tenues pluie FR EN ISO 14116 (WX-AP-RC501).",
            "Les 9 références sont livrables en export direct ou OEM marque propre dès MOQ: 300pcs par SKU en FOB, CIF ou DDP.",
          ],
        },
      ],
      paragraphs: [
        "Lors d’ASIAFAS 2026, les distributeurs EPI européens ont audité en détail les tenues ignifuges offshore et arc-flash CAT-2 (12 cal/cm²) WORKX®.",
        "Fils para-aramide infusibles, zips laiton sous double patte isolante et bandes FR 50 mm ont validé chaque exigence HSE.",
        "Nos 9 modèles FR fabriqués au District 12 sont disponibles en direct usine dès MOQ: 300pcs.",
      ],
    },
    de: {
      programCode: "PROGRAMM 04 · ASIAFAS 2026 FLAMMSCHUTZ & STÖRLICHTBOGEN",
      badge: "FACHMESSE · OFFSHORE-FR & STÖRLICHTBOGENSCHUTZ",
      dateLabel: "Dezember 2026 · ASIAFAS Messe & VTGS-Werk",
      readTime: "6 Min. Lesezeit",
      title:
        "ASIAFAS 2026 Praxisbericht: Europäische Einkäufer prüfen WORKX® Offshore-Flammschutz- & CAT-2-Störlichtbogenkleidung bis an die Nählinie",
      excerpt:
        "Warum internationale Offshore-, Petrochemie- und Energieversorger direkt von der Nahtprüfung an unserem ASIAFAS-2026-Messestand zum Werksaudit in den Bezirk 12 wechselten.",
      imageCaption:
        "Detaillierte Nahtprüfung auf der ASIAFAS 2026: Ein europäischer Einkaufsspezialist begutachtet thermisch isolierte Messingreißverschluss-Leisten und FR-Reflexstreifen eines WORKX®-Schutzanzugs.",
      gallery: [
        {
          caption:
            "Nahprüfung der doppelten Sturmleisten-Geometrie, des hohen Kehlschutzkragens und der industriewäschetauglichen 50-mm-FR-Reflexstreifen.",
          locationTag: "ASIAFAS 2026 · LIVE-NAHTPRÜFUNG",
        },
        {
          caption:
            "Direkter Engineering-Dialog: VTGS-Geschäftsleitung und Export-Merchandiser besprechen EN ISO 11612 / NFPA 2112 Stücklisten und EU-Größenspiegel.",
          locationTag: "ASIAFAS 2026 · VTGS-BERATUNGSTISCH",
        },
        {
          caption:
            "25 Minuten vom Messegelände entfernt: Jede FR- und Antistatik-Stoffpartie wird vor dem automatischen Legen auf dem Durchlichtpult geprüft.",
          locationTag: "VTGS-WERK · DURCHLICHT-QS VOR ZUSCHNITT",
        },
        {
          caption:
            "Fertigungsumsetzung: Computergesteuerte Zweinadel-Kappnähte verhindern ein Aufplatzen der Nähte bei thermischer Flash-Fire-Schrumpfung.",
          locationTag: "VTGS-WERK · FR-SCHWERLASTNAHTLINIE",
        },
      ],
      highlights: [
        "Inhärentes Meta-Aramid, antistatischer C98/ESD2-FR-Köper (270 g/m²) & 88/12 CAT-2 (12 cal/cm²) Gewebe",
        "100 % Para-Aramid-Nähgarn an allen Strukturnähten — kein Schmelzen bei Stichflammenkontakt",
        "Schwere Zwei-Wege-Messingreißverschlüsse hinter doppelten Sturmleisten gegen Haut-Wärmeleitung",
        "Eigenes Werk nur 25 Minuten vom Zentrum Ho-Chi-Minh-Stadts für taggleiche Käufer-Audits",
      ],
      specMetrics: [
        { label: "HITZENORMEN", value: "EN ISO 11612 · NFPA 2112" },
        { label: "STÖRLICHTBOGEN", value: "CAT-2 · ATPV 12 cal/cm²" },
        { label: "NAHTAUFBAU", value: "Para-Aramid-Kappnähte" },
        { label: "MINDESTMENGE", value: "MOQ: 300pcs / Modell" },
      ],
      sections: [
        {
          heading: "Worauf erfahrene europäische HSE-Einkäufer bei Flammschutzkleidung zuerst achten",
          paragraphs: [
            "Zertifiziertes Flammschutzgewebe allein ergibt noch keinen sicheren Offshore- oder Umspannwerksanzug. Auf der ASIAFAS 2026 drehten europäische PSA-Importeure WORKX®-Overalls sofort auf links, um die Hitzebeständigkeit sämtlicher Zutaten zu prüfen.",
            "Bei Stichflammen (NFPA 2112) und Strahlungshitze (EN ISO 11612) schmilzt herkömmliches Polyestergarn bei rund 255 °C. Jedes WORKX®-FR-Modell wird daher konsequent mit hitzebeständigem Aramidgarn, FR-zertifizierten 50-mm-Reflexstreifen und doppelt abgedeckten Zwei-Wege-Messingreißverschlüssen gefertigt.",
          ],
        },
        {
          heading: "Nahtloser Übergang vom Messestand an unsere Fertigungslinie im Bezirk 12",
          paragraphs: [
            "Da VINATEX VN (VTGS) sein eigenes automatisiertes Bekleidungswerk nur 25 Fahrminuten vom Messezentrum Ho-Chi-Minh-Stadts entfernt betreibt, verbinden internationale Einkäufer Musterprüfung und Live-Werksaudit am selben Reisetag.",
            "Vor Ort auditieren Kunden die 4-Punkt-Durchlichtkontrolle antistatischer FR-Rollen (TH-Y-FR1 270 g/m² und TH-Y-FR2 400 g/m²), den CNC-Zuschnitt, Zweinadel-Kappnähte und die 100-%-Hashima-Nadeldetektion.",
          ],
        },
        {
          heading: "9 konstruierte WORKX® Flammschutz- & Störlichtbogenmodelle ab MOQ: 300pcs",
          paragraphs: [
            "Unser Sortiment umfasst inhärente Meta-Aramid-Overalls (WX-AP-F13, WX-AP-F15), 88/12 CAT-2 12 cal/cm² Versorgerhemden und Bundhosen (WX-AP-S18, WX-AP-T39, WX-AP-F12), Schweißeroveralls (WX-CV-FR-01) sowie flammhemmende EN-343/14116-Regenkleidung (WX-AP-RC501).",
            "Alle 9 Modelle sind im Direktimport oder als Private-Label-OEM ab MOQ: 300pcs je SKU unter FOB, CIF oder DDP lieferbar.",
          ],
        },
      ],
      paragraphs: [
        "Auf der ASIAFAS 2026 unterzogen europäische PSA-Händler die WORKX® Offshore-Flammschutz- und CAT-2-Störlichtbogenkleidung intensiven Konstruktionsprüfungen.",
        "Nichtschmelzende Para-Aramid-Nähte, thermisch isolierte Messingreißverschlüsse und 50-mm-FR-Reflexbänder erfüllten höchste HSE-Anforderungen.",
        "Alle 9 FR-Modelle aus unserem Werk im Bezirk 12 sind ab MOQ: 300pcs direkt ab Werk verfügbar.",
      ],
    },
    ko: {
      programCode: "프로그램 04 · ASIAFAS 2026 방염(FR) 및 아크플래시 프로그램",
      badge: "국제 전시회 리포트 · 해양 방염복 & 전기 아크 방호",
      dateLabel: "2026년 12월 · ASIAFAS 전시회 & VTGS 공장",
      readTime: "6분 분량",
      title:
        "ASIAFAS 2026 현장 리포트: 유럽 바이어의 WORKX® 해양 방염복 및 CAT-2 아크플래시 방호복 솔기 해체 검수와 공장 실사",
      excerpt:
        "유럽 해양 플랜트·석유화학·전력 유틸리티 바이어들이 ASIAFAS 2026 부스에서 방염 봉제 사양을 확인한 직후 호치민 12구 공장 생산 라인 실사로 직행한 이유를 분석합니다.",
      imageCaption:
        "ASIAFAS 2026 현장 정밀 검수: 유럽 구매 전문가가 WORKX® 해양 방염 슈트의 이중 스톰 플랩 내부 황동 지퍼 열차단 구조와 FR 반사 테이프를 점검하고 있습니다.",
      gallery: [
        {
          caption:
            "이중 스톰 플랩 여밈 구조, 목 보호 하이칼라 및 산업용 세탁 등급 50 mm 방염(FR) 재귀반사 밴드 근접 검수.",
          locationTag: "ASIAFAS 2026 · 실물 봉제 구조 검증",
        },
        {
          caption:
            "직접 엔지니어링 미팅: EN ISO 11612 / NFPA 2112 자재 명세서(BOM)와 유럽 사이즈 스펙을 바이어와 검토하는 VTGS 경영진 및 수출 머천다이저.",
          locationTag: "ASIAFAS 2026 · VTGS 기술 상담 데스크",
        },
        {
          caption:
            "전시장에서 차량 25분 거리: 호치민 12구 공장에서 모든 방염·제전 원단 로트를 자동 연단 전 백라이트 검단기로 전수 확인합니다.",
          locationTag: "VTGS 플랜트 · 재단 전 라이트박스 QC",
        },
        {
          caption:
            "생산 라인 구현: 돌발 화염(Flash-fire) 열수축 시 솔기 파열을 방지하는 컴퓨터 제어 쌍침 쌈솔 봉제 공정.",
          locationTag: "VTGS 플랜트 · 방염 중량 봉제 라인",
        },
      ],
      highlights: [
        "고유 방염 메타아라미드, C98/ESD2 제전 방염(270 gsm) 및 88/12 CAT-2(12 cal/cm²) 아크 방호 직물",
        "화염 노출 시 실이 녹아 솔기가 터지는 것을 막는 100% 파라아라미드 구조 봉제사 적용",
        "피부 열전도를 차단하도록 이중 스톰 플랩 뒤에 격리 설계된 중량 양방향 황동 지퍼",
        "호치민 도심에서 25분 거리의 직영 공장으로 당일 바이어 기술 실사(Audit) 완벽 지원",
      ],
      specMetrics: [
        { label: "내열·방염 규격", value: "EN ISO 11612 · NFPA 2112" },
        { label: "아크플래시 등급", value: "CAT-2 · ATPV 12 cal/cm²" },
        { label: "솔기 봉제 구조", value: "파라아라미드 쌍침 쌈솔" },
        { label: "최소 주문 수량", value: "MOQ: 300pcs / 스타일" },
      ],
      sections: [
        {
          heading: "숙련된 유럽 HSE 바이어가 방염(FR) 작업복에서 가장 먼저 확인하는 디테일",
          paragraphs: [
            "인증받은 방염 원단만으로는 안전한 해양 플랜트·변전소 방호복이 완성되지 않습니다. 호치민 ASIAFAS 2026 현장에서 유럽 작업복 수입사들은 즉시 WORKX® 커버올의 안쪽을 뒤집어 부자재가 겉감과 동일한 내열 등급을 갖췄는지 확인했습니다.",
            "순간 화염(NFPA 2112) 및 복사열(EN ISO 11612) 사고 시 일반 폴리에스터 봉제사는 약 255 °C에서 녹아내려 솔기가 벌어집니다. 모든 WORKX® FR 의류는 내열 아라미드 재봉사, FR 인증 50 mm 반사 밴드, 이중 플랩으로 피부 접촉을 차단한 황동 지퍼로 조립됩니다.",
          ],
        },
        {
          heading: "전시장 상담에서 25분 거리의 12구 직영 생산 라인 실사까지 당일 원스톱 연결",
          paragraphs: [
            "VINATEX VN(VTGS)은 호치민 주요 컨벤션 센터에서 불과 25분 거리의 12구에 자체 자동화 공장을 운영하고 있어, 해외 바이어가 한 번의 출장으로 부스 샘플 검토와 실제 라인 감사를 동시에 마칠 수 있습니다.",
            "공장 현장에서는 제전 방염 원단(TH-Y-FR1 270 gsm 및 TH-Y-FR2 400 gsm)의 4포인트 투과 조명 검단부터 CNC 재단, 쌍침 쌈솔, 고밀도 바텍, 100% 하시마 검침까지 전 공정이 투명하게 공개됩니다.",
          ],
        },
        {
          heading: "9종의 WORKX® 방염 및 CAT-2 아크플래시 라인업 — MOQ: 300pcs 즉시 대응",
          paragraphs: [
            "메타아라미드 해양 커버올(WX-AP-F13, WX-AP-F15), 88/12 CAT-2 12 cal/cm² 전력 유틸리티 셔츠·카고 팬츠(WX-AP-S18, WX-AP-T39, WX-AP-F12), 중량 용접 커버올(WX-CV-FR-01) 및 EN ISO 14116 방염 방수 우의(WX-AP-RC501)로 구성됩니다.",
            "전 9종 모델 모두 FOB, CIF, DDP 조건으로 SKU당 MOQ: 300pcs부터 직수출 및 OEM 맞춤 제작이 가능합니다.",
          ],
        },
      ],
      paragraphs: [
        "ASIAFAS 2026에서 유럽 PPE 유통사들은 WORKX® 해양 방염복 및 CAT-2(12 cal/cm²) 아크플래시 의류의 봉제 구조를 정밀 실사했습니다.",
        "불융성 파라아라미드 재봉사, 이중 열차단 황동 지퍼 플랩, 산업 세탁용 50 mm FR 반사 밴드 등 핵심 안전 사양이 검증되었습니다.",
        "호치민 12구 직영 공장에서 생산되는 9종 FR 모델 모두 MOQ: 300pcs부터 출하됩니다.",
      ],
    },
  },

  "workx-safety-head-to-toe-ppe-footwear-workwear-program": {
    vi: {
      programCode: "CHƯƠNG TRÌNH 05 · GIẢI PHÁP PPE ĐỒNG BỘ WORKX®",
      badge: "WORKX SAFETY · GIÀY + QUẦN ÁO + GĂNG TAY + MŨ",
      dateLabel: "Tháng 12/2026 · Gian hàng M-02 & Kho Xuất VTGS",
      readTime: "6 phút đọc",
      title:
        "Chương Trình Hợp Nhất BHLĐ Toàn Diện WORKX® (140 SKU): Ghép Đơn Giày Bảo Hộ EN ISO 20345, Quần Áo, Áo Mưa, Găng Tay & Mũ Trên Cùng Vận Đơn",
      excerpt:
        "Cách các nhà phân phối BHLĐ khu vực và giám đốc nhà máy FDI tối ưu chi phí vận tải khi gom đồng bộ giày bảo hộ, quần áo kỹ thuật, áo mưa, áo phản quang, găng tay và mũ bảo hộ trên một container xuất khẩu.",
      imageCaption:
        "Gian trưng bày chuyên biệt WORKX SAFETY (Gian M-02): phối hợp đồng bộ từ đầu đến chân gồm đồng phục kỹ thuật viên FDI 2 mảnh, mũ bảo hộ, áo phản quang và giày bảo hộ EN ISO 20345.",
      gallery: [
        {
          caption:
            "Nhận diện doanh nghiệp đồng bộ: bộ đồ kỹ thuật FDI 2 mảnh WORKX® phối cùng mũ bảo hộ, áo phản quang kỹ sư và giày bảo hộ đa địa hình.",
          locationTag: "WORKX SAFETY · GIAN TRƯNG BÀY M-02",
        },
        {
          caption:
            "Khách mua hàng nhà máy FDI và cơ điện M&E đánh giá công thái học túi áo, nẹp cúc ẩn chống trầy xước và phương án gom đơn đa danh mục PPE.",
          locationTag: "GIAN M-02 · KHÁCH MUA FDI & M&E",
        },
        {
          caption:
            "Nền tảng sản xuất trực tiếp: toàn bộ nhóm quần áo bảo hộ, đồ chống cháy FR, áo mưa và áo phản quang WORKX® được cắt may tại nhà máy Quận 12.",
          locationTag: "NHÀ MÁY VTGS · SẢN XUẤT TRỰC TIẾP",
        },
        {
          caption:
            "Phân loại thùng theo bộ phận: các lô quần áo, giày, găng tay và mũ được dán mã vạch theo phân xưởng và dải cỡ EU/US trước khi đóng chung container.",
          locationTag: "HOÀN THÀNH VTGS · ĐÓNG GÓI HỢP NHẤT",
        },
      ],
      highlights: [
        "140 SKU chuẩn studio dưới một thương hiệu WORKX®: 46 Quần áo + 7 Áo mưa + 26 Áo phản quang + 17 Găng tay + 36 Giày + 8 Mũ",
        "4 công nghệ đế giày chuyên sâu: PU/gân cao su Desma, phun trực tiếp PU/PU kép, EVA/cao su nhẹ & Nitrile chịu nhiệt 300 °C HRO",
        "Đầy đủ giày sneaker Flyknit ESD bán dẫn, giày cách điện trạm biến áp 6kV–10kV & giày da bò Executive cho ban giám đốc",
        "MOQ thống nhất: 300pcs / SKU, trộn tự do dải cỡ giày EU 34–47 và quần áo S–4XL",
      ],
      specMetrics: [
        { label: "QUY MÔ DANH MỤC", value: "140 SKU · 6 Nhóm Tách Riêng" },
        { label: "CHUẨN GIÀY BẢO HỘ", value: "EN ISO 20345 · ASTM EH" },
        { label: "DẢI KÍCH CỠ", value: "Giày EU 34–47 & Áo S–4XL" },
        { label: "MOQ THỐNG NHẤT", value: "MOQ: 300pcs (Trộn Size)" },
      ],
      sections: [
        {
          heading: "Vì Sao Nhà Nhập Khẩu B2B Hợp Nhất Quần Áo, Giày, Găng Tay & Mũ Lên Cùng Một Vận Đơn Xuất Khẩu",
          paragraphs: [
            "Làm việc rời rạc với từng xưởng quần áo, nhà cung cấp áo mưa, xưởng găng tay và nhà máy giày bảo hộ khiến chi phí giao nhận, thủ tục hải quan, phí kiểm hàng AQL và vốn lưu động bị nhân lên nhiều lần—đặc biệt với nhà phân phối phục vụ các khu công nghiệp 500–5.000 lao động.",
            "Như trình diễn tại không gian WORKX SAFETY (Gian M-02), VINATEX VN (VTGS) cấu trúc danh mục 140 SKU thành 6 phân nhóm tách biệt rõ ràng nhưng đặt hàng trên cùng một đầu mối xuất khẩu trực tiếp.",
          ],
        },
        {
          heading: "36 Mẫu Giày Bảo Hộ Chuyên Biệt Cùng Găng Tay EN 388, Áo Mưa EN 343 & Mũ EN 397",
          paragraphs: [
            "Ma trận giày WORKX® bao phủ trọn vẹn mọi vị trí nhà máy: bốt cổ cao 8 inch công trường (WX-FW-ZMXF2002), giày cách điện 6 kV–10 kV (WX-FW-ZM761, WX-FW-ZM732, WX-FW-ZM786), giày thể thao Flyknit ESD siêu nhẹ cho dây chuyền SMT (WX-FW-ZM080, WX-FW-ZM707) và giày tây da bò Executive mũi chịu lực 200 J ẩn (WX-FW-ZM8022, WX-FW-ZM8023).",
            "Kết hợp cùng 17 mẫu găng tay chống cắt/da hàn/hóa chất, 7 bộ áo mưa ép seam chống thấm 100%, 26 mẫu áo phản quang và 8 mẫu mũ bảo hộ HDPE/ABS, doanh nghiệp dễ dàng chuẩn hóa toàn bộ trang bị HSE.",
          ],
        },
        {
          heading: "MOQ: 300pcs Trộn Size Tự Do & Đóng Ghép Container LCL/FCL Từ Cảng Cát Lái",
          paragraphs: [
            "Khách hàng B2B được trộn tự do các size trong ngưỡng MOQ: 300pcs mỗi SKU—ví dụ ghép 300 đôi giày ESD cỡ EU 36–45 cùng 300 bộ đồng phục kỹ thuật FDI (WX-AP-WB11), 300 đôi găng Nitrile 13G (WX-GL-LG025) và 300 áo phản quang kỹ sư (WX-AP-RF017) trên một lô hàng.",
            "Toàn bộ kiện hàng được phân loại mã vạch theo bộ phận và xuất thẳng FOB, CIF hoặc DDP từ cảng Cát Lái (VNCLI).",
          ],
        },
      ],
      paragraphs: [
        "Chương trình PPE đồng bộ từ đầu đến chân WORKX® giúp nhà phân phối quốc tế và nhà máy FDI gom trọn 140 SKU thuộc 6 danh mục trên cùng một lô xuất khẩu.",
        "Bao gồm 36 mẫu giày bảo hộ EN ISO 20345 / cách điện 10kV, 46 mẫu quần áo, 7 bộ áo mưa, 26 áo phản quang, 17 găng tay và 8 mũ bảo hộ.",
        "Mọi SKU áp dụng thống nhất MOQ: 300pcs trộn size linh hoạt, tiết kiệm tối đa cước tàu và chi phí thông quan.",
      ],
    },
    ja: {
      programCode: "プログラム 05 · WORKX® 全身統合PPEプログラム",
      badge: "WORKX SAFETY · 安全靴＋作業服＋手袋＋ヘルメット",
      dateLabel: "2026年12月 · ブースM-02＆VTGS出荷センター",
      readTime: "読了目安 6分",
      title:
        "WORKX® 全身統合B2B調達プログラム（全140 SKU）：安全靴36種・作業服・レインウェア・安全手袋・ヘルメットを1枚のB/Lで混載輸出",
      excerpt:
        "地域PPEディストリビューターや日系FDI工場長が、安全靴、作業服、防水雨具、反射ベスト、作業手袋、ヘルメットを単一コンテナに集約して調達コストと通関手間を削減する方法。",
      imageCaption:
        "WORKX SAFETY専用ブース（M-02）：FDI技術者向け上下ユニフォーム、ヘルメット、高視認ベスト、EN ISO 20345安全靴のトータルコーディネート展示。",
      gallery: [
        {
          caption:
            "統一された企業安全アイデンティティ：WORKX® FDI技術者用ブルゾンとヘルメット、反射ベスト、安全靴の組み合わせ。",
          locationTag: "WORKX SAFETY · ブースM-02 展示",
        },
        {
          caption:
            "ポケット配置、傷防止比翼仕立て、複数PPEカテゴリーの一括調達プランを評価するFDI工場・設備M&Eバイヤー。",
          locationTag: "ブースM-02 · FDI・M&Eバイヤー商談",
        },
        {
          caption:
            "自社縫製基盤：WORKX®の作業服・難燃服・レインウェア・反射ベストはホーチミン12区工場で一貫生産。",
          locationTag: "VTGS工場 · 自社一貫縫製ライン",
        },
        {
          caption:
            "部署別カートン仕分け：出荷前にサイト部署およびEU/USサイズ内訳ごとにバーコード管理し混載バンニング。",
          locationTag: "VTGS仕上げ部門 · 混載パッキング",
        },
      ],
      highlights: [
        "単一ブランドで140種のスタジオ認証SKU：作業服46＋雨具7＋安全ベスト26＋安全手袋17＋安全靴36＋ヘルメット8",
        "4種の専用アウトソール技術：Desma PU/ラバー、2層PU/PUダイレクト、軽量EVA/ラバー、300 °C耐熱HRO",
        "半導体ESDフライニットスニーカー、6kV–10kV変電所絶縁靴、工場幹部向け本革エグゼクティブ安全靴を完備",
        "全品統一 MOQ: 300pcs / SKU（安全靴EU 34–47・ウェアS–4XLのサイズ自由混載に対応）",
      ],
      specMetrics: [
        { label: "カタログ総数", value: "全140 SKU · 6カテゴリー" },
        { label: "安全靴適合規格", value: "EN ISO 20345 · ASTM EH" },
        { label: "サイズ展開", value: "靴 EU 34–47 / 服 S–4XL" },
        { label: "統一最小ロット", value: "MOQ: 300pcs (サイズ混載可)" },
      ],
      sections: [
        {
          heading: "B2B輸入商社・工場購買部がウェア・安全靴・手袋を1つの輸出マニフェストに集約する理由",
          paragraphs: [
            "作業服工場、雨具メーカー、手袋サプライヤー、安全靴ベンダーを個別に管理すると、フォワーダー費用、通関手続き、AQL検品出張、運転資金拘束が何倍にも膨らみます。",
            "WORKX SAFETYパビリオン（ブースM-02）で示した通り、VINATEX VN（VTGS）は全140 SKUを6つの独立カテゴリーに整理しつつ、単一の直接輸出窓口でワンストップ混載出荷を実現しています。",
          ],
        },
        {
          heading: "専門用途別36種の安全靴に加え、EN 388安全手袋・EN 343雨具・EN 397ヘルメットを網羅",
          paragraphs: [
            "安全靴ラインは8インチ高所用ブーツ（WX-FW-ZMXF2002）、6kV・10kV電気絶縁シューズ（WX-FW-ZM761、ZM732、ZM786）、半導体ライン向け超軽量3DフライニットESD靴（WX-FW-ZM080、ZM707）、200 J先芯内蔵の本革エグゼクティブ革靴（WX-FW-ZM8022、ZM8023）まで網羅。",
            "さらに17種の耐切創・溶接革・ニトリル・耐薬品手袋、7種の完全防水レインスーツ、26種の反射ベスト、8種の安全ヘルメットを同一品質基準で揃えられます。",
          ],
        },
        {
          heading: "サイズ自由混載の統一 MOQ: 300pcs とカットライ港からのLCL/FCL一括出荷",
          paragraphs: [
            "1 SKUあたり300点の最小ロット内でサイズを自由に混載可能（例：ESD安全靴300足＋FDI上下作業服300着＋13Gニトリル手袋300双＋反射ベスト300着を1便で混載）。",
            "すべての衣料ロットはハシマ検針クリーンルーム通過後、安全靴・保護具パレットと統合され、カットライ港（VNCLI）よりFOB・CIF・DDP出荷されます。",
          ],
        },
      ],
      paragraphs: [
        "WORKX®全身統合PPEプログラムにより、全6カテゴリー・140 SKUを1回の輸出シップメントに集約できます。",
        "安全靴36種、作業服46種、レインウェア7種、安全ベスト26種、安全手袋17種、ヘルメット8種をラインアップ。",
        "全SKUとも統一MOQ: 300pcs（サイズ自由混載）で輸送・通関コストを大幅に圧縮します。",
      ],
    },
    fr: {
      programCode: "PROGRAMME 05 · CONSOLIDATION EPI INTÉGRALE WORKX®",
      badge: "WORKX SAFETY · CHAUSSURES + VÊTEMENTS + GANTS + CASQUES",
      dateLabel: "Décembre 2026 · Stand M-02 & Expédition VTGS",
      readTime: "6 min de lecture",
      title:
        "Programme B2B Équipement Complet WORKX® (140 SKU) : Consolider Chaussures EN ISO 20345, Vêtements, Pluie, Gants & Casques sur un Seul Connaissement",
      excerpt:
        "Comment les distributeurs EPI régionaux et directeurs d’usines réduisent leurs coûts logistiques en groupant chaussures de sécurité, vêtements techniques, pluie, gilets HV, gants et casques.",
      imageCaption:
        "Le stand dédié WORKX SAFETY (Stand M-02) illustrant la coordination EPI de la tête aux pieds : tenue technicien 2 pièces, casques, gilet HV et chaussures EN ISO 20345.",
      gallery: [
        {
          caption:
            "Identité corporate coordonnée : blousons techniciens WORKX® associés aux casques de chantier, gilets haute visibilité et chaussures de sécurité.",
          locationTag: "WORKX SAFETY · VITRINE STAND M-02",
        },
        {
          caption:
            "Acheteurs industriels évaluant l’ergonomie des poches, les pattes anti-rayures à pressions cachées et le groupage multi-catégories.",
          locationTag: "STAND M-02 · REVUE ACHETEURS B2B",
        },
        {
          caption:
            "Ancrage manufacturier direct : nos lignes de vêtements, tenues FR, pluie et gilets HV WORKX® sont coupées et assemblées dans notre usine du District 12.",
          locationTag: "USINE VTGS · CONFECTION INTÉGRÉE",
        },
        {
          caption:
            "Tri carton par département : lots textiles, chaussures et EPI codés par site et grille de tailles UE/US avant empotage conteneur consolidé.",
          locationTag: "FINITION VTGS · COLISAGE CONSOLIDÉ",
        },
      ],
      highlights: [
        "140 SKU certifiés sous une seule marque : 46 Vêtements + 7 Pluie + 26 Gilets HV + 17 Gants + 36 Chaussures + 8 Casques",
        "4 technologies de semelles : PU/caoutchouc Desma, injection directe PU/PU, EVA/caoutchouc léger & nitrile HRO 300 °C",
        "Baskets ESD Flyknit semi-conducteurs, bottes diélectriques 6kV–10kV & chaussures cuir Executive Derby/Loafer",
        "MOQ unique : 300pcs / SKU avec panachage libre des pointures UE 34–47 et tailles S–4XL",
      ],
      specMetrics: [
        { label: "LARGEUR CATALOGUE", value: "140 SKU · 6 Catégories" },
        { label: "NORMES CHAUSSURES", value: "EN ISO 20345 · ASTM EH" },
        { label: "GRILLES TAILLES", value: "UE 34–47 & Vêtements S–4XL" },
        { label: "MOQ UNIFIÉ", value: "MOQ: 300pcs (Tailles Mix)" },
      ],
      sections: [
        {
          heading: "Pourquoi les Importateurs B2B Regroupent Vêtements, Chaussures & Gants sur un Seul Manifeste Export",
          paragraphs: [
            "Multiplier les fournisseurs séparés pour les combinaisons, les vêtements de pluie, les gants et les chaussures démultiplie les frais transitaires, dédouanements, inspections AQL et immobilisations de trésorerie.",
            "Présenté sur notre pavillon WORKX SAFETY (Stand M-02), le catalogue 140 SKU de VINATEX VN (VTGS) sépare clairement 6 divisions produits tout en permettant une consolidation logistique directe sur un seul embarquement.",
          ],
        },
        {
          heading: "36 Modèles de Chaussures Spécialisées Associés aux Gants EN 388, Pluie EN 343 & Casques EN 397",
          paragraphs: [
            "La gamme chaussante WORKX® couvre chaque métier : brodequins montants 8 pouces (WX-FW-ZMXF2002), modèles diélectriques 6–10 kV (ZM761, ZM732, ZM786), baskets ESD Flyknit salles SMT (ZM080, ZM707) et richelieus cuir pleine fleur Executive à embout 200 J dissimulé (ZM8022, ZM8023).",
            "Complétée par 17 gants certifiés (anti-coupure HPPE, soudage cuir, nitrile, chimie), 7 tenues de pluie étanchées, 26 gilets HV et 8 casques HDPE/ABS, elle couvre 100 % de la dotation EPI.",
          ],
        },
        {
          heading: "MOQ Unifié : 300pcs à Tailles Panachées & Groupage LCL/FCL depuis Cat Lai (VNCLI)",
          paragraphs: [
            "Panachez librement les pointures et tailles au sein du minimum de 300 pièces par SKU — par exemple 300 paires ESD UE 36–45 + 300 ensembles techniciens + 300 paires de gants nitrile 13G + 300 gilets ingénieur sur une seule expédition FOB, CIF ou DDP.",
            "Tous les lots textiles franchissent notre salle blanche Hashima avant chargement groupé avec les palettes chaussures et EPI.",
          ],
        },
      ],
      paragraphs: [
        "Le programme EPI tête-aux-pieds WORKX® permet de grouper 140 SKU répartis en 6 catégories distinctes sur une seule expédition export.",
        "Il réunit 36 chaussures EN ISO 20345, 46 vêtements de travail, 7 tenues de pluie, 26 gilets HV, 17 gants de sécurité et 8 casques.",
        "Chaque référence bénéficie du MOQ unifié : 300pcs avec panachage libre des tailles UE 34–47 et S–4XL.",
      ],
    },
    de: {
      programCode: "PROGRAMM 05 · WORKX® KOPF-BIS-FUSS-PSA-SYSTEM",
      badge: "WORKX SAFETY · SCHUHE + WORKWEAR + HANDSCHUHE + HELME",
      dateLabel: "Dezember 2026 · Stand M-02 & VTGS-Versandzentrum",
      readTime: "6 Min. Lesezeit",
      title:
        "Das WORKX® Kopf-bis-Fuß-B2B-Konsolidierungsprogramm (140 SKUs): 36 Sicherheitsschuhmodelle, Arbeitskleidung, Regenkleidung, Handschuhe & Helme aus einer Hand",
      excerpt:
        "Wie PSA-Fachhändler und Werksleiter Lieferantenmanagement und Seefracht optimieren, indem sie zertifizierte Sicherheitsschuhe, Workwear, Regenschutz, Warnwesten, Handschuhe und Helme auf einem Konnossement bündeln.",
      imageCaption:
        "Der WORKX-SAFETY-Messestand (Stand M-02) zeigt die durchgängige PSA-Abstimmung von Zweiteiler-Technikeruniformen über Schutzhelme und Warnwesten bis zu EN-ISO-20345-Sicherheitsschuhen.",
      gallery: [
        {
          caption:
            "Einheitlicher Unternehmensauftritt: WORKX® Technikerjacken kombiniert mit passenden Schutzhelmen, Warnwesten und Sicherheitsschuhen.",
          locationTag: "WORKX SAFETY · STAND M-02 PRÄSENTATION",
        },
        {
          caption:
            "Industrie- und M&E-Einkäufer prüfen Taschenergonomie, kratzfreie verdeckte Druckknopfleisten und sortimentsübergreifende PSA-Bündelung.",
          locationTag: "STAND M-02 · FACHEINKÄUFER-PRÜFUNG",
        },
        {
          caption:
            "Eigene Konfektionsbasis: Unsere WORKX® Arbeits-, Flammschutz-, Regen- und Warnschutzbekleidung wird direkt im Werk Bezirk 12 gefertigt.",
          locationTag: "VTGS-WERK · EIGENFERTIGUNG",
        },
        {
          caption:
            "Abteilungsbezogene Kartonsortierung: Bekleidungs-, Schuh- und PSA-Chargen werden nach Werksabteilung und EU-Größenspiegel barcodiert verladen.",
          locationTag: "VTGS FINISHING · SAMMELVERLADUNG",
        },
      ],
      highlights: [
        "140 zertifizierte Studio-SKUs unter einer Marke: 46 Arbeitskleidung + 7 Regenkleidung + 26 Warnwesten + 17 Handschuhe + 36 Schuhe + 8 Helme",
        "4 spezialisierte Sohlentechnologien: Desma PU/Gummi, direktangespritztes PU/PU, ultraleichtes EVA/Gummi & 300 °C HRO-Nitril",
        "Halbleiter-ESD-Flyknit-Sneaker, 6kV–10kV-Isolierstiefel & Executive-Vollrindleder-Derbys mit 200-J-Kappe",
        "Einheitliches MOQ: 300pcs je SKU bei freiem Größenmix über EU 34–47 (Schuhe) und S–4XL (Bekleidung)",
      ],
      specMetrics: [
        { label: "SORTIMENTSBREITE", value: "140 SKUs · 6 Kategorien" },
        { label: "SCHUHNORMEN", value: "EN ISO 20345 · ASTM EH" },
        { label: "GRÖSSENSPIEGEL", value: "EU 34–47 & Bekleidung S–4XL" },
        { label: "EINHEITS-MOQ", value: "MOQ: 300pcs (Größenmix)" },
      ],
      sections: [
        {
          heading: "Warum B2B-Importeure Bekleidung, Sicherheitsschuhe & Handschuhe auf einer Verladung bündeln",
          paragraphs: [
            "Getrennte Fabriken für Overalls, Regenanzüge, Schutzhandschuhe und Sicherheitsschuhe vervielfachen Speditionsgebühren, Zollabfertigungen, AQL-Prüfreisen und Kapitalbindung.",
            "Wie am WORKX-SAFETY-Pavillon (Stand M-02) demonstriert, gliedert VINATEX VN (VTGS) sein 140-SKU-Sortiment in 6 klar getrennte Produktkategorien, die jedoch über eine einzige Exportabwicklung gemeinsam verladen werden.",
          ],
        },
        {
          heading: "36 Sicherheitsschuhmodelle kombiniert mit EN-388-Handschuhen, EN-343-Regenschutz & EN-397-Helmen",
          paragraphs: [
            "Die WORKX®-Schuhmatrix deckt jeden Einsatzbereich ab: 8-Zoll-Montagestiefel (WX-FW-ZMXF2002), 6-kV- und 10-kV-Isolierschuhe (ZM761, ZM732, ZM786), ultraleichte 3D-Flyknit-ESD-Sneaker für SMT-Linien (ZM080, ZM707) sowie Executive-Vollrindlederschuhe (ZM8022, ZM8023) für Werksleiter.",
            "Ergänzt durch 17 Arbeitshandschuhmodelle (HPPE-Schnittschutz, Schweißerleder, Nitril, Chemie), 7 wasserdichte Regenanzüge, 26 Warnwesten und 8 Schutzhelme entsteht ein lückenloses PSA-Programm.",
          ],
        },
        {
          heading: "Einheitliches MOQ: 300pcs mit freiem Größenmix & LCL/FCL-Sammelverladung ab Cat Lai",
          paragraphs: [
            "Händler und Großkunden mischen Größen innerhalb der 300-Stück-Mindestmenge pro SKU frei — etwa 300 Paar ESD-Sicherheitsschuhe (EU 36–45) zusammen mit 300 Technikeranzügen, 300 Paar 13G-Nitrilhandschuhen und 300 Ingenieur-Warnwesten in einer FOB-, CIF- oder DDP-Sendung.",
            "Alle Bekleidungschargen durchlaufen unsere Hashima-Reinraumprüfung vor der gemeinsamen Containerverladung ab Hafen Cat Lai (VNCLI).",
          ],
        },
      ],
      paragraphs: [
        "Das WORKX® Kopf-bis-Fuß-PSA-Programm bündelt 140 SKUs aus 6 getrennten Produktkategorien auf einer einzigen Exportsendung.",
        "Es umfasst 36 Sicherheitsschuhe, 46 Arbeitskleidungsmodelle, 7 Regenanzüge, 26 Warnwesten, 17 Schutzhandschuhe und 8 Schutzhelme.",
        "Jede SKU gilt ab einheitlichem MOQ: 300pcs inklusive freiem Größenmix (EU 34–47 / S–4XL).",
      ],
    },
    ko: {
      programCode: "프로그램 05 · WORKX® 머리부터 발끝까지 통합 PPE 프로그램",
      badge: "WORKX SAFETY · 안전화 + 작업복 + 장갑 + 안전모",
      dateLabel: "2026년 12월 · 부스 M-02 & VTGS 출하 센터",
      readTime: "6분 분량",
      title:
        "WORKX® 머리부터 발끝까지(Head-to-Toe) B2B 통합 공급 프로그램(140 SKU): 안전화 36종·작업복·우의·안전장갑·안전모 단일 컨테이너 혼적 수출",
      excerpt:
        "지역 PPE 유통사와 FDI 공장장이 인증 안전화, 기술 작업복, 방수 우의, 반사 안전조끼, 작업장갑, 안전모를 하나의 선하증권(B/L)으로 통합 발주해 물류비와 벤더 관리 부담을 줄이는 전략.",
      imageCaption:
        "WORKX SAFETY 전용 부스(M-02): FDI 엔지니어 투피스 유니폼, 안전모, 고시인성 조끼, EN ISO 20345 안전화로 구성된 통합 기업 안전 코디네이션.",
      gallery: [
        {
          caption:
            "통일된 기업 안전 아이덴티티: WORKX® 투피스 FDI 기술직 유니폼과 현장 안전모, 반사 조끼, 다목적 안전화의 완벽한 매칭.",
          locationTag: "WORKX SAFETY · M-02 부스 쇼케이스",
        },
        {
          caption:
            "포켓 인체공학, 스크래치 방지 히든 스냅 여밈 및 다품목 PPE 패키지 조달 옵션을 검토하는 FDI 공장 및 M&E 바이어.",
          locationTag: "M-02 부스 · FDI 및 M&E 바이어 리뷰",
        },
        {
          caption:
            "직영 봉제 제조 기반: WORKX® 작업복, 방염복, 우의 및 반사 조끼 라인업은 호치민 12구 직영 공장에서 직접 재단·봉제됩니다.",
          locationTag: "VTGS 플랜트 · 직영 의류 제조",
        },
        {
          caption:
            "부서별 카톤 분류 패킹: 의류·안전화·보호구 로트를 사업장 부서 및 EU/US 사이즈별로 바코드 인덱싱하여 통합 컨테이너에 적입합니다.",
          locationTag: "VTGS 피니싱 · 통합 혼적 패킹",
        },
      ],
      highlights: [
        "단일 브랜드 140종 스튜디오 인증 SKU: 작업복 46 + 방수우의 7 + 안전조끼 26 + 안전장갑 17 + 안전화 36 + 안전모 8",
        "4대 특수 아웃솔 기술: Desma PU/텐던, 이중밀도 PU/PU 직사출, 초경량 EVA/러버 & 300 °C 내열 HRO 니트릴",
        "반도체 ESD 플라이니트 스니커즈, 6kV–10kV 변전소 절연화 및 공장 임원용 천연 소가죽 더비 안전화 완비",
        "전 품목 단일 MOQ: 300pcs / SKU (안전화 EU 34–47 및 의류 S–4XL 사이즈 자유 혼합 가능)",
      ],
      specMetrics: [
        { label: "카탈로그 구성", value: "총 140 SKU · 6개 카테고리" },
        { label: "안전화 인증 규격", value: "EN ISO 20345 · ASTM EH" },
        { label: "사이즈 그레이딩", value: "안전화 EU 34–47 / 의류 S–4XL" },
        { label: "단일 최소 수량", value: "MOQ: 300pcs (사이즈 혼합)" },
      ],
      sections: [
        {
          heading: "B2B 수입사와 제조 법인이 작업복·안전화·장갑을 단일 수출 선적서류로 통합하는 이유",
          paragraphs: [
            "작업복 봉제 공장, 우의 업체, 장갑 공급사, 안전화 공장을 각각 별도로 관리하면 포워딩 비용, 통관 수수료, AQL 검품 출장비 및 운전자본 부담이 배가됩니다.",
            "WORKX SAFETY 파빌리온(부스 M-02)에서 선보인 바와 같이, VINATEX VN(VTGS)은 140종 수출 카탈로그를 6개 독립 카테고리로 명확히 구분하면서도 단일 직수출 창구를 통해 원스톱 컨테이너 혼적 출하를 지원합니다.",
          ],
        },
        {
          heading: "36종 전문 안전화와 EN 388 안전장갑·EN 343 방수우의·EN 397 안전모의 결합",
          paragraphs: [
            "WORKX® 안전화 라인은 8인치 중장비 부츠(WX-FW-ZMXF2002), 6kV·10kV 절연 안전화(ZM761, ZM732, ZM786), 반도체 SMT 라인용 초경량 3D 플라이니트 ESD 안전화(ZM080, ZM707), 200 J 토캡이 내장된 임원용 천연 소가죽 더비/로퍼(ZM8022, ZM8023)까지 아우릅니다.",
            "여기에 17종 안전장갑(HPPE 베임방지, 용접 가죽, 13G 니트릴/클린룸 PU, 내화학), 7종 완전 방수 우의, 26종 반사 안전조끼, 8종 산업용 안전모를 한 번에 구성할 수 있습니다.",
          ],
        },
        {
          heading: "자유로운 사이즈 혼합 MOQ: 300pcs 및 깟라이항(VNCLI) LCL/FCL 통합 출하",
          paragraphs: [
            "SKU당 300개 최소 수량 내에서 사이즈를 자유롭게 혼합할 수 있습니다(예: ESD 안전화 300족 + FDI 엔지니어 작업복 300벌 + 13G 니트릴 장갑 300켤레 + 반사 조끼 300벌을 단일 LCL/FCL 선적으로 통합).",
            "모든 의류 로트는 하시마 검침 클린룸 통과 후 안전화·보호구 파렛트와 함께 깟라이항(VNCLI)에서 FOB, CIF, DDP로 직출하됩니다.",
          ],
        },
      ],
      paragraphs: [
        "WORKX® 통합 PPE 프로그램은 6개 분리 카테고리의 140종 SKU를 단일 수출 선적으로 묶어 공급합니다.",
        "안전화 36종, 작업복 46종, 방수 우의 7종, 반사 조끼 26종, 안전장갑 17종, 안전모 8종을 완비했습니다.",
        "모든 SKU에 단일 MOQ: 300pcs(사이즈 자유 혼합)를 적용해 물류 및 통관 비용을 절감합니다.",
      ],
    },
  },

  "direct-fob-cif-ddp-cat-lai-port-ppe-export-evfta-vjepa": {
    vi: {
      programCode: "CHƯƠNG TRÌNH 06 · XUẤT KHẨU TRỰC TIẾP CẢNG CÁT LÁI (VNCLI)",
      badge: "LOGISTICS QUỐC TẾ · FOB / CIF / DDP & EUR.1",
      dateLabel: "Tháng 12/2026 · Bộ phận Xuất nhập khẩu VTGS",
      readTime: "5 phút đọc",
      title:
        "Từ Mẫu Đối CAD 7 Ngày Đến Cảng Cát Lái (VNCLI): Quy Trình VTGS Xuất Khẩu Trực Tiếp PPE Toàn Cầu Theo FOB, CIF & DDP",
      excerpt:
        "Loại bỏ chi phí trung gian thương mại và chậm trễ hải quan nhờ làm việc trực tiếp với nhà máy, may mẫu đối vật lý 5–7 ngày, đóng pallet chống ẩm và bộ chứng từ ưu đãi thuế EVFTA EUR.1 / VJEPA.",
      imageCaption:
        "Kho thành phẩm VTGS tại Quận 12, TP.HCM: xe nâng điện reach-truck xếp dỡ các kiện thùng xuất khẩu niêm phong ('MADE IN VIET NAM') sẵn sàng đóng container qua cảng Cát Lái (VNCLI).",
      gallery: [
        {
          caption:
            "Bước 04 — Tập kết xuất hàng trực tiếp tại nhà máy: thùng carton đôi đánh số lô xếp pallet bằng xe nâng điện, chỉ cách Cảng Quốc tế Cát Lái (VNCLI) 22 km.",
          locationTag: "KHU XUẤT HÀNG VTGS · HÀNH LANG CÁT LÁI",
        },
        {
          caption:
            "Bước 01 & 02 — Tiếp nhận RFQ chuẩn hóa: chốt mã vải, phối màu thương hiệu, vị trí thêu/ép nhiệt logo và lịch giao mẫu đối 5–7 ngày lịch.",
          locationTag: "BÀN B2B RFQ · MẪU ĐỐI 5–7 NGÀY",
        },
        {
          caption:
            "Bước 03 — Đóng gói xuất khẩu không lỗi: lót màng PE chống ẩm bên trong và ký mã hiệu thùng theo hợp đồng ngay tại cửa phòng cách ly Hashima.",
          locationTag: "ĐÓNG GÓI CÁCH LY VTGS · HỒ SƠ LÔ",
        },
        {
          caption:
            "Quan hệ đối tác B2B dài hạn tại châu Âu, Nhật Bản, Hàn Quốc, Bắc Mỹ và Trung Đông dựa trên trách nhiệm pháp nhân xuất khẩu trực tiếp.",
          locationTag: "XUẤT KHẨU TOÀN CẦU · EU · MỸ · NHẬT · HÀN",
        },
      ],
      highlights: [
        "Pháp nhân Xuất khẩu Trực tiếp (CÔNG TY TNHH VINATEX VN · MST 0318920721) — không qua trung gian thương mại",
        "Thiết kế maquette CAD & may mẫu đối tiền sản xuất (Counter-Sample) chỉ trong 5–7 ngày lịch",
        "Trọn bộ C/O ưu đãi thuế quan: EUR.1 / REX (EU EVFTA), VJEPA / Form AJ (Nhật), VKFTA / Form AK (Hàn), Form B (Mỹ)",
        "Linh hoạt điều kiện Incoterms® 2020: FOB Cát Lái (VNCLI), CIF cảng đích hoặc DDP giao tận kho đã nộp thuế",
      ],
      specMetrics: [
        { label: "MẪU ĐỐI VẬT LÝ", value: "5–7 Ngày lịch" },
        { label: "CẢNG XẾP HÀNG", value: "Cát Lái TP.HCM (VNCLI)" },
        { label: "INCOTERMS® 2020", value: "FOB · CIF · DDP" },
        { label: "HỒ SƠ XUẤT XỨ", value: "EUR.1 · VJEPA · VKFTA · Form B" },
      ],
      sections: [
        {
          heading: "Vì Sao Mua Trực Tiếp Từ Nhà Máy Xuất Khẩu Có Giấy Phép Tại Việt Nam Bảo Vệ Biên Lợi Nhuận & Tiến Độ",
          paragraphs: [
            "Nhiều cổng bán sỉ PPE tại Đông Nam Á thực chất chỉ là đơn vị môi giới thương mại—chuyển tiếp tech pack qua nhiều xưởng nhỏ lẻ mà không kiểm soát trực tiếp lô nhuộm vải, máy dò kim hay tờ khai hải quan xuất khẩu.",
            "CÔNG TY TNHH VINATEX VN (VTGS) vận hành với tư cách Nhà Xuất Khẩu Trực Tiếp (Direct Export Shipper) từ nhà máy Quận 12, TP.HCM—nằm ngay trục logistics nối thẳng ra Cảng Quốc tế Cát Lái (VNCLI) với các tuyến tàu mẹ hàng tuần đi Rotterdam, Antwerp, Hamburg, Le Havre, Tokyo, Osaka, Busan, Los Angeles và Jebel Ali.",
          ],
        },
        {
          heading: "Quy Trình 4 Cột Mốc: Từ Gửi Móc Mẫu Vải 48 Giờ Đến Mẫu Đối Vật Lý 7 Ngày",
          paragraphs: [
            "Trong vòng 24–48 giờ kể từ khi nhận danh mục SKU trên khay RFQ hoặc hồ sơ tech pack OEM, bàn Merchandising xuất khẩu gửi móc mẫu vải TH- và xác nhận tuyến vận chuyển Incoterms® 2020.",
            "Ngay khi chốt vải và vị trí nhận diện thương hiệu (thêu mật độ cao, ép nhiệt phản quang FR hoặc nhãn dệt), phòng rập CAD nội bộ nhảy size theo khu vực và hoàn thiện mẫu đối vật lý trong 5–7 ngày lịch để khóa mẫu chuẩn trước khi cắt đại trà.",
          ],
        },
        {
          heading: "Tối Ưu Thuế Nhập Khẩu Với EVFTA (EUR.1), Nhật Bản (VJEPA), Hàn Quốc (VKFTA) & Hồ Sơ CQ Đầy Đủ",
          paragraphs: [
            "Đội ngũ chứng từ xuất nhập khẩu của VTGS chuẩn bị trọn bộ Chứng nhận Xuất xứ ưu đãi—gồm EUR.1 và tự chứng nhận REX theo Hiệp định EVFTA (EU), VJEPA / Form AJ (Nhật Bản), VKFTA (Hàn Quốc) và Form B (Mỹ)—kèm Hóa đơn thương mại, Packing List chia theo bộ phận, hồ sơ vải OEKO-TEX® 100 và chứng thư kiểm định lô ISO 2859-1 (AQL 2.5).",
            "Hãy chọn bất kỳ sản phẩm nào trong 140 SKU WORKX® (MOQ: 300pcs / SKU) vào khay B2B RFQ trực tuyến, chọn FOB, CIF hoặc DDP kèm mã cảng đích và tích chọn hồ sơ CO/CQ để nhận báo giá chính thức từ nhà máy trong 24 giờ làm việc.",
          ],
        },
      ],
      paragraphs: [
        "Là nhà xuất khẩu trực tiếp cách cảng Cát Lái (VNCLI) chỉ 22 km, VINATEX VN (VTGS) loại bỏ hoàn toàn khâu trung gian thương mại.",
        "Phòng rập CAD và chuyền mẫu nội bộ bàn giao mẫu đối vật lý trong 5–7 ngày lịch trước khi sản xuất đại trà 25–50 ngày.",
        "Mọi lô hàng FOB, CIF, DDP (MOQ: 300pcs / SKU) đều đi kèm hồ sơ C/O ưu đãi EUR.1, VJEPA, VKFTA, Form B và báo cáo QC AQL 2.5.",
      ],
    },
    ja: {
      programCode: "プログラム 06 · カットライ港（VNCLI）直輸出デスク",
      badge: "グローバル物流 · FOB / CIF / DDP ＆ 原産地証明",
      dateLabel: "2026年12月 · VTGS 輸出物流・通関デスク",
      readTime: "読了目安 5分",
      title:
        "7日間のCADカウンターサンプルからカットライ港（VNCLI）出港まで：VTGSのFOB・CIF・DDP直接輸出オペレーション",
      excerpt:
        "商社中間マージンや通関遅延を排除。工場直結マーチャンダイジング、5–7日の実物試作サンプル、防湿パレット梱包、日越EPA（VJEPA）/ EVFTA EUR.1特恵原産地証明を一貫提供。",
      imageCaption:
        "ホーチミン市12区のVTGS完成品倉庫：カットライ港（VNCLI）コンテナ積込に向け、「MADE IN VIET NAM」刻印済み輸出カートンを電動リーチフォークリフトでステージング。",
      gallery: [
        {
          caption:
            "ステップ 04 — 工場直結コンテナ出荷準備：カットライ国際コンテナターミナル（VNCLI）から22 kmの倉庫にてロット番号別ダブルウォール箱をパレット積載。",
          locationTag: "VTGS 出荷ベイ · カットライ回廊",
        },
        {
          caption:
            "ステップ 01 & 02 — 体系的なRFQ受付：生地コード、企業カラー配色、刺繍・転写ロゴ仕様、および5–7暦日のカウンターサンプル日程を確定。",
          locationTag: "B2B RFQデスク · 5–7日サンプル試作",
        },
        {
          caption:
            "ステップ 03 — ゼロ欠陥輸出梱包：ハシマ検針隔離ハッチ直下にて内袋PE防湿ライナーと契約別ケースマークを施し箱詰め。",
          locationTag: "VTGS 隔離梱包 · ロット書類作成",
        },
        {
          caption:
            "透明性の高いダイレクトシッパー責任体制に基づき、日本・欧州・北米・韓国・中東のB2Bパートナーと長期取引を構築。",
          locationTag: "グローバル輸出 · 日本 · EU · 米国 · 韓国",
        },
      ],
      highlights: [
        "ライセンス保有の直接輸出製造者（VINATEX VN CO., LTD. · MST 0318920721）— 仲介ブローカーマージンゼロ",
        "CADデザイン画および実物プリプロダクション・カウンターサンプルを5–7暦日で迅速提出",
        "特恵関税原産地証明フル対応：VJEPA / Form AJ（日本）、EUR.1 / REX（EU EVFTA）、Form B（米国）",
        "FOBカットライ港（VNCLI）、CIF仕向港、またはDDP指定倉庫渡し（Incoterms® 2020）に柔軟対応",
      ],
      specMetrics: [
        { label: "実物サンプル試作", value: "5–7 暦日" },
        { label: "積出港", value: "ホーチミン・カットライ (VNCLI)" },
        { label: "INCOTERMS® 2020", value: "FOB · CIF · DDP" },
        { label: "原産地証明書類", value: "VJEPA · EUR.1 · Form B" },
      ],
      sections: [
        {
          heading: "ベトナム認可輸出メーカーからの直接調達が利益率と納期を守る理由",
          paragraphs: [
            "東南アジア発のPPEポータルの中には、自社工場を持たず複数の未検証工房へ仕様書を横流しするだけの仲介ブローカーが少なくありません。染色ロット管理や検針、原産地検認で問題が生じると大幅な遅延に直結します。",
            "VINATEX VN CO., LTD.（VTGS）はホーチミン市12区工場を拠点とする直接輸出シッパーであり、ベトナム最大の深水コンテナ港カットライ港（VNCLI）から東京・横浜・大阪・名古屋・釜山・ロッテルダム・ハンブルク・ロサンゼルス向け直항便へ毎週接続しています。",
          ],
        },
        {
          heading: "48時間以内のスワッチ発送から7日間の実物カウンターサンプル提出までの4段階進行",
          paragraphs: [
            "オンラインRFQまたはOEM仕様書を受領後、24–48時間以内にTH-実物スワッチハンガーを発送し、Incoterms® 2020輸送ルートを確認します。",
            "生地とロゴ仕様（高密度刺繍、難燃反射熱転写、織りネーム）の承認後、社内CADパターン室が日本・欧州・米国サイズにグレーディングし、5〜7暦日で実物カウンターサンプルを製作。マスターサンプル確定後にCNC量産裁断へ入ります。",
          ],
        },
        {
          heading: "日越EPA（VJEPA）・日ASEAN（Form AJ）・EVFTA（EUR.1）とAQL 2.5品質証明で関税コストを最適化",
          paragraphs: [
            "日本およびEUの輸入企業にとって、特恵原産地証明の正確性は着地粗利に直結します。当社の輸出書類チームは日越経済連携協定（VJEPA / Form VJ・AJ）、EU・ベトナムFTA（EUR.1 / REX）、米国向けForm Bに加え、インボイス、部署別パッキングリスト、OEKO-TEX® 100原反証明、ISO 2859-1（AQL 2.5）出荷前検査証を一括作成します。",
            "全140種のWORKX®モデル（MOQ: 300pcs / SKU）からオンラインB2B RFQドロワーに追加し、FOB・CIF・DDPと仕向港、CO/CQチェックを選択して送信いただければ、24営業時間以内に公式見積書を回答いたします。",
          ],
        },
      ],
      paragraphs: [
        "カットライ港（VNCLI）から22 kmに位置する直接輸出メーカーVINATEX VN（VTGS）が、中間商社を介さない透明なPPE調達を実現します。",
        "社内CAD室・サンプル班が5–7暦日で実物カウンターサンプルを提出し、25–50日で自動量産・防湿パレット出荷を行います。",
        "すべてのFOB・CIF・DDP出荷（MOQ: 300pcs）にVJEPA、EUR.1、Form B原産地証明およびAQL 2.5検査報告書を添付可能です。",
      ],
    },
    fr: {
      programCode: "PROGRAMME 06 · BUREAU EXPORT DIRECT PORT DE CAT LAI (VNCLI)",
      badge: "LOGISTIQUE GLOBALE · FOB / CIF / DDP & EUR.1",
      dateLabel: "Décembre 2026 · Logistique & Douane Export VTGS",
      readTime: "5 min de lecture",
      title:
        "Du Contre-Échantillon CAD en 7 Jours au Port de Cat Lai (VNCLI) : L’Exécution Export Directe FOB, CIF & DDP par VTGS",
      excerpt:
        "Supprimez les marges d’intermédiaires et retards douaniers grâce au merchandising usine direct, aux contre-échantillons en 5–7 jours et aux dossiers d’origine préférentielle EVFTA EUR.1 / REX.",
      imageCaption:
        "Entrepôt produits finis VTGS au District 12, Hô Chi Minh-Ville : chariot rétractable électrique préparant les cartons export scellés ('MADE IN VIET NAM') pour chargement via Cat Lai (VNCLI).",
      gallery: [
        {
          caption:
            "Étape 04 — Palettisation export directe usine : cartons double cannelure indexés par lot à 22 km du terminal international à conteneurs de Cat Lai (VNCLI).",
          locationTag: "QUAI EXPÉDITION VTGS · CORRIDOR CAT LAI",
        },
        {
          caption:
            "Étapes 01 & 02 — Qualification RFQ structurée : validation codes tissus, couleurs corporate, broderie/transfert logo et planning contre-échantillon 5–7 jours.",
          locationTag: "BUREAU RFQ B2B · ÉCHANTILLON 5–7 JOURS",
        },
        {
          caption:
            "Étape 03 — Colisage export zéro défaut : gaines internes PE anti-humidité et marquage cartons préparés directement à la sortie d’isolement Hashima.",
          locationTag: "COLISAGE ISOLÉ VTGS · DOSSIER LOT",
        },
        {
          caption:
            "Partenariats B2B durables en France, Europe, Japon, Corée et Amérique du Nord fondés sur la responsabilité directe du fabricant-chargeur.",
          locationTag: "EXPORT GLOBAL · UE · FRANCE · JAPON · USA",
        },
      ],
      highlights: [
        "Chargeur Exportateur Direct agréé (VINATEX VN CO., LTD. · MST 0318920721) — zéro commission de société de négoce",
        "Maquette CAD & contre-échantillon physique pré-série livrés en 5 à 7 jours calendaires",
        "Dossiers d’origine tarifaire préférentielle : EUR.1 / REX (accord UE–Vietnam EVFTA), VJEPA (Japon), Form B (USA)",
        "Incoterms® 2020 au choix : FOB Cat Lai (VNCLI), CIF port de destination ou DDP livré dédouané",
      ],
      specMetrics: [
        { label: "CONTRE-ÉCHANTILLON", value: "5–7 Jours calendaires" },
        { label: "PORT D’EMBARQUEMENT", value: "Cat Lai HCMC (VNCLI)" },
        { label: "INCOTERMS® 2020", value: "FOB · CIF · DDP" },
        { label: "DOSSIERS ORIGINE", value: "EUR.1 · REX · VJEPA · Form B" },
      ],
      sections: [
        {
          heading: "Pourquoi Acheter en Direct auprès d’un Fabricant-Exportateur Agréé Sécurise Vos Marges & Délais",
          paragraphs: [
            "De nombreux portails EPI d’Asie du Sud-Est agissent comme simples courtiers sous-traitant vos dossiers techniques à des ateliers non audités, sans maîtrise des bains de teinture ni de la détection d’aiguilles.",
            "VINATEX VN CO., LTD. (VTGS) opère en qualité de Chargeur Export Direct depuis son usine du District 12 à Hô Chi Minh-Ville, reliée en 22 km au port en eau profonde de Cat Lai (VNCLI) avec départs hebdomadaires vers Le Havre, Marseille-Fos, Anvers, Rotterdam, Hambourg et Tokyo.",
          ],
        },
        {
          heading: "Exécution en 4 Jalons : Envoi Liasses 48 h et Contre-Échantillon Physique en 5–7 Jours",
          paragraphs: [
            "Sous 24 à 48 h après réception de votre sélection RFQ ou dossier technique OEM, notre bureau export expédie les liasses physiques TH- et confirme le routage Incoterms® 2020.",
            "Dès validation du tissu et des marquages (broderie haute densité, transfert rétroréfléchissant FR ou écusson tissé), notre bureau CAD interne grade votre barème européen et livre un contre-échantillon physique en 5 à 7 jours calendaires avant lancement coupe CNC.",
          ],
        },
        {
          heading: "Droits de Douane Préférentiels UE–Vietnam (EVFTA EUR.1 / REX) & Dossier CQ Complet",
          paragraphs: [
            "Pour les importateurs français et européens, l’accord EVFTA optimise directement le coût rendu. Notre service documentaire établit les certificats EUR.1 et attestations REX, factures commerciales, listes de colisage par service, certificats OEKO-TEX® 100 et rapports CQ ISO 2859-1 (AQL 2.5).",
            "Ajoutez toute sélection parmi nos 140 références WORKX® (MOQ: 300pcs / SKU) au tiroir RFQ B2B, choisissez FOB, CIF ou DDP avec votre code port UN/LOCODE (ex. FRLEH, NLRTM) et cochez l’option CO/CQ pour recevoir une cotation usine sous 24 h ouvrées.",
          ],
        },
      ],
      paragraphs: [
        "Opérant comme exportateur direct à 22 km du port de Cat Lai (VNCLI), VINATEX VN (VTGS) supprime les intermédiaires du négoce EPI international.",
        "Notre bureau CAD et atelier prototypes livrent des contre-échantillons physiques en 5–7 jours avant production série en 25–50 jours.",
        "Chaque expédition FOB, CIF ou DDP (MOQ: 300pcs / SKU) est accompagnée des certificats EUR.1/REX, VJEPA ou Form B et du dossier AQL 2.5.",
      ],
    },
    de: {
      programCode: "PROGRAMM 06 · DIREKTEXPORT HAFEN CAT LAI (VNCLI)",
      badge: "GLOBALE LOGISTIK · FOB / CIF / DDP & EUR.1",
      dateLabel: "Dezember 2026 · VTGS Logistik- & Exportleitstand",
      readTime: "5 Min. Lesezeit",
      title:
        "Vom 7-Tage-CAD-Gegenmuster bis zum Hafen Cat Lai (VNCLI): Wie VTGS den direkten globalen PSA-Export per FOB, CIF & DDP abwickelt",
      excerpt:
        "Vermeiden Sie Zwischenhändleraufschläge und Zollverzögerungen durch direktes Werks-Merchandising, physische Freigabemuster in 5–7 Tagen und präferenzielle EVFTA-EUR.1-Ursprungsdokumente.",
      imageCaption:
        "VTGS-Fertigwarenlager im Bezirk 12, Ho-Chi-Minh-Stadt: Elektro-Schubmaststapler kommissioniert versiegelte Exportkartons ('MADE IN VIET NAM') für die Containerverladung über Cat Lai (VNCLI).",
      gallery: [
        {
          caption:
            "Schritt 04 — Direkte Containerbereitstellung ab Werk: Chargennummerierte Doppelwellkartons palettiert per Elektrostapler, 22 km vom Containerterminal Cat Lai (VNCLI).",
          locationTag: "VTGS VERSANDHALLE · CAT-LAI-KORRIDOR",
        },
        {
          caption:
            "Schritt 01 & 02 — Strukturierte RFQ-Abwicklung: Fixierung von Gewebecodes, Firmenfarben, Stick-/Transferlogos und 5–7-Tage-Gegenmusterterminen.",
          locationTag: "B2B-RFQ-DESK · 5–7 TAGE GEGENMUSTER",
        },
        {
          caption:
            "Schritt 03 — Fehlerfreie Überseeverpackung: PE-Feuchtigkeitsschutzliner und vertragsbezogene Kartonmarkierungen direkt an der Hashima-Isolierschleuse.",
          locationTag: "VTGS ISOLIERVERPACKUNG · CHARGENDOSSIER",
        },
        {
          caption:
            "Langfristige B2B-Partnerschaften in der DACH-Region, Europa, Japan, Korea und Nordamerika auf Basis direkter Herstellerverantwortung.",
          locationTag: "GLOBALER EXPORT · DACH · EU · USA · JAPAN",
        },
      ],
      highlights: [
        "Zugelassener Direktexporteur (VINATEX VN CO., LTD. · MST 0318920721) — ohne Handelszwischenstufen",
        "CAD-Maquette & physisches Vorserien-Gegenmuster (Counter-Sample) in 5–7 Kalendertagen",
        "Präferenzielle Ursprungsnachweise: EUR.1 / REX (EU-Vietnam-Freihandelsabkommen EVFTA), VJEPA, Form B",
        "Flexible Incoterms® 2020: FOB Cat Lai (VNCLI), CIF Zielhafen oder verzollte DDP-Hauszustellung",
      ],
      specMetrics: [
        { label: "VORABMUSTER", value: "5–7 Kalendertage" },
        { label: "VERLADEHAFEN", value: "Cat Lai HCMC (VNCLI)" },
        { label: "INCOTERMS® 2020", value: "FOB · CIF · DDP" },
        { label: "URSPRUNGSZEUGNISSE", value: "EUR.1 · REX · VJEPA · Form B" },
      ],
      sections: [
        {
          heading: "Warum der Direktbezug vom lizenzierten vietnamesischen Hersteller Marge & Liefertreue schützt",
          paragraphs: [
            "Viele südostasiatische PSA-Plattformen agieren lediglich als Handelsmakler ohne eigene Kontrolle über Färbepartien, Nadeldetektion oder Ausfuhrzollanmeldungen.",
            "VINATEX VN CO., LTD. (VTGS) exportiert als lizenzierter Direct Export Shipper direkt aus seinem Werk im Bezirk 12 in Ho-Chi-Minh-Stadt — nur 22 km vom Tiefseehafen Cat Lai (VNCLI) mit wöchentlichen Direktabfahrten nach Hamburg, Bremerhaven, Rotterdam, Antwerpen, Le Havre, Tokio und Los Angeles.",
          ],
        },
        {
          heading: "4-Stufen-Abwicklung: Vom 48-Stunden-Stoffmusterversand zum 7-Tage-Gegenmuster",
          paragraphs: [
            "Binnen 24–48 Stunden nach Eingang Ihrer RFQ-Auswahl oder Ihres OEM-Tech-Packs versendet unser Export-Desk physische TH-Stoffmusterbügel und bestätigt das Incoterms®-2020-Routing.",
            "Nach Freigabe von Gewebe und Logoverlung (Direktstickerei, FR-Reflextransfer oder Webemblem) gradiert unser CAD-Schnittstudio Ihren europäischen Größenspiegel und fertigt in 5 bis 7 Kalendertagen ein verbindliches physisches Freigabemuster vor Serienzuschnitt.",
          ],
        },
        {
          heading: "Zollvorteile durch EVFTA (EUR.1 / REX) & vollständige ISO-2859-1-Qualitätsdossiers",
          paragraphs: [
            "Für Importeure in Deutschland, Österreich, der Schweiz und der EU verbessert die Zollpräferenz unter dem EU-Vietnam-Freihandelsabkommen (EVFTA) unmittelbar die Einstandskalkulation. Unser Dokumententeam erstellt EUR.1- und REX-Ursprungserklärungen, Handelsrechnung, abteilungssortierte Packliste, OEKO-TEX®-100-Nachweise und AQL-2.5-Chargenprüfzeugnisse.",
            "Fügen Sie beliebige Artikel aus unseren 140 WORKX®-Modellen (MOQ: 300pcs je SKU) zum B2B-RFQ-Drawer hinzu, wählen Sie FOB, CIF oder DDP mit Ihrem UN/LOCODE-Zielhafen (z. B. DEHAM, NLRTM) und aktivieren Sie das CO/CQ-Dossier für ein verbindliches Werksangebot binnen 24 Werktagsstunden.",
          ],
        },
      ],
      paragraphs: [
        "Als lizenzierter Direktexporteur 22 km vor dem Hafen Cat Lai (VNCLI) schaltet VINATEX VN (VTGS) unnötige Handelszwischenstufen aus.",
        "Unser CAD- und Musteratelier liefert physische Freigabemuster in 5–7 Kalendertagen vor der 25–50-tägigen Serienfertigung.",
        "Jede FOB-, CIF- oder DDP-Lieferung (MOQ: 300pcs / SKU) wird mit EUR.1/REX-, VJEPA- oder Form-B-Ursprungsdokumenten und AQL-2.5-Prüfbericht ausgeliefert.",
      ],
    },
    ko: {
      programCode: "프로그램 06 · 깟라이항(VNCLI) 직수출 물류 데스크",
      badge: "글로벌 물류 · FOB / CIF / DDP & 특혜 원산지 증명",
      dateLabel: "2026년 12월 · VTGS 수출 물류·통관팀",
      readTime: "5분 분량",
      title:
        "7일 CAD 카운터샘플 제작부터 깟라이항(VNCLI) 선적까지: VTGS의 FOB·CIF·DDP 글로벌 PPE 직수출 프로세스",
      excerpt:
        "무역 중개상 마진과 통관 지연을 제거하세요. 공장 직영 머천다이징, 5–7일 실물 카운터샘플, 방습 파렛트 스태이징 및 한-베트남 FTA(VKFTA) / EVFTA EUR.1 특혜 원산지 서류를 원스톱 제공합니다.",
      imageCaption:
        "호치민시 12구 VTGS 완제품 물류창고: 깟라이항(VNCLI) 컨테이너 상차를 위해 전동 리치 지게차로 'MADE IN VIET NAM' 밀봉 수출 카톤을 스태이징하는 모습.",
      gallery: [
        {
          caption:
            "단계 04 — 공장 직결 컨테이너 출하 대기: 깟라이 국제 컨테이너 터미널(VNCLI)에서 22 km 거리의 창고에서 로트 번호별 이중 골판지 수출 박스를 파렛트 적재.",
          locationTag: "VTGS 출하 베이 · 깟라이 물류 회랑",
        },
        {
          caption:
            "단계 01 & 02 — 체계적인 B2B RFQ 온보딩: 원단 코드, 기업 배색, 자수/열전사 로고 사양 및 5–7일 카운터샘플 일정을 확정합니다.",
          locationTag: "B2B RFQ 데스크 · 5–7일 샘플 제작",
        },
        {
          caption:
            "단계 03 — 무결점 수출 패킹: 하시마 검침 격리 해치에서 직접 내부 PE 방습 비닐과 계약별 카톤 마킹을 적용해 포장합니다.",
          locationTag: "VTGS 격리 패킹 · 로트 도시에",
        },
        {
          caption:
            "투명한 직수출 제조사 책임 체계를 바탕으로 한국, 일본, 유럽, 북미 및 중동 B2B 바이어와 장기 파트너십을 구축하고 있습니다.",
          locationTag: "글로벌 직수출 · 한국 · 일본 · EU · 미국",
        },
      ],
      highlights: [
        "공인 직수출 제조 법인(VINATEX VN CO., LTD. · MST 0318920721) — 중개 무역상 마진 제로",
        "CAD 마케트 도안 및 실물 양산 전 카운터샘플(Counter-Sample) 5–7일(달력일) 내 신속 제공",
        "특혜 관세 원산지 증명 완비: VKFTA / Form AK(한국), VJEPA(일본), EUR.1 / REX(EU EVFTA), Form B(미국)",
        "유연한 Incoterms® 2020 조건: FOB 깟라이항(VNCLI), CIF 도착항 또는 관세 포함 DDP 도어투도어 납품",
      ],
      specMetrics: [
        { label: "카운터샘플 제작", value: "5–7 일(달력일)" },
        { label: "선적항 (POL)", value: "호치민 깟라이항 (VNCLI)" },
        { label: "INCOTERMS® 2020", value: "FOB · CIF · DDP" },
        { label: "원산지 증명서", value: "VKFTA · EUR.1 · VJEPA · Form B" },
      ],
      sections: [
        {
          heading: "베트남 인허가 직수출 제조 공장과 직거래해야 마진과 납기를 지킬 수 있는 이유",
          paragraphs: [
            "동남아 기반의 상당수 PPE 소싱 포털은 자체 생산 라인 없이 여러 영세 하청 공장에 작업지시서만 전달하는 브로커 형태로 운영되어, 원단 로트 관리나 검침, 세관 원산지 검증 시 심각한 납기 지연을 초래합니다.",
            "VINATEX VN CO., LTD.(VTGS)는 호치민시 12구 공장에서 직접 수출 통관을 수행하는 Direct Export Shipper로서, 베트남 최대 심수 컨테이너항인 깟라이항(VNCLI)을 통해 부산, 인천, 광양, 도쿄, 로테르담, 함부르크, 로스앤젤레스행 직항 노선에 매주 연결됩니다.",
          ],
        },
        {
          heading: "48시간 스와치 발송부터 7일 실물 카운터샘플 확정까지 4단계 마일스톤",
          paragraphs: [
            "온라인 RFQ 품목 선택 또는 OEM 테크팩 접수 후 24–48시간 이내에 수출 머천다이징 데스크에서 실물 TH- 스와치 행거를 발송하고 Incoterms® 2020 운송 경로를 확정합니다.",
            "원단과 기업 로고 사양(고밀도 자수, FR 반사 열전사, 직조 라벨)이 승인되면 사내 CAD 패턴실이 한국·유럽·북미 체형 스펙에 맞춰 그레이딩한 뒤 5~7일 내에 실물 카운터샘플을 제작해 양산 전 골든 샘플을 확정합니다.",
          ],
        },
        {
          heading: "한-베트남 FTA(VKFTA), EU EVFTA(EUR.1), 일본 VJEPA 특혜 관세 및 AQL 2.5 품질 보증 패키지",
          paragraphs: [
            "한국, 일본, 유럽 수입사에게 원산지 증명 정합성은 수입 통관 원가와 직결됩니다. VTGS 수출 서류팀은 한-베트남 FTA(VKFTA / Form KV·AK), EU EVFTA(EUR.1 / REX), 일본 VJEPA, 미국 Form B와 함께 상업송장, 부서별 패킹리스트, OEKO-TEX® 100 원단 성적서, ISO 2859-1(AQL 2.5) 선적 전 품질 검사서를 일괄 발행합니다.",
            "140종 WORKX® 모델(SKU당 MOQ: 300pcs) 중 원하는 품목을 온라인 B2B RFQ 드로어에 담고 FOB, CIF 또는 DDP 조건과 도착항(예: KRPUS, KRINC) 및 CO/CQ 옵션을 선택해 제출하시면 24영업시간 이내에 공식 공장 견적서를 회신드립니다.",
          ],
        },
      ],
      paragraphs: [
        "깟라이항(VNCLI)에서 22 km 거리에 위치한 공인 직수출 제조사 VINATEX VN(VTGS)은 해외 PPE 조달에서 불필요한 무역 중개 단계를 제거합니다.",
        "사내 CAD 패턴실과 샘플 라인이 5–7일 내 실물 카운터샘플을 제공하고, 25–50일 자동화 양산 및 방습 파렛트 포장을 수행합니다.",
        "모든 FOB, CIF, DDP 선적(MOQ: 300pcs)에 VKFTA, EUR.1, VJEPA, Form B 원산지 증명 및 AQL 2.5 품질 도시에를 지원합니다.",
      ],
    },
  },
};

export function localizeEditorialArticle(
  article: EditorialArticle,
  locale: Locale,
): EditorialArticle {
  if (locale === "en") return article;
  const byLocale = EDITORIAL_TRANSLATIONS[article.id];
  const patch = byLocale?.[locale];
  if (!patch) return article;

  return {
    ...article,
    programCode: patch.programCode,
    badge: patch.badge,
    dateLabel: patch.dateLabel,
    readTime: patch.readTime,
    title: patch.title,
    excerpt: patch.excerpt,
    imageCaption: patch.imageCaption,
    imageAlt: patch.imageCaption,
    gallery: article.gallery.map((g, idx) => {
      const gp = patch.gallery[idx];
      if (!gp) return g;
      return {
        ...g,
        caption: gp.caption,
        locationTag: gp.locationTag,
        alt: gp.caption,
      };
    }),
    highlights: patch.highlights,
    specMetrics: patch.specMetrics,
    sections: patch.sections,
    paragraphs: patch.paragraphs,
  };
}
