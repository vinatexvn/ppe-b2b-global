import type { PpeCategory, PpeSku } from "@/data/ppe-schema";
import { getSkuTechnicalBadge } from "../brand-content";
import { CATEGORY_META, type CategoryMeta } from "../format";
import {
  CATEGORY_SEO_PAGES,
  STANDARD_SEO_PAGES,
  type CategorySlug,
  type StandardSlug,
} from "../seo";
import type { Locale } from "./locales";

export interface LocalizedCategorySeoText {
  readonly eyebrow: string;
  readonly h1: string;
  readonly overviewLead: string;
}

export interface LocalizedStandardSeoText {
  readonly eyebrow: string;
  readonly breadcrumbLabel: string;
  readonly h1: string;
  readonly lead: string;
  readonly technicalScope: string;
}

export const CATEGORY_META_BY_LOCALE: Record<Locale, Record<PpeCategory, CategoryMeta>> = {
  en: CATEGORY_META,
  vi: {
    protective_clothing: {
      label: "Quần áo bảo hộ & Đồng phục",
      shortLabel: "Quần áo BHLĐ",
      badgeClass: CATEGORY_META.protective_clothing.badgeClass,
      constructionSpecs: [
        {
          label: "Sản xuất trực tiếp tại nhà máy VTGS",
          value: "Bàn cắt chân không CNC V9E (sai số < 1 mm) · Đường may cuốn 2 kim & đính bọ gia cố điểm chịu lực",
        },
        {
          label: "Hệ vải kỹ thuật, Chống cháy & Kho lạnh",
          value: "Vải kaki công nghiệp TH- (195–280 gsm) · Vải chống cháy Meta-Aramid & 88/12 FR · Vỏ 300D phủ PU chống lạnh",
        },
        {
          label: "Kiểm soát chất lượng xuất khẩu",
          value: "100% qua máy dò kim băng tải Hashima · Kiểm định lô hàng ISO 2859-1 (AQL 2.5)",
        },
      ],
    },
    rainwear: {
      label: "Áo mưa bảo hộ công nghiệp",
      shortLabel: "Áo mưa",
      badgeClass: CATEGORY_META.rainwear.badgeClass,
      constructionSpecs: [
        {
          label: "Hệ vải chống thấm nước 100%",
          value: "PVC/Polyester dày · PVC/Polyester 170T thoáng khí · Vải dệt kim Stretch-PU co giãn · Laminate PVC chống cháy 3 lớp",
        },
        {
          label: "Ép seam nhiệt & Hàn cao tần",
          value: "Đường hàn nhiệt cao tần (HF) không kim & dán băng keo PU khí nóng đạt chuẩn EN 343 Class 3:1",
        },
        {
          label: "Thiết kế chống bão công trường",
          value: "Nẹp chắn mưa kép · Áo choàng thông gió lưng · Dải phản quang 50 mm tiêu chuẩn hàng hải/sân bay",
        },
      ],
    },
    safety_vests: {
      label: "Áo phản quang công trường",
      shortLabel: "Áo phản quang",
      badgeClass: CATEGORY_META.safety_vests.badgeClass,
      constructionSpecs: [
        {
          label: "Vải nền huỳnh quang độ sáng cao",
          value: "Polyester đan dọc 120 gsm thoáng khí · Lưới mắt chim (birdseye mesh) · Vải Oxford 300D cho kỹ sư giám sát",
        },
        {
          label: "Cấu trúc băng phản quang 50 mm",
          value: "Phản quang hạt thủy tinh bạc & vi lăng trụ PVC đạt chuẩn EN ISO 20471 Class 2 & ANSI/ISEA 107 Type R",
        },
        {
          label: "Tiện ích kỹ sư hiện trường",
          value: "Túi thẻ tên PVC trong suốt · Quai cài bộ đàm · Hệ nhiều túi khóa kéo cho trắc địa & điều phối hiện trường",
        },
      ],
    },
    hand_protection: {
      label: "Găng tay bảo hộ lao động",
      shortLabel: "Găng tay",
      badgeClass: CATEGORY_META.hand_protection.badgeClass,
      constructionSpecs: [
        {
          label: "Găng da bò, Hàn điện & Sợi chống cắt",
          value: "Da bò tách lớp cơ khí & găng hàn dài 35 cm lót nỉ · Lõi dệt 13G không đường may sợi HPPE chống cắt & nylon",
        },
        {
          label: "Lớp phủ chính xác & Kháng hóa chất",
          value: "Phủ Nitrile đen kháng dầu · PU trắng phòng sạch ít xơ bụi · Latex nhăn bám dính · PVC & cao su kháng axit/kiềm",
        },
        {
          label: "Tiêu chuẩn bảo vệ tay quốc tế",
          value: "Đạt chuẩn cơ học/chống cắt EN 388, chịu nhiệt hàn EN 407, kháng hóa chất EN ISO 374 & ANSI/ISEA 105",
        },
      ],
    },
    safety_footwear: {
      label: "Giày bảo hộ lao động",
      shortLabel: "Giày bảo hộ",
      badgeClass: CATEGORY_META.safety_footwear.badgeClass,
      constructionSpecs: [
        {
          label: "Thân giày & Mũi chịu lực 200 J",
          value: "Da bò nguyên tấm trượt nước, da nubuck, microfiber hoặc dệt 3D Flyknit · Mũi thép/composite 200 J / 15 kN",
        },
        {
          label: "Đế giày & Cách điện / Chịu nhiệt HRO",
          value: "Đế phun trực tiếp PU/PU kép, đế gân Desma, EVA/cao su hoặc cao su Nitrile chịu nhiệt 300 °C HRO · Cách điện 6–10 kV",
        },
        {
          label: "Lót chống đinh & Phom công thái học",
          value: "Đế giữa chống đâm xuyên 1.100 N · Lót lưới 3D thoáng khí hoặc da heo · Dải cỡ EU 34–47 êm chân cả ca dài",
        },
      ],
    },
    head_protection: {
      label: "Mũ bảo hộ công nghiệp",
      shortLabel: "Mũ bảo hộ",
      badgeClass: CATEGORY_META.head_protection.badgeClass,
      constructionSpecs: [
        {
          label: "Vỏ mũ chịu va đập cao",
          value: "Nhựa HDPE & ABS đúc phun mật độ cao · Kiểu có lỗ thoáng khí, mũ kín cách điện & mũ vành rộng 360°",
        },
        {
          label: "Lồng giảm chấn 4 điểm & 6 điểm",
          value: "Đai treo vải dệt hoặc LDPE hấp thụ xung lực · Vòng đầu điều chỉnh 52–62 cm kèm đệm trán thấm mồ hôi",
        },
        {
          label: "Tiêu chuẩn & In logo doanh nghiệp",
          value: "Đạt chuẩn EN 397 / EN 812 & ANSI/ISEA Z89.1 · Khe cắm chụp tai/kính chắn 30 mm & in tampon logo OEM",
        },
      ],
    },
  },
  ja: {
    protective_clothing: {
      label: "作業服・防護ユニフォーム",
      shortLabel: "作業服",
      badgeClass: CATEGORY_META.protective_clothing.badgeClass,
      constructionSpecs: [
        {
          label: "VTGS自社工場による一貫縫製",
          value: "CNC V9E自動真空裁断（誤差1 mm未満） · 2本針巻き縫いおよび負荷箇所バータック補強",
        },
        {
          label: "機能性・難燃・防寒テキスタイル",
          value: "TH-産業用ツイル（195–280 gsm） · メタアラミド＆88/12難燃生地 · 300D PU中綿防寒シェル",
        },
        {
          label: "日本基準の輸出品質管理",
          value: "日本製ハシマ（Hashima）コンベア検針機100%通過 · ISO 2859-1（AQL 2.5）出荷前抜取検査",
        },
      ],
    },
    rainwear: {
      label: "産業用防水レインウェア",
      shortLabel: "レインウェア",
      badgeClass: CATEGORY_META.rainwear.badgeClass,
      constructionSpecs: [
        {
          label: "100%完全防水シェル構造",
          value: "重作業用PVC/ポリエステル · 170T背面ベンチレーション仕様 · 伸縮ストレッチPU · 3層難燃PVCラミネート",
        },
        {
          label: "高周波ウェルダー＆熱風シームシール",
          value: "針穴のない高周波（HF）熱溶着シームおよびPUホットエアシームテープ加工（EN 343 Class 3:1準拠）",
        },
        {
          label: "荒天現場向けエルゴノミクス",
          value: "二重ストームフラップ前立て · 背面通気ケープ · 50 mm高輝度再帰反射テープ（港湾・空港対応）",
        },
      ],
    },
    safety_vests: {
      label: "高視認性反射安全ベスト",
      shortLabel: "安全ベスト",
      badgeClass: CATEGORY_META.safety_vests.badgeClass,
      constructionSpecs: [
        {
          label: "高視認性蛍光ベース生地",
          value: "120 gsm通気経編ポリエステル · バードアイメッシュ · 監督者向け高耐久300Dオックスフォード",
        },
        {
          label: "50 mm再帰反射テープ仕様",
          value: "EN ISO 20471 Class 2およびANSI/ISEA 107 Type R準拠ガラスビーズ・マイクロプリズム反射材",
        },
        {
          label: "現場エンジニア実用装備",
          value: "透明PVC IDカードホルダー · 無線機マイクループ · 多機能ファスナーポケット（測量・空港地上業務）",
        },
      ],
    },
    hand_protection: {
      label: "産業用安全・作業手袋",
      shortLabel: "安全手袋",
      badgeClass: CATEGORY_META.hand_protection.badgeClass,
      constructionSpecs: [
        {
          label: "牛床革・溶接用・耐切創ライナー",
          value: "厳選牛床革リガー手袋＆35 cm裏地付溶接ガントレット · 13GシームレスHPPE耐切創およびナイロン編手",
        },
        {
          label: "精密組立＆耐薬品コーティング",
          value: "耐油ブラックニトリル · 低発塵クリーンルーム白PU · 天然ゴムリンクル加工 · 二重浸漬PVC＆耐酸アルカリゴム",
        },
        {
          label: "国際手部保護規格準拠",
          value: "EN 388（耐摩耗・耐切創）、EN 407（耐熱・溶接）、EN ISO 374（耐薬品）、ANSI/ISEA 105対応",
        },
      ],
    },
    safety_footwear: {
      label: "産業用安全靴・絶縁ブーツ",
      shortLabel: "安全靴",
      badgeClass: CATEGORY_META.safety_footwear.badgeClass,
      constructionSpecs: [
        {
          label: "アッパー素材＆200 J先芯構造",
          value: "撥水フルグレイン牛革、ヌバック、マイクロファイバー、3Dフライニット · 200 J耐衝撃コンポジット/鋼製先芯",
        },
        {
          label: "4種のソール技術＆絶縁・耐熱HRO",
          value: "2層PU/PUダイレクト製法、Desmaソール、EVA/ラバー、300 °C耐熱HROニトリル底 · 6kV–10kV電気絶縁モデル",
        },
        {
          label: "踏抜き防止中底＆ワイド設計",
          value: "1,100 N耐踏抜きミッドソール · 通気3Dエアメッシュ/豚革裏地 · EU 34–47サイズ展開",
        },
      ],
    },
    head_protection: {
      label: "産業用安全ヘルメット",
      shortLabel: "ヘルメット",
      badgeClass: CATEGORY_META.head_protection.badgeClass,
      constructionSpecs: [
        {
          label: "高耐衝撃HDPE / ABS帽体",
          value: "高密度射出成形HDPEおよびABSシェル · 通気孔付き、電気作業用非通気、360°フルブリム仕様",
        },
        {
          label: "4点式・6点式衝撃吸収ハンモック",
          value: "織りテープまたはLDPEサスペンション · 頭囲52–62 cm調整ヘッドバンド＆交換式スウェットバンド",
        },
        {
          label: "規格適合＆企業ロゴ印刷",
          value: "EN 397 / EN 812およびANSI/ISEA Z89.1準拠 · 30 mmイヤーマフ/バイザー用スロット＆OEMパッド印刷対応",
        },
      ],
    },
  },
  fr: {
    protective_clothing: {
      label: "Vêtements de travail & Uniformes",
      shortLabel: "Vêtements",
      badgeClass: CATEGORY_META.protective_clothing.badgeClass,
      constructionSpecs: [
        {
          label: "Fabrication directe usine VTGS",
          value: "Coupe automatisée CNC V9E (< 1 mm) · Coutures rabattues double aiguille & points d’arrêt renforcés",
        },
        {
          label: "Tissus techniques, Ignifuges & Grand froid",
          value: "Croisé industriel TH- (195–280 g/m²) · Méta-aramide inhérent & FR 88/12 · Parkas 300D enduit PU isolées",
        },
        {
          label: "Assurance qualité export",
          value: "Détection d’aiguilles sur convoyeur Hashima à 100 % · Contrôle lot ISO 2859-1 (NQA / AQL 2.5)",
        },
      ],
    },
    rainwear: {
      label: "Vêtements de pluie industriels",
      shortLabel: "Pluie",
      badgeClass: CATEGORY_META.rainwear.badgeClass,
      constructionSpecs: [
        {
          label: "Membranes 100 % imperméables",
          value: "PVC/Polyester lourd · 170T ventilé · Maille Stretch-PU souple · Laminé PVC ignifuge tri-couche",
        },
        {
          label: "Soudure HF & Coutures étanchées",
          value: "Soudures haute fréquence (HF) sans piqûre & bandes PU thermo-soudées à l’air chaud (EN 343 Classe 3:1)",
        },
        {
          label: "Ergonomie intempéries & offshore",
          value: "Double rabat tempête · Cape dorsale ventilée · Bandes rétroréfléchissantes 50 mm haute visibilité",
        },
      ],
    },
    safety_vests: {
      label: "Gilets de sécurité haute visibilité",
      shortLabel: "Gilets HV",
      badgeClass: CATEGORY_META.safety_vests.badgeClass,
      constructionSpecs: [
        {
          label: "Supports fluorescents respirants",
          value: "Maille polyester 120 g/m² · Maille ajourée birdseye · Oxford 300D renforcé pour ingénieurs et chefs de chantier",
        },
        {
          label: "Bandes rétroréfléchissantes 50 mm",
          value: "Bandes microbilles argent et microprismatiques conformes EN ISO 20471 Classe 2 & ANSI/ISEA 107 Type R",
        },
        {
          label: "Fonctionnalité chantier & logistique",
          value: "Porte-badge PVC transparent · Passants radio · Gilets multipoches zippés pour géomètres et pistes aéroportuaires",
        },
      ],
    },
    hand_protection: {
      label: "Gants de travail & de sécurité",
      shortLabel: "Gants",
      badgeClass: CATEGORY_META.hand_protection.badgeClass,
      constructionSpecs: [
        {
          label: "Cuir bovin, Soudage & Tricot anti-coupure",
          value: "Croûte de cuir bovin manutention & manchettes soudage 35 cm · Tricot 13G sans couture HPPE anti-coupure & nylon",
        },
        {
          label: "Enductions précision & chimie",
          value: "Nitrile noir anti-huile · PU blanc salle blanche · Latex naturel adhérisé · PVC double trempage & caoutchouc",
        },
        {
          label: "Conformité européenne & ANSI",
          value: "Conçus selon EN 388 (mécanique/coupure), EN 407 (chaleur/soudure), EN ISO 374 (chimie) & ANSI/ISEA 105",
        },
      ],
    },
    safety_footwear: {
      label: "Chaussures & Bottes de sécurité",
      shortLabel: "Chaussures",
      badgeClass: CATEGORY_META.safety_footwear.badgeClass,
      constructionSpecs: [
        {
          label: "Tiges techniques & Embout 200 J",
          value: "Cuir pleine fleur hydrofuge, nubuck, microfibre ou Flyknit 3D · Embout composite ou acier 200 J / 15 kN",
        },
        {
          label: "Semelles, Diélectrique & HRO 300 °C",
          value: "Injection directe PU/PU bi-densité, Desma, EVA/caoutchouc ou nitrile HRO 300 °C · Isolation électrique 6–10 kV",
        },
        {
          label: "Anti-perforation & Chaussant ergonomique",
          value: "Semelle anti-perforation 1 100 N · Doublure mesh 3D respirante ou cuir · Pointures UE 34 à 47",
        },
      ],
    },
    head_protection: {
      label: "Casques de sécurité & Casquettes",
      shortLabel: "Casques",
      badgeClass: CATEGORY_META.head_protection.badgeClass,
      constructionSpecs: [
        {
          label: "Calottes antichocs HDPE & ABS",
          value: "Coques injectées haute densité HDPE et ABS · Modèles ventilés, non ventilés diélectriques & bord large 360°",
        },
        {
          label: "Coiffe amortissante 4 & 6 points",
          value: "Harnais sangle textile ou LDPE · Tour de tête réglable 52–62 cm avec bandeau anti-transpiration remplaçable",
        },
        {
          label: "Normes & Marquage logo OEM",
          value: "Conformes EN 397 / EN 812 & ANSI/ISEA Z89.1 · Fentes universelles 30 mm (coquilles/visière) & tampographie",
        },
      ],
    },
  },
  de: {
    protective_clothing: {
      label: "Arbeitskleidung & Schutzanzüge",
      shortLabel: "Arbeitskleidung",
      badgeClass: CATEGORY_META.protective_clothing.badgeClass,
      constructionSpecs: [
        {
          label: "Direktfertigung im VTGS-Werk",
          value: "Automatischer CNC-V9E-Vakuumzuschnitt (< 1 mm Toleranz) · Doppelte Kappnähte & Riegelstiche an Belastungspunkten",
        },
        {
          label: "Arbeits-, Flammschutz- & Wintergewebe",
          value: "TH-Industrieköper (195–280 g/m²) · Inhärenter Meta-Aramid & 88/12 Flammschutz · 300D PU-Winterparkas",
        },
        {
          label: "Export-Qualitätssicherung",
          value: "100 % Hashima-Durchlauf-Nadeldetektion · Chargenprüfung nach ISO 2859-1 (AQL 2.5)",
        },
      ],
    },
    rainwear: {
      label: "Industrie-Regenschutzkleidung",
      shortLabel: "Regenkleidung",
      badgeClass: CATEGORY_META.rainwear.badgeClass,
      constructionSpecs: [
        {
          label: "100 % wasserdichte Außenmaterialien",
          value: "Schweres PVC/Polyester · 170T belüftet · Flexibles Stretch-PU · Dreilagiges flammhemmendes PVC-Laminat",
        },
        {
          label: "HF-Schweißnähte & Heißluft-Seam-Sealing",
          value: "Nadellose Hochfrequenz-(HF)-Schweißnähte & PU-Heißluft-Nahtversiegelung gemäß EN 343 Klasse 3:1",
        },
        {
          label: "Sturmschutz-Ergonomie",
          value: "Doppelte Sturmleisten · Rückenbelüftung · 50 mm retroreflektierende Hochleistungsstreifen",
        },
      ],
    },
    safety_vests: {
      label: "Warnschutzwesten (Hi-Vis)",
      shortLabel: "Warnwesten",
      badgeClass: CATEGORY_META.safety_vests.badgeClass,
      constructionSpecs: [
        {
          label: "Fluoreszierende Trägergewebe",
          value: "120 g/m² Kettenwirk-Polyester · Atmungsaktives Birdseye-Mesh · Robustes 300D Oxford für Bauleiter",
        },
        {
          label: "50 mm Reflexstreifen-Architektur",
          value: "Zertifiziert nach EN ISO 20471 Klasse 2 & ANSI/ISEA 107 Typ R (Glasperlen- & Mikroprismen-Reflexband)",
        },
        {
          label: "Ingenieur- & Baustellenausstattung",
          value: "Klarsicht-Ausweistasche · Funkgeräteschlaufen · Mehrweg-Reißverschlusstaschen für Vermessung & Vorfeld",
        },
      ],
    },
    hand_protection: {
      label: "Arbeits- & Sicherheitshandschuhe",
      shortLabel: "Handschuhe",
      badgeClass: CATEGORY_META.hand_protection.badgeClass,
      constructionSpecs: [
        {
          label: "Rindspaltleder, Schweißer & Schnittschutz",
          value: "Rindspaltleder-Montagehandschuhe & 35 cm Schweißerstulpen · Nahtlose 13G-HPPE-Schnittschutz- & Nylonliner",
        },
        {
          label: "Präzisions- & Chemikalienbeschichtungen",
          value: "Ölfester schwarzer Nitril · Fusselarmes Reinraum-PU · Schrumpflatex · Doppelt getauchtes PVC & Naturkautschuk",
        },
        {
          label: "Zertifizierter Handschutz",
          value: "Ausgelegt nach EN 388 (Mechanik/Schnitt), EN 407 (Hitze/Schweißen), EN ISO 374 (Chemie) & ANSI/ISEA 105",
        },
      ],
    },
    safety_footwear: {
      label: "Sicherheitsschuhe & Schutzstiefel",
      shortLabel: "Sicherheitsschuhe",
      badgeClass: CATEGORY_META.safety_footwear.badgeClass,
      constructionSpecs: [
        {
          label: "Schaftmaterialien & 200-J-Zehenschutz",
          value: "Wasserabweisendes Vollrindleder, Nubuk, Mikrofaser oder 3D-Flyknit · 200 J Composite- oder Stahlkappe",
        },
        {
          label: "Laufsohlen, Dielektrik & 300 °C HRO",
          value: "Direktangespritztes PU/PU, Desma-Sohle, EVA/Gummi oder 300 °C HRO-Nitril · 6–10 kV Elektroisolierung (EH)",
        },
        {
          label: "Durchtrittschutz & Mehrweiten-Passform",
          value: "1.100 N durchtrittsichere Zwischensohle · 3D-Mesh- oder Lederfutter · Größen EU 34 bis 47",
        },
      ],
    },
    head_protection: {
      label: "Industrie-Schutzhelme & Anstoßkappen",
      shortLabel: "Schutzhelme",
      badgeClass: CATEGORY_META.head_protection.badgeClass,
      constructionSpecs: [
        {
          label: "Schlagfeste HDPE- & ABS-Helmschalen",
          value: "Hochdicht spritzgegossenes HDPE & ABS · Belüftet, unbelüftet für Elektriker & 360°-Vollrand-Ausführung",
        },
        {
          label: "4-Punkt- & 6-Punkt-Innenausstattung",
          value: "Stoßdämpfende Textilbänder oder LDPE-Aufhängung · Verstellbares Kopfband (52–62 cm) mit Schweißband",
        },
        {
          label: "Normen & Firmenlogo-Tampondruck",
          value: "Gemäß EN 397 / EN 812 & ANSI/ISEA Z89.1 · 30-mm-Stecktaschen für Gehörschutz/Visier & OEM-Logodruck",
        },
      ],
    },
  },
  ko: {
    protective_clothing: {
      label: "산업용 작업복 및 특수 방호복",
      shortLabel: "작업복",
      badgeClass: CATEGORY_META.protective_clothing.badgeClass,
      constructionSpecs: [
        {
          label: "VTGS 직영 공장 자동화 봉제",
          value: "CNC V9E 진공 자동 재단(오차 1 mm 미만) · 2본침 쌈솔 봉제 및 하중 부위 바텍(Bar-tack) 보강",
        },
        {
          label: "기능성·방염(FR)·방한 원단 라인업",
          value: "TH- 산업용 트윌(195–280 gsm) · 메타아라미드 및 88/12 방염 원단 · 300D PU 코팅 방한 파카",
        },
        {
          label: "수출 품질 보증 시스템",
          value: "일본 하시마(Hashima) 컨베이어 검침기 100% 전수 통과 · ISO 2859-1(AQL 2.5) 선적 전 품질 검사",
        },
      ],
    },
    rainwear: {
      label: "산업용 방수 우의 (레인웨어)",
      shortLabel: "방수 우의",
      badgeClass: CATEGORY_META.rainwear.badgeClass,
      constructionSpecs: [
        {
          label: "100% 완전 방수 쉘 시스템",
          value: "중작업용 PVC/폴리에스터 · 170T 통풍형 · 신축성 스트레치-PU · 3중 방염(FR) PVC 라미네이트",
        },
        {
          label: "고주파 열접착 및 핫에어 심실링",
          value: "바늘 구멍 없는 고주파(HF) 무봉제 열융착 및 PU 핫에어 심실링 테이프 처리(EN 343 Class 3:1)",
        },
        {
          label: "악천후 현장 인체공학 설계",
          value: "이중 스톰 플랩 여밈 · 등판 통기 케이프 · 항만·공항용 50 mm 고휘도 재귀반사 테이프",
        },
      ],
    },
    safety_vests: {
      label: "고시인성 반사 안전조끼",
      shortLabel: "안전조끼",
      badgeClass: CATEGORY_META.safety_vests.badgeClass,
      constructionSpecs: [
        {
          label: "고시인성 형광 베이스 원단",
          value: "120 gsm 통기성 경편 폴리에스터 · 버드아이 메쉬 · 현장 관리자용 고강도 300D 옥스포드",
        },
        {
          label: "50 mm 재귀반사 테이프 설계",
          value: "EN ISO 20471 Class 2 및 ANSI/ISEA 107 Type R 규격 글래스비드·마이크로프리즘 반사띠",
        },
        {
          label: "엔지니어·감리 현장 수납성",
          value: "투명 PVC 신분증 포켓 · 무전기 마이크 루프 · 다용도 지퍼 포켓(측량·물류·건설 현장)",
        },
      ],
    },
    hand_protection: {
      label: "산업용 안전장갑 및 작업장갑",
      shortLabel: "안전장갑",
      badgeClass: CATEGORY_META.hand_protection.badgeClass,
      constructionSpecs: [
        {
          label: "소가죽·용접·베임방지 라이너",
          value: "엄선된 소가죽 리거 장갑 및 35 cm 기모 안감 용접 장갑 · 13게이지 심리스 HPPE 베임방지 및 나일론 편직",
        },
        {
          label: "정밀 조립 및 내화학 코팅",
          value: "내유성 블랙 니트릴 · 저발진 클린룸 화이트 PU · 천연 라텍스 주름 코팅 · 이중 침지 PVC 및 내산 고무",
        },
        {
          label: "국제 손 보호 안전 인증 규격",
          value: "EN 388(기계적 위험·베임), EN 407(내열·용접), EN ISO 374(내화학) 및 ANSI/ISEA 105 준수",
        },
      ],
    },
    safety_footwear: {
      label: "산업용 안전화 및 절연화",
      shortLabel: "안전화",
      badgeClass: CATEGORY_META.safety_footwear.badgeClass,
      constructionSpecs: [
        {
          label: "갑피 소재 및 200 J 토캡 구조",
          value: "발수 천연 소가죽, 누벅, 마이크로파이버, 3D 플라이니트 · 200 J 충격 보호 컴포지트/스틸 선심",
        },
        {
          label: "4대 아웃솔 공법 및 절연·내열 HRO",
          value: "이중밀도 PU/PU 직사출, Desma 아웃솔, EVA/러버, 300 °C HRO 니트릴 고무창 · 6kV–10kV 절연 모델",
        },
        {
          label: "관통방지 중창 및 와이드 라스트",
          value: "1,100 N 못 관통 방지 미드솔 · 통기성 3D 에어메쉬/돈피 내피 · EU 34–47 전 사이즈",
        },
      ],
    },
    head_protection: {
      label: "산업용 안전모 및 범프캡",
      shortLabel: "안전모",
      badgeClass: CATEGORY_META.head_protection.badgeClass,
      constructionSpecs: [
        {
          label: "고충격 HDPE 및 ABS 모체",
          value: "고밀도 사출 성형 HDPE·ABS 쉘 · 통기구형, 전기 작업용 비통기형, 360° 와이드 풀브림 설계",
        },
        {
          label: "4점식·6점식 충격 흡수 착장체",
          value: "웨빙 테이프 또는 LDPE 서스펜션 크래들 · 둘레 52–62 cm 조절 헤드밴드 및 땀 흡수 밴드",
        },
        {
          label: "국제 규격 및 기업 로고 인쇄",
          value: "EN 397 / EN 812 및 ANSI/ISEA Z89.1 준수 · 30 mm 귀마개/보안면 슬롯 및 OEM 패드 인쇄",
        },
      ],
    },
  },
};

export const CATEGORY_SEO_BY_LOCALE: Record<Locale, Record<CategorySlug, LocalizedCategorySeoText>> = {
  en: Object.fromEntries(
    CATEGORY_SEO_PAGES.map((c) => [
      c.slug,
      {
        eyebrow: `B2B PPE EXPORT CATEGORY · ${c.label.toUpperCase()}`,
        h1: c.h1,
        overviewLead: c.overviewLead,
      },
    ]),
  ) as Record<CategorySlug, LocalizedCategorySeoText>,
  vi: {
    "protective-clothing": {
      eyebrow: "DANH MỤC XUẤT KHẨU B2B · QUẦN ÁO BẢO HỘ & ĐỒNG PHỤC",
      h1: "Quần Áo Bảo Hộ & Đồng Phục Kỹ Thuật WORKX® — 46 Mẫu Sản Xuất Trực Tiếp Tại VTGS",
      overviewLead:
        "Trải vải chân không và cắt tự động trên bàn CNC V9E (sai số < 1 mm) tại nhà máy VINATEX VN (VTGS) Quận 12, TP.HCM; may lập trình dưỡng, cuốn sườn 2 kim, 100% qua máy dò kim băng tải Hashima và kiểm định ISO 2859-1 (AQL 2.5).",
    },
    rainwear: {
      eyebrow: "DANH MỤC XUẤT KHẨU B2B · ÁO MƯA BẢO HỘ CÔNG NGHIỆP",
      h1: "Áo Mưa Bảo Hộ Công Nghiệp WORKX® — Bộ Mưa Hàn Cao Tần PVC & Dán Seam PU Chống Thấm",
      overviewLead:
        "Thiết kế chuyên dụng cho giàn khoan ngoài khơi, cảng container, sân bay và ca trực mưa bão với đường hàn nhiệt cao tần (HF) không lỗ kim, ép băng keo PU khí nóng EN 343 Class 3:1 và dải phản quang 50 mm.",
    },
    "safety-vests": {
      eyebrow: "DANH MỤC XUẤT KHẨU B2B · ÁO PHẢN QUANG CÔNG TRƯỜNG",
      h1: "Áo Phản Quang Bảo Hộ WORKX® — 26 Mẫu Kỹ Sư, Trắc Địa & Lưới Thoáng Khí",
      overviewLead:
        "Sản xuất tại VINATEX VN (VTGS) trên nền polyester đan dọc 120 gsm, lưới mắt chim thoáng khí và Oxford 300D bền bỉ, phối băng phản quang 50 mm đạt chuẩn EN ISO 20471 Class 2 / ANSI 107, túi thẻ tên PVC và in/thêu logo theo yêu cầu.",
    },
    "hand-protection": {
      eyebrow: "DANH MỤC XUẤT KHẨU B2B · GĂNG TAY BẢO HỘ LAO ĐỘNG",
      h1: "Găng Tay Bảo Hộ Công Nghiệp WORKX® — 17 Mẫu Chống Cắt, Da Hàn, Nitrile & Hóa Chất",
      overviewLead:
        "Danh mục bảo vệ tay B2B toàn diện gồm găng da bò cơ khí và găng hàn dài 35 cm chịu nhiệt, găng dệt 13G phủ Nitrile/PU phòng sạch, găng chống cắt HPPE, găng nhúng Latex xây dựng và găng PVC/cao su kháng axit-kiềm.",
    },
    "safety-footwear": {
      eyebrow: "DANH MỤC XUẤT KHẨU B2B · GIÀY BẢO HỘ LAO ĐỘNG",
      h1: "Giày Bảo Hộ Lao Động WORKX® — 36 Mẫu Công Nghiệp, Cách Điện 10kV & Giày Da Executive",
      overviewLead:
        "Phát triển theo tiêu chuẩn châu Âu, Bắc Mỹ và nhà máy FDI Nhật/Hàn: mũi chịu va đập 200 J phom rộng, lót chống đinh 1.100 N, 4 công nghệ đế (Desma, PU/PU kép, EVA/cao su, Nitrile HRO 300 °C), chống tĩnh điện ESD và cách điện 6 kV–10 kV.",
    },
    "head-protection": {
      eyebrow: "DANH MỤC XUẤT KHẨU B2B · MŨ BẢO HỘ CÔNG NGHIỆP",
      h1: "Mũ Bảo Hộ Công Nghiệp WORKX® — Nón HDPE/ABS Lồng Giảm Chấn & Mũ Bump Cap",
      overviewLead:
        "Vỏ mũ HDPE và ABS đúc phun chịu xung lực cao kết hợp lồng treo giảm chấn 4 điểm / 6 điểm, tùy chọn thoáng khí nhiệt đới hoặc mũ kín cách điện, sẵn 5 màu tiêu chuẩn và nhận in tampon logo doanh nghiệp từ MOQ: 300pcs.",
    },
  },
  ja: {
    "protective-clothing": {
      eyebrow: "B2B PPE 輸出カテゴリー · 作業服・防護ユニフォーム",
      h1: "WORKX® 産業用作業服・難燃・防寒ユニフォーム — VTGS自社工場製造 全46モデル",
      overviewLead:
        "ホーチミン市12区のVINATEX VN（VTGS）工場にてCNC V9E真空自動裁断機（誤差1 mm未満）で裁断。自動テンプレート縫製、2本針巻き縫い、ハシマ製コンベア検針機100%通過、ISO 2859-1（AQL 2.5）検査を徹底しています。",
    },
    rainwear: {
      eyebrow: "B2B PPE 輸出カテゴリー · 産業用防水レインウェア",
      h1: "WORKX® 産業用防水レインウェア — 高周波溶着PVC＆熱風シームシールPUスーツ（全7モデル）",
      overviewLead:
        "オフショア設備、港湾ターミナル、空港地上支援、電力保線作業向けに設計。針穴のない高周波（HF）ウェルダー溶着、PUホットエアシームテープ、背面ベンチレーション、50 mm反射材を標準装備。",
    },
    "safety-vests": {
      eyebrow: "B2B PPE 輸出カテゴリー · 高視認性反射安全ベスト",
      h1: "WORKX® 高視認性反射安全ベスト — 現場監督・測量・メッシュ仕様 全26モデル",
      overviewLead:
        "120 gsm経編ポリエステル、通気バードアイメッシュ、300Dオックスフォード生地を採用。EN ISO 20471 Class 2およびANSI/ISEA 107準拠の50 mm再帰反射テープ、透明IDポケット、企業ロゴ印刷に対応します。",
    },
    "hand-protection": {
      eyebrow: "B2B PPE 輸出カテゴリー · 産業用安全・作業手袋",
      h1: "WORKX® 産業用作業手袋・保護手袋 — 耐切創・溶接革・ニトリル・耐薬品 全17モデル",
      overviewLead:
        "牛床革リガー手袋や35 cm裏地付き溶接用ガントレット、13ゲージ精密組立用ニトリル/クリーンルームPU手袋、HPPE耐切創手袋、天然ゴムラテックス手袋、耐薬品PVC/ゴムガントレットまで網羅したB2Bラインアップ。",
    },
    "safety-footwear": {
      eyebrow: "B2B PPE 輸出カテゴリー · 産業用安全靴・絶縁ブーツ",
      h1: "WORKX® 産業用安全靴 — S3S/S1PS・6kV–10kV電気絶縁・ESD・エグゼクティブ革靴 全36モデル",
      overviewLead:
        "欧州・北米・日系FDI工場の調達基準に適合。200 J耐衝撃ワイド先芯、1,100 N耐踏抜き中底、4種のアウトソール（Desma、2層PU/PU、EVA/ラバー、300 °C耐熱HRO）、ESD静電気対策、6–10 kV絶縁保護を両立。",
    },
    "head-protection": {
      eyebrow: "B2B PPE 輸出カテゴリー · 産業用安全ヘルメット",
      h1: "WORKX® 産業用安全ヘルメット＆バンプキャップ — HDPE/ABS高耐衝撃モデル（全8種）",
      overviewLead:
        "高耐衝撃HDPE・ABS射出成形シェルに4点式・6点式衝撃吸収ハンモックを搭載。通気孔付きモデル、電気作業向け非通気モデル、360°フルブリム、軽作業用ABS内蔵バンプキャップを揃え、OEMロゴ印刷にも対応。",
    },
  },
  fr: {
    "protective-clothing": {
      eyebrow: "CATÉGORIE EXPORT B2B · VÊTEMENTS DE TRAVAIL & UNIFORMES",
      h1: "Vêtements de Travail & Uniformes Techniques WORKX® — 46 Modèles Fabriqués chez VTGS",
      overviewLead:
        "Coupés sur tables aspirantes automatisées CNC V9E (tolérance < 1 mm) et assemblés dans notre usine VINATEX VN (VTGS) à Hô Chi Minh-Ville avec automates à gabarit, coutures rabattues double aiguille, détection d’aiguilles Hashima à 100 % et contrôle ISO 2859-1 (AQL 2.5).",
    },
    rainwear: {
      eyebrow: "CATÉGORIE EXPORT B2B · VÊTEMENTS DE PLUIE INDUSTRIELS",
      h1: "Vêtements de Pluie Industriels WORKX® — Ensembles PVC Soudés HF & PU Étanchés (EN 343)",
      overviewLead:
        "Conçus pour les plateformes offshore, terminaux portuaires, pistes aéroportuaires et interventions sous tempête grâce aux soudures haute fréquence (HF) sans piqûre, bandes PU thermo-soudées, capes dorsales ventilées et bandes rétroréfléchissantes 50 mm.",
    },
    "safety-vests": {
      eyebrow: "CATÉGORIE EXPORT B2B · GILETS DE SÉCURITÉ HAUTE VISIBILITÉ",
      h1: "Gilets Haute Visibilité WORKX® — 26 Modèles Ingénieur, Géomètre & Maille Respirante",
      overviewLead:
        "Confectionnés par VINATEX VN (VTGS) en maille polyester 120 g/m², maille ajourée respirante et Oxford 300D avec bandes rétroréfléchissantes 50 mm EN ISO 20471 Classe 2 / ANSI 107, porte-badge PVC et personnalisation logo entreprise.",
    },
    "hand-protection": {
      eyebrow: "CATÉGORIE EXPORT B2B · GANTS DE TRAVAIL & DE SÉCURITÉ",
      h1: "Gants de Sécurité Industriels WORKX® — 17 Modèles Certifiés (Anti-coupure, Cuir, Nitrile, Chimie)",
      overviewLead:
        "Gamme complète B2B réunissant gants manutention croûte de bovin, manchettes soudage 35 cm, gants précision jauge 13 nitrile/PU salle blanche, tricots anti-coupure HPPE, latex adhérisé BTP et manchettes chimiques PVC/caoutchouc.",
    },
    "safety-footwear": {
      eyebrow: "CATÉGORIE EXPORT B2B · CHAUSSURES & BOTTES DE SÉCURITÉ",
      h1: "Chaussures de Sécurité WORKX® — 36 Modèles Industriels, Diélectriques 10 kV & Cuir Direction",
      overviewLead:
        "Développées pour les acheteurs HSE européens, nord-américains et industriels : embout large 200 J composite/acier, semelle anti-perforation 1 100 N, 4 technologies de semelles (Desma, PU/PU, EVA/caoutchouc, HRO 300 °C), dissipation ESD et isolation 6–10 kV.",
    },
    "head-protection": {
      eyebrow: "CATÉGORIE EXPORT B2B · CASQUES DE SÉCURITÉ & CASQUETTES",
      h1: "Casques de Chantier & Casquettes Anti-Heurt WORKX® — Protection Crânienne HDPE/ABS",
      overviewLead:
        "Calottes HDPE et ABS moulées par injection haute résistance équipées de coiffes amortissantes 4 ou 6 points, profils ventilés ou non ventilés électricien, visière panoramique 360°, 5 coloris en stock et marquage logo OEM.",
    },
  },
  de: {
    "protective-clothing": {
      eyebrow: "B2B-PSA-EXPORTKATEGORIE · ARBEITSKLEIDUNG & SCHUTZANZÜGE",
      h1: "WORKX® Arbeitskleidung, Flammschutz & Winterparkas — 46 Modelle aus Direktfertigung bei VTGS",
      overviewLead:
        "Zugeschnitten auf automatisierten CNC-V9E-Vakuumtischen (< 1 mm Toleranz) und gefertigt im Werk VINATEX VN (VTGS) in Ho-Chi-Minh-Stadt mit Schablonenautomaten, doppelten Kappnähten, 100 % Hashima-Nadeldetektion und ISO 2859-1 (AQL 2.5) Endkontrolle.",
    },
    rainwear: {
      eyebrow: "B2B-PSA-EXPORTKATEGORIE · INDUSTRIE-REGENSCHUTZKLEIDUNG",
      h1: "WORKX® Wasserdichte Industrie-Regenkleidung — HF-verschweißte PVC- & PU-Wetterschutzanzüge",
      overviewLead:
        "Konzipiert für Offshore-Anlagen, Containerhäfen, Flughafenvorfeld und Versorgungsbetriebe mit nadellosen Hochfrequenz-(HF)-Schweißnähten, heißluftversiegelten PU-Nähten (EN 343 Klasse 3:1), Rückenbelüftung und 50-mm-Reflexstreifen.",
    },
    "safety-vests": {
      eyebrow: "B2B-PSA-EXPORTKATEGORIE · WARNSCHUTZWESTEN (HI-VIS)",
      h1: "WORKX® Reflektierende Warnwesten — 26 Ingenieur-, Vermessungs- & Mesh-Modelle",
      overviewLead:
        "Gefertigt bei VINATEX VN (VTGS) aus 120 g/m² Kettenwirk-Polyester, atmungsaktivem Birdseye-Mesh und 300D-Oxford mit 50-mm-Reflexstreifen nach EN ISO 20471 Klasse 2 / ANSI 107, Ausweisfach und individuellem Firmenlogodruck.",
    },
    "hand-protection": {
      eyebrow: "B2B-PSA-EXPORTKATEGORIE · ARBEITS- & SICHERHEITSHANDSCHUHE",
      h1: "WORKX® Industrie-Sicherheitshandschuhe — 17 Modelle (Schnittschutz, Schweißerleder, Nitril & Chemie)",
      overviewLead:
        "Ganzheitliches B2B-Handschutzsortiment: Rindspaltleder-Montagehandschuhe, 35 cm gefütterte Schweißerhandschuhe, 13G-Nitril-/Reinraum-PU-Feinstrickhandschuhe, HPPE-Schnittschutz, Schrumpflatex-Bauhandschuhe und PVC-/Kautschuk-Chemikalienstulpen.",
    },
    "safety-footwear": {
      eyebrow: "B2B-PSA-EXPORTKATEGORIE · SICHERHEITSSCHUHE & SCHUTZSTIEFEL",
      h1: "WORKX® Sicherheitsschuhe — 36 Industrie-, 10-kV-Isolier- & Executive-Ledermodelle",
      overviewLead:
        "Entwickelt für europäische, nordamerikanische und internationale Industriekunden: weite 200-J-Zehenschutzkappe, 1.100-N-Durchtrittschutz, 4 Sohlensysteme (Desma, PU/PU, EVA/Gummi, 300 °C HRO), ESD-Ableitfähigkeit und 6–10 kV Elektroisolierung.",
    },
    "head-protection": {
      eyebrow: "B2B-PSA-EXPORTKATEGORIE · INDUSTRIE-SCHUTZHELME & ANSTOSSKAPPEN",
      h1: "WORKX® Industrie-Schutzhelme & Anstoßkappen — Schlagfester HDPE/ABS-Kopfschutz",
      overviewLead:
        "Spritzgegossene HDPE- und ABS-Schutzhelme mit stoßdämpfender 4-Punkt- und 6-Punkt-Aufhängung, belüfteten Tropen- oder unbelüfteten Elektrikerprofilen, 360°-Vollrand-Bauhelmen, 5 Lagerfarben und OEM-Tampondruck.",
    },
  },
  ko: {
    "protective-clothing": {
      eyebrow: "B2B PPE 수출 카테고리 · 산업용 작업복 및 특수 방호복",
      h1: "WORKX® 산업용 작업복·방염복·방한 파카 — VTGS 직영 공장 제조 46종",
      overviewLead:
        "호치민시 12구 VINATEX VN(VTGS) 자동화 공장에서 CNC V9E 진공 재단기(오차 1 mm 미만)로 정밀 재단하고, 자동 템플릿 봉제, 2본침 쌈솔, 하시마(Hashima) 컨베이어 검침기 100% 전수 검사 및 ISO 2859-1(AQL 2.5) 품질 기준을 적용합니다.",
    },
    rainwear: {
      eyebrow: "B2B PPE 수출 카테고리 · 산업용 방수 우의",
      h1: "WORKX® 산업용 완전 방수 우의 — 고주파(HF) 열융착 PVC 및 심실링 PU 레인수트 7종",
      overviewLead:
        "해양 플랜트, 컨테이너 항만, 공항 지상조업 및 폭우 야간 교대 근무를 위해 바늘 구멍 없는 고주파(HF) 열접착, PU 핫에어 심실링(EN 343 Class 3:1), 등판 통풍 케이프 및 50 mm 고휘도 반사 테이프를 적용했습니다.",
    },
    "safety-vests": {
      eyebrow: "B2B PPE 수출 카테고리 · 고시인성 반사 안전조끼",
      h1: "WORKX® 고시인성 반사 안전조끼 — 엔지니어·측량·통풍 메쉬 26종",
      overviewLead:
        "120 gsm 경편 폴리에스터, 통기성 버드아이 메쉬, 고강도 300D 옥스포드 원단에 EN ISO 20471 Class 2 및 ANSI/ISEA 107 규격 50 mm 반사 테이프, 투명 ID 카드 포켓 및 기업 로고 인쇄 옵션을 제공합니다.",
    },
    "hand-protection": {
      eyebrow: "B2B PPE 수출 카테고리 · 산업용 안전장갑",
      h1: "WORKX® 산업용 안전장갑 및 작업장갑 — 베임방지·용접가죽·니트릴·내화학 17종",
      overviewLead:
        "소가죽 리거 장갑 및 35 cm 방열 용접 장갑, 13게이지 정밀 정비 니트릴/클린룸 화이트 PU 장갑, HPPE 베임방지 장갑, 천연 라텍스 코팅 장갑, 이중 코팅 PVC/천연고무 내화학 장갑까지 완비한 B2B 라인업입니다.",
    },
    "safety-footwear": {
      eyebrow: "B2B PPE 수출 카테고리 · 산업용 안전화 및 절연화",
      h1: "WORKX® 산업용 안전화 — S3S/S1PS·6kV–10kV 절연·ESD·임원용 천연가죽 36종",
      overviewLead:
        "유럽·북미·글로벌 FDI 제조 현장 규격에 맞춰 200 J 와이드 컴포지트/스틸 토캡, 1,100 N 관통 방지 미드솔, 4대 아웃솔(Desma, 이중밀도 PU/PU, EVA/러버, 300 °C HRO), 반도체 ESD 방전 및 6–10 kV 절연 기능을 제공합니다.",
    },
    "head-protection": {
      eyebrow: "B2B PPE 수출 카테고리 · 산업용 안전모 및 범프캡",
      h1: "WORKX® 산업용 안전모 및 범프캡 — 고충격 HDPE/ABS 헤드 프로텍션 8종",
      overviewLead:
        "고밀도 사출 성형 HDPE·ABS 쉘에 4점식·6점식 충격 흡수 서스펜션을 결합했습니다. 통기형, 전기 작업용 비통기형, 360° 풀브림 안전모 및 경작업용 ABS 범프캡으로 구성되며 5가지 색상 및 기업 로고 인쇄를 지원합니다.",
    },
  },
};

export const STANDARD_SEO_BY_LOCALE: Record<Locale, Record<StandardSlug, LocalizedStandardSeoText>> = {
  en: Object.fromEntries(
    STANDARD_SEO_PAGES.map((s) => [
      s.slug,
      {
        eyebrow: `COMPLIANCE STANDARD · ${s.codeLabel.toUpperCase()} B2B EXPORT`,
        breadcrumbLabel: `${s.codeLabel} Certified PPE`,
        h1: s.h1,
        lead: s.metaDescription,
        technicalScope: s.technicalScope,
      },
    ]),
  ) as Record<StandardSlug, LocalizedStandardSeoText>,
  vi: {
    "en-iso-20345": {
      eyebrow: "TIÊU CHUẨN CHỨNG NHẬN · EN ISO 20345 XUẤT KHẨU B2B",
      breadcrumbLabel: "BHLĐ đạt chuẩn EN ISO 20345",
      h1: "Giày Bảo Hộ Đạt Chuẩn EN ISO 20345 — Cung Ứng Xuất Khẩu EU & Toàn Cầu",
      lead: "Cung ứng trực tiếp giày bảo hộ da bò nguyên tấm, nubuck và ESD đạt chuẩn EN ISO 20345:2022 (S3S / S1PS SR FO) từ VINATEX VN (VTGS). MOQ: 300pcs, thời gian sản xuất 40–45 ngày, giao FOB/CIF/DDP từ Cảng Cát Lái (VNCLI).",
      technicalScope: "Quy định giày bảo hộ châu Âu trang bị mũi chịu lực va đập 200 J / nén tĩnh 15 kN, đế giữa chống đâm xuyên (S3S / S1PS), chống trượt gạch men/glycerine (SR) và đế kháng dầu nhiên liệu hydrocarbon (FO).",
    },
    "en-388": {
      eyebrow: "TIÊU CHUẨN CHỨNG NHẬN · EN 388 XUẤT KHẨU B2B",
      breadcrumbLabel: "Găng tay đạt chuẩn EN 388",
      h1: "Găng Tay Bảo Hộ Công Nghiệp EN 388 — Chống Cắt HPPE, Da Hàn, Nitrile & Hóa Chất",
      lead: "Đặt hàng găng tay bảo hộ cơ khí EN 388:2016+A1:2018, chống cắt HPPE, phủ Nitrile/PU lắp ráp, Latex nhăn, găng da bò hàn điện EN 407 và găng kháng hóa chất EN ISO 374 từ VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Quy định chỉ số chống rủi ro cơ học châu Âu gồm mài mòn, cắt lưỡi tròn/TDM, xé rách và đâm xuyên (EN 388), kết hợp chống nhiệt/tia lửa hàn (EN 407 / EN 12477) và chống thẩm thấu hóa chất (EN ISO 374-1).",
    },
    "en-iso-11612": {
      eyebrow: "TIÊU CHUẨN CHỨNG NHẬN · EN ISO 11612 XUẤT KHẨU B2B",
      breadcrumbLabel: "Quần áo chống cháy EN ISO 11612",
      h1: "Trang Phục Chống Cháy & Nhiệt EN ISO 11612 — Sản Xuất Trực Tiếp Tại Nhà Máy VTGS",
      lead: "Quần áo bảo hộ chống cháy Meta-Aramid nguyên bản và 88/12 đạt chuẩn EN ISO 11612:2015, EN ISO 11611:2015 và EN 1149-5:2018 may chỉ Aramid trực tiếp tại nhà máy VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Quy định trang phục bảo vệ chống cháy lan hạn chế (A1), nhiệt đối lưu (B1), nhiệt bức xạ (C1), văng bắn kim loại nóng chảy (E1), nhiệt tiếp xúc (F1), hàn cắt (EN ISO 11611) và chống tĩnh điện (EN 1149-5).",
    },
    "en-iso-20471": {
      eyebrow: "TIÊU CHUẨN CHỨNG NHẬN · EN ISO 20471 XUẤT KHẨU B2B",
      breadcrumbLabel: "Đồ phản quang EN ISO 20471",
      h1: "Trang Phục Phản Quang Độ Hiển Thị Cao EN ISO 20471 — Áo Gile, Parka, Áo Mưa & Coverall",
      lead: "Xuất khẩu trực tiếp áo phản quang kỹ sư, áo khoác mùa đông 300D, bộ mưa phản quang và coverall khai khoáng đạt chuẩn EN ISO 20471:2013+A1:2016 Class 2 & Class 3 từ VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Xác định tọa độ màu huỳnh quang ban ngày và diện tích dải phản quang 50 mm ban đêm cho áo gile thân trên (Class 2) và trang phục phủ kín tay chân (Class 3).",
    },
    "en-343-weather": {
      eyebrow: "TIÊU CHUẨN CHỨNG NHẬN · EN 343 / EN 342 XUẤT KHẨU B2B",
      breadcrumbLabel: "Đồ chống mưa bão & kho lạnh EN 343/342",
      h1: "Áo Mưa Chống Thấm EN 343 & Áo Khoác Kho Lạnh EN 342 — Hàn Cao Tần & Ép Seam Tại VTGS",
      lead: "Cung ứng bộ quần áo mưa công nghiệp hàn cao tần HF / dán seam PU đạt EN 343:2019 Class 3:1 và trang phục giữ nhiệt kho lạnh âm độ EN 342:2017 từ VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Kiểm soát khả năng chịu áp lực cột nước chống thấm (EN 343 Class 3 trên cả mặt vải và đường hàn/ép seam) và khả năng cách nhiệt môi trường âm độ (EN 342) cho cảng biển, hàng không và chuỗi lạnh.",
    },
    "en-397": {
      eyebrow: "TIÊU CHUẨN CHỨNG NHẬN · EN 397 XUẤT KHẨU B2B",
      breadcrumbLabel: "Mũ bảo hộ đạt chuẩn EN 397",
      h1: "Mũ Bảo Hộ Công Nghiệp EN 397 & Mũ Bump Cap EN 812 — Bảo Vệ Đầu HDPE/ABS",
      lead: "Xuất khẩu mũ bảo hộ công nghiệp HDPE/ABS đạt EN 397:2012+A1:2012 và mũ lưỡi trai lót vỏ cứng EN 812 với lồng giảm chấn 4 điểm / 6 điểm từ VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Quy định khả năng hấp thụ xung lực va đập thẳng đứng, chống vật sắc nhọn đâm xuyên, độ bền quai cằm và cách điện cho mũ công trường (EN 397) cũng như mũ chống va quệt dây chuyền lắp ráp (EN 812).",
    },
    "ansi-isea": {
      eyebrow: "TIÊU CHUẨN CHỨNG NHẬN · ANSI/ISEA XUẤT KHẨU B2B",
      breadcrumbLabel: "BHLĐ đạt chuẩn ANSI/ISEA",
      h1: "Thiết Bị BHLĐ Đạt Chuẩn Bắc Mỹ ANSI/ISEA — Áo Phản Quang, Găng Tay, Mũ & Quần Áo",
      lead: "Xuất khẩu trực tiếp áo phản quang & parka ANSI/ISEA 107-2020, găng tay bảo hộ ANSI/ISEA 105, mũ cứng ANSI/ISEA Z89.1 và quần áo bảo hộ ANSI/ISEA 101 (MOQ: 300pcs) từ Cảng Cát Lái (VNCLI).",
      technicalScope: "Bao gồm tiêu chuẩn hình học phản quang Bắc Mỹ (ANSI/ISEA 107), phân cấp cơ học/chống cắt cho găng tay (ANSI/ISEA 105), bảo vệ đầu công nghiệp (ANSI/ISEA Z89.1) và thông số cỡ trang phục (ANSI/ISEA 101).",
    },
    "nfpa-astm": {
      eyebrow: "TIÊU CHUẨN CHỨNG NHẬN · NFPA / ASTM XUẤT KHẨU B2B",
      breadcrumbLabel: "BHLĐ đạt chuẩn NFPA / ASTM",
      h1: "BHLĐ Chống Cháy Nổ NFPA 2112, Hồ Quang ASTM F1506 & Giày Cách Điện ASTM F2413",
      lead: "Cung ứng coverall chống cháy tia lửa NFPA 2112, đồng phục chống hồ quang điện ASTM F1506 CAT-2 (12 cal/cm²) và giày bảo hộ cách điện ASTM F2413-18 EH từ VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Đáp ứng tiêu chuẩn chống cháy bùng hóa dầu Bắc Mỹ (NFPA 2112:2018), hiệu suất nhiệt chống hồ quang điện (ASTM F1506-20a CAT 2 · ATPV 12 cal/cm²) và bảo vệ mũi/cách điện EH cho giày (ASTM F2413-18).",
    },
  },
  ja: {
    "en-iso-20345": {
      eyebrow: "国際安全規格 · EN ISO 20345 B2B輸出",
      breadcrumbLabel: "EN ISO 20345 適合安全靴",
      h1: "EN ISO 20345:2022 適合安全靴（S3S / S1PS SR FO）— 欧州・グローバルB2B供給",
      lead: "フルグレイン牛革・ヌバック・ESD対応のEN ISO 20345:2022安全靴をVINATEX VN（VTGS）より直接調達。MOQ: 300pcs、納期40–45日、カトライ港（VNCLI）よりFOB/CIF/DDP出荷。",
      technicalScope: "200 J耐衝撃・15 kN耐圧迫先芯、耐踏抜きミッドソール（S3S/S1PS）、SR防滑試験、耐燃料油アウトソール（FO）を規定する欧州安全靴規格です。",
    },
    "en-388": {
      eyebrow: "国際安全規格 · EN 388 B2B輸出",
      breadcrumbLabel: "EN 388 適合安全手袋",
      h1: "EN 388 産業用作業・安全手袋 — 耐切創HPPE・溶接牛革・ニトリル・耐薬品",
      lead: "EN 388機械的保護・HPPE耐切創手袋、精密ニトリル/PU手袋、EN 407溶接革手袋、EN ISO 374耐薬品手袋をMOQ: 300pcsで一括供給。",
      technicalScope: "耐摩耗・耐切創・引裂き・突刺し（EN 388）に加え、耐熱・溶接スパッタ保護（EN 407 / EN 12477）および化学物質透過防止（EN ISO 374-1）を規定します。",
    },
    "en-iso-11612": {
      eyebrow: "国際安全規格 · EN ISO 11612 B2B輸出",
      breadcrumbLabel: "EN ISO 11612 難燃作業服",
      h1: "EN ISO 11612 難燃・耐熱防護服 — VTGS自社縫製工場からのダイレクト輸出",
      lead: "メタアラミドおよび88/12難燃ツイルを使用し、アラミド縫製糸で仕立てたEN ISO 11612 / EN ISO 11611 / EN 1149-5対応カバーオール（MOQ: 300pcs）。",
      technicalScope: "火炎伝播制限（A1）、対流熱（B1）、輻射熱（C1）、溶融鉄飛散（E1）、接触熱（F1）、溶接保護（EN ISO 11611）および静電気帯電防止（EN 1149-5）をカバーします。",
    },
    "en-iso-20471": {
      eyebrow: "国際安全規格 · EN ISO 20471 B2B輸出",
      breadcrumbLabel: "EN ISO 20471 高視認性PPE",
      h1: "EN ISO 20471 高視認性防護服 — 安全ベスト・300D防寒パーカー・レインスーツ",
      lead: "EN ISO 20471 Class 2 / Class 3準拠の蛍光安全ベスト、300D防水防寒ジャケット、反射レインウェア、鉱山用ツナギをVTGS工場から直接輸出（MOQ: 300pcs）。",
      technicalScope: "昼間の蛍光色度・輝度および夜間の50 mm再帰反射材面積を規定する欧州高視認性安全服規格（Class 2ベストおよびClass 3全身防護服）です。",
    },
    "en-343-weather": {
      eyebrow: "国際安全規格 · EN 343 / EN 342 B2B輸出",
      breadcrumbLabel: "EN 343 防水・防寒ウェア",
      h1: "EN 343 防水レインウェア＆EN 342 冷凍庫用防寒着 — 高周波溶着・シームシール加工",
      lead: "EN 343:2019 Class 3:1高周波溶着・熱風シームシール防水スーツおよびEN 342氷点下防寒スーツをMOQ: 300pcsで提供。",
      technicalScope: "生地およびシーム部の耐水圧性能（EN 343 Class 3）と氷点下環境での断熱保温性能（EN 342）を規定し、港湾・航空・コールドチェーン物流に最適です。",
    },
    "en-397": {
      eyebrow: "国際安全規格 · EN 397 B2B輸出",
      breadcrumbLabel: "EN 397 安全ヘルメット",
      h1: "EN 397 産業用安全ヘルメット＆EN 812 バンプキャップ — HDPE/ABS頭部保護具",
      lead: "4点式・6点式衝撃吸収ハンモックを備えたEN 397産業用ヘルメットおよびEN 812通気バンプキャップをMOQ: 300pcsで輸出。",
      technicalScope: "落下物に対する衝撃吸収性、耐貫通性、あご紐強度、電気絶縁性（EN 397）および組立ラインでの頭部接触保護（EN 812）を定めています。",
    },
    "ansi-isea": {
      eyebrow: "国際安全規格 · ANSI/ISEA B2B輸出",
      breadcrumbLabel: "ANSI/ISEA 準拠PPE",
      h1: "ANSI/ISEA 準拠北米仕様PPE — 高視認性ベスト・作業手袋・ヘルメット・作業服",
      lead: "ANSI/ISEA 107高視認性ウェア、ANSI/ISEA 105保護手袋、ANSI/ISEA Z89.1ヘルメット、ANSI/ISEA 101作業服をカトライ港（VNCLI）より輸出（MOQ: 300pcs）。",
      technicalScope: "北米労働安全基準における高視認性配置（107）、手部耐切創・耐摩耗分類（105）、産業用頭部保護（Z89.1）、作業服サイズ規格（101）を網羅します。",
    },
    "nfpa-astm": {
      eyebrow: "国際安全規格 · NFPA / ASTM B2B輸出",
      breadcrumbLabel: "NFPA / ASTM 準拠PPE",
      h1: "NFPA 2112 フラッシュファイア・ASTM F1506 耐アーク・ASTM F2413 絶縁安全靴",
      lead: "NFPA 2112難燃カバーオール、ASTM F1506 CAT-2（12 cal/cm²）耐アーク服、ASTM F2413-18 EH絶縁安全靴をMOQ: 300pcsで供給。",
      technicalScope: "石油化学フラッシュファイア防護（NFPA 2112）、電気アーク熱防護（ASTM F1506 CAT 2）、耐衝撃・電気絶縁安全靴（ASTM F2413-18）に対応します。",
    },
  },
  fr: {
    "en-iso-20345": {
      eyebrow: "NORME DE CONFORMITÉ · EXPORT B2B EN ISO 20345",
      breadcrumbLabel: "EPI certifiés EN ISO 20345",
      h1: "Chaussures de Sécurité EN ISO 20345:2022 — Approvisionnement B2B Europe & International",
      lead: "Approvisionnez vos chaussures de sécurité cuir pleine fleur, nubuck et ESD conformes EN ISO 20345:2022 (S3S / S1PS SR FO) directement auprès de VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Régit les chaussures de sécurité européennes dotées d’un embout 200 J / 15 kN, d’une semelle anti-perforation (S3S/S1PS), d’une adhérence SR et d’une résistance aux hydrocarbures (FO).",
    },
    "en-388": {
      eyebrow: "NORME DE CONFORMITÉ · EXPORT B2B EN 388",
      breadcrumbLabel: "Gants certifiés EN 388",
      h1: "Gants de Sécurité Industriels EN 388 — Anti-Coupure HPPE, Cuir, Nitrile & Soudage",
      lead: "Gants mécaniques EN 388:2016+A1:2018, anti-coupure HPPE, assemblage nitrile/PU, soudage EN 407 et protection chimique EN ISO 374 fournis par VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Définit les niveaux européens de résistance à l’abrasion, à la coupure, à la déchirure et à la perforation (EN 388), complétés par la résistance thermique (EN 407) et chimique (EN ISO 374-1).",
    },
    "en-iso-11612": {
      eyebrow: "NORME DE CONFORMITÉ · EXPORT B2B EN ISO 11612",
      breadcrumbLabel: "Vêtements ignifuges EN ISO 11612",
      h1: "Vêtements Ignifuges & Retardateurs de Flamme EN ISO 11612 — Direct Usine VTGS",
      lead: "Combinaisons ignifuges méta-aramide inhérent et 88/12 conformes EN ISO 11612, EN ISO 11611 et EN 1149-5 cousues fil aramide chez VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Spécifie la protection contre la propagation limitée de flamme (A1), chaleur convective (B1), radiante (C1), projections de fonte (E1), chaleur de contact (F1), soudage (EN ISO 11611) et risques électrostatiques (EN 1149-5).",
    },
    "en-iso-20471": {
      eyebrow: "NORME DE CONFORMITÉ · EXPORT B2B EN ISO 20471",
      breadcrumbLabel: "EPI haute visibilité EN ISO 20471",
      h1: "EPI Haute Visibilité EN ISO 20471 — Gilets, Parkas 300D, Pluie & Combinaisons",
      lead: "Export direct usine de gilets haute visibilité, parkas 300D, ensembles de pluie et combinaisons minières conformes EN ISO 20471 Classe 2 & Classe 3 (MOQ: 300pcs).",
      technicalScope: "Fixe la luminance fluorescente diurne et la surface rétroréfléchissante nocturne (bandes 50 mm) pour les gilets Classe 2 et ensembles intégraux Classe 3.",
    },
    "en-343-weather": {
      eyebrow: "NORME DE CONFORMITÉ · EXPORT B2B EN 343 / EN 342",
      breadcrumbLabel: "Tenues intempéries EN 343 / EN 342",
      h1: "Vêtements de Pluie EN 343 & Parkas Grand Froid EN 342 — Soudés & Étanchés chez VTGS",
      lead: "Ensembles de pluie industriels EN 343:2019 Classe 3:1 soudés HF / étanchés air chaud et tenues chambres froides EN 342:2017 fabriqués par VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Couvre l’étanchéité hydrostatique (EN 343 Classe 3 tissu + coutures étanchées) et l’isolation thermique négative (EN 342) pour ports, aviation, logistique frigorifique et offshore.",
    },
    "en-397": {
      eyebrow: "NORME DE CONFORMITÉ · EXPORT B2B EN 397",
      breadcrumbLabel: "Casques certifiés EN 397",
      h1: "Casques de Chantier EN 397 & Casquettes Anti-Heurt EN 812 — Protection HDPE/ABS",
      lead: "Casques industriels HDPE/ABS EN 397:2012+A1:2012 et casquettes ventilées EN 812 à coiffe 4 ou 6 points exportés par VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Définit l’absorption des chocs verticaux, la résistance à la pénétration, l’ancrage jugulaire et l’isolation électrique des casques de chantier (EN 397) et casquettes d’assemblage (EN 812).",
    },
    "ansi-isea": {
      eyebrow: "NORME DE CONFORMITÉ · EXPORT B2B ANSI/ISEA",
      breadcrumbLabel: "EPI conformes ANSI/ISEA",
      h1: "EPI Industriels Conformes ANSI/ISEA — Gilets, Gants, Casques & Vêtements",
      lead: "Export direct de gilets ANSI/ISEA 107-2020, gants ANSI/ISEA 105, casques ANSI/ISEA Z89.1 et combinaisons ANSI/ISEA 101 (MOQ: 300pcs) depuis Cat Lai (VNCLI).",
      technicalScope: "Couvre les référentiels nord-américains de haute visibilité (107), protection mécanique des mains (105), protection crânienne industrielle (Z89.1) et gradation travail (101).",
    },
    "nfpa-astm": {
      eyebrow: "NORME DE CONFORMITÉ · EXPORT B2B NFPA / ASTM",
      breadcrumbLabel: "EPI conformes NFPA / ASTM",
      h1: "Protection Feu Instantané NFPA 2112, Arc Électrique ASTM F1506 & Bottes EH ASTM F2413",
      lead: "Combinaisons NFPA 2112, tenues arc-flash ASTM F1506 CAT-2 (12 cal/cm²) et bottes diélectriques ASTM F2413-18 EH directement auprès de VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Répond aux exigences nord-américaines contre le feu instantané pétrochimique (NFPA 2112), l’arc électrique (ASTM F1506 CAT 2) et les chaussures isolantes EH (ASTM F2413-18).",
    },
  },
  de: {
    "en-iso-20345": {
      eyebrow: "KONFORMITÄTSNORM · EN ISO 20345 B2B-EXPORT",
      breadcrumbLabel: "EN ISO 20345 PSA",
      h1: "EN ISO 20345:2022 Zertifizierte Sicherheitsschuhe — EU- & Globaler B2B-Export",
      lead: "Beziehen Sie Vollrindleder-, Nubuk- und ESD-Sicherheitsschuhe nach EN ISO 20345:2022 (S3S / S1PS SR FO) direkt von VINATEX VN (VTGS). MOQ: 300pcs, FOB/CIF/DDP ab Cat Lai (VNCLI).",
      technicalScope: "Regelt europäische Sicherheitsschuhe mit 200-J-Zehenschutzkappe (15 kN Druck), Durchtrittschutz (S3S/S1PS), SR-Rutschhemmung und kraftstoffbeständiger Laufsohle (FO).",
    },
    "en-388": {
      eyebrow: "KONFORMITÄTSNORM · EN 388 B2B-EXPORT",
      breadcrumbLabel: "EN 388 Handschutz",
      h1: "EN 388 Industrie-Sicherheitshandschuhe — Schnittschutz, Leder, Nitril & Schweißen",
      lead: "Beschaffen Sie EN 388 Montage- und HPPE-Schnittschutzhandschuhe, Nitril-/PU-Feinstrick, EN 407 Schweißerhandschuhe und EN ISO 374 Chemikalienhandschuhe ab MOQ: 300pcs.",
      technicalScope: "Definiert europäische Leistungsstufen für Abrieb-, Schnitt-, Weiterreiß- und Durchstichfestigkeit (EN 388) ergänzt um Hitzeschutz (EN 407) und Chemikalienschutz (EN ISO 374-1).",
    },
    "en-iso-11612": {
      eyebrow: "KONFORMITÄTSNORM · EN ISO 11612 B2B-EXPORT",
      breadcrumbLabel: "EN ISO 11612 Flammschutzkleidung",
      h1: "EN ISO 11612 Flammhemmende Schutzkleidung — Direkt ab Bekleidungswerk VTGS",
      lead: "Werkseitig mit Aramidgarn gefertigte Meta-Aramid- und 88/12-Flammschutzoveralls nach EN ISO 11612, EN ISO 11611 und EN 1149-5 von VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Spezifiziert Schutz gegen begrenzte Flammenausbreitung (A1), Konvektionshitze (B1), Strahlungshitze (C1), flüssige Eisenspritzer (E1), Kontakthitze (F1), Schweißfunken (EN ISO 11611) und Elektrostatik (EN 1149-5).",
    },
    "en-iso-20471": {
      eyebrow: "KONFORMITÄTSNORM · EN ISO 20471 B2B-EXPORT",
      breadcrumbLabel: "EN ISO 20471 Warnschutz",
      h1: "EN ISO 20471 Warnschutz-PSA — Warnwesten, 300D-Parkas, Regenanzüge & Overalls",
      lead: "Direktexport fluoreszierender Warnschutzwesten, 300D-Winterparkas, Reflex-Regenanzüge und Bergbauoveralls nach EN ISO 20471 Klasse 2 & Klasse 3 (MOQ: 300pcs).",
      technicalScope: "Legt Tagesleuchtfarben-Leuchtdichte und nächtliche 50-mm-Retroreflexflächen für Klasse-2-Westen und vollflächige Klasse-3-Schutzkleidung fest.",
    },
    "en-343-weather": {
      eyebrow: "KONFORMITÄTSNORM · EN 343 / EN 342 B2B-EXPORT",
      breadcrumbLabel: "EN 343 / EN 342 Wetterschutz",
      h1: "EN 343 Wasserdichte Regenkleidung & EN 342 Kühlhausparkas — Nahtversiegelt bei VTGS",
      lead: "HF-verschweißte und heißluftversiegelte Regenanzüge nach EN 343:2019 Klasse 3:1 sowie EN 342:2017 Kälteschutzanzüge direkt von VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Umfasst Wasserdurchgangswiderstand (EN 343 Klasse 3 Außenmaterial + versiegelte Nähte) sowie Tiefkühl-Wärmeisolierung (EN 342) für Hafen, Luftfahrt, Kühlkette und Offshore.",
    },
    "en-397": {
      eyebrow: "KONFORMITÄTSNORM · EN 397 B2B-EXPORT",
      breadcrumbLabel: "EN 397 Kopfschutz",
      h1: "EN 397 Industrie-Schutzhelme & EN 812 Anstoßkappen — HDPE/ABS-Kopfschutz",
      lead: "HDPE/ABS-Schutzhelme nach EN 397:2012+A1:2012 und belüftete EN 812 Anstoßkappen mit 4-/6-Punkt-Innenausstattung direkt von VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Definiert Stoßdämpfung, Durchdringungsfestigkeit, Kinnriemenverankerung und elektrische Isolierung für Bau- und Industriehelme (EN 397) sowie Montage-Anstoßkappen (EN 812).",
    },
    "ansi-isea": {
      eyebrow: "KONFORMITÄTSNORM · ANSI/ISEA B2B-EXPORT",
      breadcrumbLabel: "ANSI/ISEA PSA",
      h1: "ANSI/ISEA-Konforme Industrie-PSA — Warnwesten, Handschuhe, Helme & Workwear",
      lead: "Direktexport von ANSI/ISEA 107 Warnwesten, ANSI/ISEA 105 Arbeitshandschuhen, ANSI/ISEA Z89.1 Schutzhelmen und ANSI/ISEA 101 Overalls (MOQ: 300pcs) ab Cat Lai (VNCLI).",
      technicalScope: "Deckt nordamerikanische Vorgaben für Warnschutzgeometrie (107), mechanischen Handschutz (105), Industrieschutzhelme (Z89.1) und Arbeitskleidungsgrößen (101) ab.",
    },
    "nfpa-astm": {
      eyebrow: "KONFORMITÄTSNORM · NFPA / ASTM B2B-EXPORT",
      breadcrumbLabel: "NFPA / ASTM PSA",
      h1: "NFPA 2112 Stichflammen-, ASTM F1506 Störlichtbogen- & ASTM F2413 EH-Schutz",
      lead: "NFPA 2112 Flammschutzoveralls, ASTM F1506 CAT-2 (12 cal/cm²) Störlichtbogenkleidung und ASTM F2413-18 EH-Isolierstiefel direkt von VINATEX VN (VTGS). MOQ: 300pcs.",
      technicalScope: "Erfüllt nordamerikanische Anforderungen für petrochemischen Stichflammenschutz (NFPA 2112), Störlichtbogenschutz (ASTM F1506 CAT 2) und elektrisch isolierende Sicherheitsschuhe (ASTM F2413-18).",
    },
  },
  ko: {
    "en-iso-20345": {
      eyebrow: "국제 안전 인증 규격 · EN ISO 20345 B2B 수출",
      breadcrumbLabel: "EN ISO 20345 인증 안전화",
      h1: "EN ISO 20345:2022 인증 산업용 안전화 — 유럽 및 글로벌 B2B 직수출 공급",
      lead: "천연 소가죽·누벅·ESD 사양의 EN ISO 20345:2022(S3S / S1PS SR FO) 안전화를 VINATEX VN(VTGS)에서 직접 조달하십시오. MOQ: 300pcs, 깟라이항(VNCLI) FOB/CIF/DDP 출하.",
      technicalScope: "200 J 충격 및 15 kN 압박 보호 토캡, 관통 방지 중창(S3S/S1PS), SR 미끄럼 저항 및 연료유 내유성 아웃솔(FO)을 규정하는 유럽 안전화 핵심 표준입니다.",
    },
    "en-388": {
      eyebrow: "국제 안전 인증 규격 · EN 388 B2B 수출",
      breadcrumbLabel: "EN 388 인증 안전장갑",
      h1: "EN 388 산업용 작업장갑 및 안전장갑 — HPPE 베임방지·용접가죽·니트릴·내화학",
      lead: "EN 388 기계적 보호·HPPE 베임방지 장갑, 정밀 니트릴/PU 장갑, EN 407 용접 가죽장갑, EN ISO 374 내화학 장갑을 MOQ: 300pcs 기준으로 일괄 공급합니다.",
      technicalScope: "마모·베임·찢김·관통 저항(EN 388)과 내열·용접 불꽃 보호(EN 407 / EN 12477), 화학물질 투과 저항(EN ISO 374-1) 등급을 규정합니다.",
    },
    "en-iso-11612": {
      eyebrow: "국제 안전 인증 규격 · EN ISO 11612 B2B 수출",
      breadcrumbLabel: "EN ISO 11612 방염 작업복",
      h1: "EN ISO 11612 방염·내열 특수 작업복 — VTGS 직영 봉제 공장 직접 수출",
      lead: "메타아라미드 및 88/12 방염 원단에 아라미드 재봉사를 적용한 EN ISO 11612 / EN ISO 11611 / EN 1149-5 방염 커버올(MOQ: 300pcs).",
      technicalScope: "제한적 화염 전파(A1), 대류열(B1), 복사열(C1), 용융 철 비산(E1), 접촉열(F1), 용접 스패터(EN ISO 11611) 및 정전기 방전(EN 1149-5) 보호 성능을 정의합니다.",
    },
    "en-iso-20471": {
      eyebrow: "국제 안전 인증 규격 · EN ISO 20471 B2B 수출",
      breadcrumbLabel: "EN ISO 20471 고시인성 PPE",
      h1: "EN ISO 20471 고시인성 안전복 — 반사 안전조끼·300D 파카·우의·커버올",
      lead: "EN ISO 20471 Class 2 및 Class 3 규격 형광 안전조끼, 300D 방한 파카, 반사 레인수트 및 광산용 커버올을 VTGS 공장에서 직접 수출합니다(MOQ: 300pcs).",
      technicalScope: "주간 형광 색도·휘도와 야간 50 mm 재귀반사 면적을 규정하는 유럽 고시인성 보호복 표준(Class 2 조끼 및 Class 3 전신 방호복)입니다.",
    },
    "en-343-weather": {
      eyebrow: "국제 안전 인증 규격 · EN 343 / EN 342 B2B 수출",
      breadcrumbLabel: "EN 343 방수·방한 방호복",
      h1: "EN 343 완전 방수 우의 및 EN 342 냉동창고 방한복 — VTGS 고주파·심실링 제작",
      lead: "EN 343:2019 Class 3:1 고주파 열융착·핫에어 심실링 방수 레인수트 및 EN 342 영하권 방한복을 MOQ: 300pcs로 공급합니다.",
      technicalScope: "원단과 봉제선의 내수압 방수 성능(EN 343 Class 3) 및 영하 냉동 환경 단열 보온 성능(EN 342)을 규정하며 항만·항공·콜드체인 물류에 최적화되어 있습니다.",
    },
    "en-397": {
      eyebrow: "국제 안전 인증 규격 · EN 397 B2B 수출",
      breadcrumbLabel: "EN 397 인증 안전모",
      h1: "EN 397 산업용 안전모 및 EN 812 범프캡 — HDPE/ABS 머리 보호구",
      lead: "4점식·6점식 충격 흡수 서스펜션을 장착한 EN 397 산업용 안전모 및 EN 812 통풍 범프캡을 MOQ: 300pcs로 수출합니다.",
      technicalScope: "수직 충격 흡수, 관통 저항, 턱끈 고정력 및 전기 절연성(EN 397)과 경량 조립 라인용 두부 충돌 보호(EN 812) 요건을 규정합니다.",
    },
    "ansi-isea": {
      eyebrow: "국제 안전 인증 규격 · ANSI/ISEA B2B 수출",
      breadcrumbLabel: "ANSI/ISEA 규격 PPE",
      h1: "ANSI/ISEA 북미 규격 산업용 PPE — 안전조끼·안전장갑·안전모·작업복",
      lead: "ANSI/ISEA 107 고시인성 조끼·파카, ANSI/ISEA 105 작업장갑, ANSI/ISEA Z89.1 안전모, ANSI/ISEA 101 커버올을 깟라이항(VNCLI)에서 직수출합니다(MOQ: 300pcs).",
      technicalScope: "북미 산업안전 기준인 고시인성 배치(107), 손 보호 기계적/베임 등급(105), 산업용 안전모(Z89.1), 작업복 치수 규격(101)을 포괄합니다.",
    },
    "nfpa-astm": {
      eyebrow: "국제 안전 인증 규격 · NFPA / ASTM B2B 수출",
      breadcrumbLabel: "NFPA / ASTM 규격 PPE",
      h1: "NFPA 2112 플래시파이어·ASTM F1506 아크플래시·ASTM F2413 절연 안전화",
      lead: "NFPA 2112 방염 커버올, ASTM F1506 CAT-2(12 cal/cm²) 방전 방호복, ASTM F2413-18 EH 절연 안전화를 MOQ: 300pcs로 공급합니다.",
      technicalScope: "북미 석유화학 순간 화염 방호(NFPA 2112), 전기 아크 열방호(ASTM F1506 CAT 2) 및 충격·절연 안전화(ASTM F2413-18) 기준을 충족합니다.",
    },
  },
};

const TECH_BADGE_MAP: Record<Exclude<Locale, "en">, Record<string, string>> = {
  vi: {
    "6kV DIELECTRIC · FLYKNIT": "CÁCH ĐIỆN 6kV · FLYKNIT",
    "10kV DIELECTRIC · EH": "CÁCH ĐIỆN 10kV · EH",
    "S3S · HRO 300°C · EH": "S3S · CHỊU NHIỆT 300°C",
    "EXECUTIVE COWHIDE · S1P": "DA BÒ EXECUTIVE · S1P",
    "HIGH-ANKLE RIGGING · S3": "CỔ CAO CÔNG TRƯỜNG · S3",
    "S1PS · ESD ULTRALIGHT": "S1PS · ESD SIÊU NHẸ",
    "S1PS · SR FO · ESD": "S1PS · CHỐNG TRƯỢT · ESD",
    "EN 388 · HPPE CUT LEVEL C": "EN 388 · CHỐNG CẮT HPPE C",
    "EN 407 · WELDING GAUNTLET": "EN 407 · GĂNG DA HÀN 35CM",
    "EN ISO 374 · CHEMICAL": "EN ISO 374 · KHÁNG HÓA CHẤT",
    "13G PRECISION · EN 388": "DỆT 13G CHÍNH XÁC · EN 388",
    "EN 388 · HEAVY WORKING": "EN 388 · GĂNG CƠ KHÍ BỀN",
    "EN 343 · FR RAIN OVERALL": "EN 343 · MƯA CHỐNG CHÁY",
    "STRETCH-PU · SEAM-TAPED": "STRETCH-PU · ÉP SEAM KÍN",
    "EN 343 · 100% WATERPROOF": "EN 343 · CHỐNG THẤM 100%",
    "EN ISO 20471 · HI-VIS VEST": "EN ISO 20471 · ÁO PHẢN QUANG",
    "EN 812 · ABS BUMP CAP": "EN 812 · MŨ BUMP CAP ABS",
    "EN 397 · ANSI Z89.1 HELMET": "EN 397 · MŨ BẢO HỘ CÔNG TRƯỜNG",
    "INHERENT META-ARAMID FR": "META-ARAMID · CHỐNG CHÁY",
    "CAT-2 · 12 CAL/CM² ARC": "CAT-2 · CHỐNG HỒ QUANG",
    "EN ISO 11612 · NFPA 2112": "EN ISO 11612 · CHỐNG CHÁY",
    "300D SEAM-SEALED · EN 342": "300D ÉP SEAM · KHO LẠNH",
    "600D OXFORD · BIB OVERALL": "QUẦN YẾM · ĐỆM GỐI 600D",
    "HI-VIS REFLECTIVE COVERALL": "COVERALL PHẢN QUANG 50MM",
    "VTGS 2-PIECE · FDI SUIT": "BỘ BHLĐ 2 MẢNH FDI VTGS",
    "VTGS CNC V9E · AQL 2.5": "VTGS CẮT CNC V9E · AQL 2.5",
  },
  ja: {
    "6kV DIELECTRIC · FLYKNIT": "6kV電気絶縁 · フライニット",
    "10kV DIELECTRIC · EH": "10kV電気絶縁 · EH規格",
    "S3S · HRO 300°C · EH": "S3S · 300°C耐熱HRO",
    "EXECUTIVE COWHIDE · S1P": "役員用本革 · S1P",
    "HIGH-ANKLE RIGGING · S3": "高所・重作業長編上 · S3",
    "S1PS · ESD ULTRALIGHT": "S1PS · ESD超軽量",
    "S1PS · SR FO · ESD": "S1PS · 防滑耐油 · ESD",
    "EN 388 · HPPE CUT LEVEL C": "EN 388 · HPPE耐切創C",
    "EN 407 · WELDING GAUNTLET": "EN 407 · 溶接用革手袋",
    "EN ISO 374 · CHEMICAL": "EN ISO 374 · 耐薬品手袋",
    "13G PRECISION · EN 388": "13G精密組立 · EN 388",
    "EN 388 · HEAVY WORKING": "EN 388 · 重作業用手袋",
    "EN 343 · FR RAIN OVERALL": "EN 343 · 難燃防水ツナギ",
    "STRETCH-PU · SEAM-TAPED": "伸縮PU · シームテープ防水",
    "EN 343 · 100% WATERPROOF": "EN 343 · 100%完全防水",
    "EN ISO 20471 · HI-VIS VEST": "EN ISO 20471 · 反射ベスト",
    "EN 812 · ABS BUMP CAP": "EN 812 · ABSバンプキャップ",
    "EN 397 · ANSI Z89.1 HELMET": "EN 397 · 産業用ヘルメット",
    "INHERENT META-ARAMID FR": "メタアラミド · 難燃FR",
    "CAT-2 · 12 CAL/CM² ARC": "CAT-2 · 耐アーク防護",
    "EN ISO 11612 · NFPA 2112": "EN ISO 11612 · 難燃防護服",
    "300D SEAM-SEALED · EN 342": "300Dシーム防水 · EN 342",
    "600D OXFORD · BIB OVERALL": "600D膝補強 · サロペット",
    "HI-VIS REFLECTIVE COVERALL": "高視認性反射ツナギ服",
    "VTGS 2-PIECE · FDI SUIT": "VTGS FDI上下作業スーツ",
    "VTGS CNC V9E · AQL 2.5": "VTGS CNC裁断 · AQL 2.5",
  },
  fr: {
    "6kV DIELECTRIC · FLYKNIT": "DIÉLECTRIQUE 6kV · FLYKNIT",
    "10kV DIELECTRIC · EH": "DIÉLECTRIQUE 10kV · EH",
    "S3S · HRO 300°C · EH": "S3S · HRO 300°C · EH",
    "EXECUTIVE COWHIDE · S1P": "CUIR DIRECTION · S1P",
    "HIGH-ANKLE RIGGING · S3": "BOTTE MONTANTE · S3",
    "S1PS · ESD ULTRALIGHT": "S1PS · ESD ULTRALÉGER",
    "S1PS · SR FO · ESD": "S1PS · ANTIDÉRAPANT · ESD",
    "EN 388 · HPPE CUT LEVEL C": "EN 388 · ANTI-COUPURE C",
    "EN 407 · WELDING GAUNTLET": "EN 407 · GANT SOUDAGE",
    "EN ISO 374 · CHEMICAL": "EN ISO 374 · CHIMIE",
    "13G PRECISION · EN 388": "13G PRÉCISION · EN 388",
    "EN 388 · HEAVY WORKING": "EN 388 · MANUTENTION",
    "EN 343 · FR RAIN OVERALL": "EN 343 · PLUIE IGNIFUGE",
    "STRETCH-PU · SEAM-TAPED": "STRETCH-PU · COUTURES ÉTANCHES",
    "EN 343 · 100% WATERPROOF": "EN 343 · 100% IMPERMÉABLE",
    "EN ISO 20471 · HI-VIS VEST": "EN ISO 20471 · GILET HV",
    "EN 812 · ABS BUMP CAP": "EN 812 · CASQUETTE ABS",
    "EN 397 · ANSI Z89.1 HELMET": "EN 397 · CASQUE CHANTIER",
    "INHERENT META-ARAMID FR": "MÉTA-ARAMIDE · IGNIFUGE",
    "CAT-2 · 12 CAL/CM² ARC": "CAT-2 · ANTI-ARC 12 CAL",
    "EN ISO 11612 · NFPA 2112": "EN ISO 11612 · IGNIFUGE",
    "300D SEAM-SEALED · EN 342": "PARKA 300D · EN 342",
    "600D OXFORD · BIB OVERALL": "SALOPETTE GENOUX 600D",
    "HI-VIS REFLECTIVE COVERALL": "COMBINAISON HAUTE VISIBILITÉ",
    "VTGS 2-PIECE · FDI SUIT": "ENSEMBLE 2 PIÈCES VTGS",
    "VTGS CNC V9E · AQL 2.5": "COUPE CNC V9E · AQL 2.5",
  },
  de: {
    "6kV DIELECTRIC · FLYKNIT": "6kV ISOLIEREND · FLYKNIT",
    "10kV DIELECTRIC · EH": "10kV DIELEKTRISCH · EH",
    "S3S · HRO 300°C · EH": "S3S · HRO 300°C · EH",
    "EXECUTIVE COWHIDE · S1P": "EXECUTIVE-LEDER · S1P",
    "HIGH-ANKLE RIGGING · S3": "HOCHSCHAFTSTIEFEL · S3",
    "S1PS · ESD ULTRALIGHT": "S1PS · ESD ULTRALEICHT",
    "S1PS · SR FO · ESD": "S1PS · SR FO · ESD",
    "EN 388 · HPPE CUT LEVEL C": "EN 388 · SCHNITTSCHUTZ C",
    "EN 407 · WELDING GAUNTLET": "EN 407 · SCHWEISSERSTULPE",
    "EN ISO 374 · CHEMICAL": "EN ISO 374 · CHEMIESCHUTZ",
    "13G PRECISION · EN 388": "13G PRÄZISION · EN 388",
    "EN 388 · HEAVY WORKING": "EN 388 · MONTAGESCHUTZ",
    "EN 343 · FR RAIN OVERALL": "EN 343 · FR-REGENOVERALL",
    "STRETCH-PU · SEAM-TAPED": "STRETCH-PU · NAHTVERSIEGELT",
    "EN 343 · 100% WATERPROOF": "EN 343 · 100% WASSERDICHT",
    "EN ISO 20471 · HI-VIS VEST": "EN ISO 20471 · WARNWESTE",
    "EN 812 · ABS BUMP CAP": "EN 812 · ANSTOSSKAPPE ABS",
    "EN 397 · ANSI Z89.1 HELMET": "EN 397 · SCHUTZHELM",
    "INHERENT META-ARAMID FR": "META-ARAMID · FLAMMSCHUTZ",
    "CAT-2 · 12 CAL/CM² ARC": "CAT-2 · STÖRLICHTBOGEN",
    "EN ISO 11612 · NFPA 2112": "EN ISO 11612 · FLAMMSCHUTZ",
    "300D SEAM-SEALED · EN 342": "300D WINTERSCHUTZ · EN 342",
    "600D OXFORD · BIB OVERALL": "LATZHOSE · 600D OXFORD",
    "HI-VIS REFLECTIVE COVERALL": "WARNSCHUTZ-OVERALL 50MM",
    "VTGS 2-PIECE · FDI SUIT": "VTGS 2-TEILIGER ANZUG",
    "VTGS CNC V9E · AQL 2.5": "VTGS CNC-ZUSCHNITT · AQL 2.5",
  },
  ko: {
    "6kV DIELECTRIC · FLYKNIT": "6kV 절연 · 플라이니트",
    "10kV DIELECTRIC · EH": "10kV 고압절연 · EH",
    "S3S · HRO 300°C · EH": "S3S · 300°C 내열 HRO",
    "EXECUTIVE COWHIDE · S1P": "임원용 천연소가죽 · S1P",
    "HIGH-ANKLE RIGGING · S3": "하이컷 중작업 부츠 · S3",
    "S1PS · ESD ULTRALIGHT": "S1PS · ESD 초경량",
    "S1PS · SR FO · ESD": "S1PS · 방활·내유 · ESD",
    "EN 388 · HPPE CUT LEVEL C": "EN 388 · HPPE 베임방지 C",
    "EN 407 · WELDING GAUNTLET": "EN 407 · 35cm 용접장갑",
    "EN ISO 374 · CHEMICAL": "EN ISO 374 · 내화학 장갑",
    "13G PRECISION · EN 388": "13G 정밀작업 · EN 388",
    "EN 388 · HEAVY WORKING": "EN 388 · 중작업 안전장갑",
    "EN 343 · FR RAIN OVERALL": "EN 343 · 방염 방수 오버올",
    "STRETCH-PU · SEAM-TAPED": "스트레치-PU · 심실링 방수",
    "EN 343 · 100% WATERPROOF": "EN 343 · 100% 완전방수",
    "EN ISO 20471 · HI-VIS VEST": "EN ISO 20471 · 안전조끼",
    "EN 812 · ABS BUMP CAP": "EN 812 · ABS 범프캡",
    "EN 397 · ANSI Z89.1 HELMET": "EN 397 · 산업용 안전모",
    "INHERENT META-ARAMID FR": "메타아라미드 · 방염 FR",
    "CAT-2 · 12 CAL/CM² ARC": "CAT-2 · 아크플래시 방호",
    "EN ISO 11612 · NFPA 2112": "EN ISO 11612 · 방염 작업복",
    "300D SEAM-SEALED · EN 342": "300D 심실링 · EN 342 방한",
    "600D OXFORD · BIB OVERALL": "600D 무릎보강 · 멜빵바지",
    "HI-VIS REFLECTIVE COVERALL": "고시인성 반사 커버올",
    "VTGS 2-PIECE · FDI SUIT": "VTGS FDI 상하의 작업복",
    "VTGS CNC V9E · AQL 2.5": "VTGS CNC 재단 · AQL 2.5",
  },
};

type PhraseRule = readonly [RegExp, string];

const TITLE_RULES: Record<Exclude<Locale, "en">, readonly PhraseRule[]> = {
  vi: [
    [/^VTGS\s+([A-Z0-9-]+)\s+/i, "VTGS $1 — "],
    [/\bTwo-Piece\b/gi, "2 mảnh"],
    [/\bCoverall\b/gi, "Áo liền quần Coverall"],
    [/\bBib Overall\b/gi, "Quần yếm bảo hộ"],
    [/\bOverall\b/gi, "Bộ liền thân"],
    [/\bWork Suit\b/gi, "Bộ quần áo bảo hộ"],
    [/\bTurnout Suit\b/gi, "Bộ chống cháy chuyên dụng"],
    [/\bCold-Storage Suit\b/gi, "Bộ kho lạnh âm độ"],
    [/\bRain Suit\b/gi, "Bộ quần áo mưa công nghiệp"],
    [/\bRain Coat\b/gi, "Áo mưa công nghiệp"],
    [/\bParka\b/gi, "Áo khoác Parka chống lạnh"],
    [/\bBomber Jacket\b/gi, "Áo khoác Bomber"],
    [/\bWork Jacket\b/gi, "Áo khoác bảo hộ"],
    [/\bJacket\b/gi, "Áo khoác"],
    [/\bSafety Vest\b/gi, "Áo gile phản quang"],
    [/\bSurveyor Vest\b/gi, "Áo gile kỹ sư trắc địa"],
    [/\bEngineer Vest\b/gi, "Áo gile kỹ sư"],
    [/\bReflective Vest\b/gi, "Áo gile phản quang"],
    [/\bMesh Vest\b/gi, "Áo gile lưới phản quang"],
    [/\bVest\b/gi, "Áo gile phản quang"],
    [/\bWork Shirt\b/gi, "Áo sơ mi kỹ thuật"],
    [/\bShirt\b/gi, "Áo sơ mi bảo hộ"],
    [/\bCargo Trouser(s)?\b/gi, "Quần túi hộp kỹ thuật"],
    [/\bTrouser(s)?\b/gi, "Quần bảo hộ"],
    [/\bShop Coat\b/gi, "Áo choàng kỹ thuật xưởng"],
    [/\bChef Coat\b/gi, "Áo bếp công nghiệp"],
    [/\bSafety Boot\b/gi, "Giày ủng bảo hộ"],
    [/\bRigging Boot\b/gi, "Giày bảo hộ cổ cao công trường"],
    [/\bSafety Shoe(s)?\b/gi, "Giày bảo hộ"],
    [/\bSafety Sneaker(s)?\b/gi, "Giày bảo hộ thể thao"],
    [/\bSneaker(s)?\b/gi, "Giày bảo hộ thể thao"],
    [/\bDerby\b/gi, "Giày da Derby bảo hộ"],
    [/\bLoafer\b/gi, "Giày lười da bảo hộ"],
    [/\bBoot\b/gi, "Giày cổ cao"],
    [/\bWelding Gauntlet\b/gi, "Găng tay da hàn dài"],
    [/\bRigger Glove\b/gi, "Găng tay da cơ khí"],
    [/\bRigging Glove\b/gi, "Găng tay da cơ khí"],
    [/\bChemical & Refinery Gauntlet\b/gi, "Găng tay kháng hóa chất dài"],
    [/\bGauntlet\b/gi, "Găng tay bảo hộ cổ dài"],
    [/\bWork Glove\b/gi, "Găng tay bảo hộ"],
    [/\bGlove\b/gi, "Găng tay bảo hộ"],
    [/\bSafety Helmet\b/gi, "Mũ bảo hộ công nghiệp"],
    [/\bHard Hat\b/gi, "Mũ cứng bảo hộ công trường"],
    [/\bBump Cap\b/gi, "Mũ lưỡi trai bảo hộ lót ABS"],
    [/\bFlame-Resistant\b/gi, "chống cháy"],
    [/\bFlame-Retardant\b/gi, "chống cháy"],
    [/\bCut-Resistant\b/gi, "chống cắt"],
    [/\bWaterproof\b/gi, "chống thấm nước"],
    [/\bSeam-Sealed\b/gi, "ép seam kín nước"],
    [/\bDielectric\b/gi, "cách điện"],
    [/\bSplit Cowhide( Leather)?\b/gi, "da bò tách lớp"],
    [/\bFull-Grain Leather\b/gi, "da bò nguyên tấm"],
    [/\bTop-Grain Cowhide\b/gi, "da bò cao cấp"],
    [/\bComposite-Toe\b/gi, "mũi Composite"],
    [/\bSteel-Toe\b/gi, "mũi thép"],
    [/\bHi-Vis\b/gi, "phản quang Hi-Vis"],
  ],
  ja: [
    [/^VTGS\s+([A-Z0-9-]+)\s+/i, "VTGS $1 · "],
    [/\bTwo-Piece\b/gi, "上下セパレート"],
    [/\bCoverall\b/gi, "カバーオール（ツナギ服）"],
    [/\bBib Overall\b/gi, "ビブオーバーオール（サロペット）"],
    [/\bWork Suit\b/gi, "上下作業スーツ"],
    [/\bRain Suit\b/gi, "防水レインスーツ"],
    [/\bParka\b/gi, "防寒防水パーカー"],
    [/\bBomber Jacket\b/gi, "防寒ブルゾン"],
    [/\bJacket\b/gi, "ワークジャケット"],
    [/\bSafety Vest\b/gi, "高視認性安全ベスト"],
    [/\bSurveyor Vest\b/gi, "多機能測量安全ベスト"],
    [/\bVest\b/gi, "反射安全ベスト"],
    [/\bWork Shirt\b/gi, "ワークシャツ"],
    [/\bShirt\b/gi, "作業シャツ"],
    [/\bTrouser(s)?\b/gi, "ワークパンツ"],
    [/\bSafety Boot\b/gi, "安全編上靴"],
    [/\bRigging Boot\b/gi, "高所重作業用安全ブーツ"],
    [/\bSafety Shoe(s)?\b/gi, "産業用安全靴"],
    [/\bSafety Sneaker(s)?\b/gi, "軽量安全スニーカー"],
    [/\bSneaker(s)?\b/gi, "安全スニーカー"],
    [/\bBoot\b/gi, "安全ブーツ"],
    [/\bWelding Gauntlet\b/gi, "溶接用ロング革手袋"],
    [/\bRigger Glove\b/gi, "牛床革作業手袋"],
    [/\bRigging Glove\b/gi, "重作業牛床革手袋"],
    [/\bGauntlet\b/gi, "ロング保護手袋"],
    [/\bWork Glove\b/gi, "作業手袋"],
    [/\bGlove\b/gi, "安全保護手袋"],
    [/\bSafety Helmet\b/gi, "産業用安全ヘルメット"],
    [/\bHard Hat\b/gi, "建設用安全ヘルメット"],
    [/\bBump Cap\b/gi, "ABS内蔵バンプキャップ"],
    [/\bFlame-Resistant\b/gi, "難燃"],
    [/\bFlame-Retardant\b/gi, "難燃"],
    [/\bCut-Resistant\b/gi, "耐切創"],
    [/\bWaterproof\b/gi, "完全防水"],
    [/\bSeam-Sealed\b/gi, "シームシール防水"],
    [/\bDielectric\b/gi, "電気絶縁"],
    [/\bSplit Cowhide( Leather)?\b/gi, "牛床革"],
    [/\bFull-Grain Leather\b/gi, "フルグレイン牛革"],
    [/\bTop-Grain Cowhide\b/gi, "高級牛革"],
    [/\bComposite-Toe\b/gi, "樹脂先芯"],
    [/\bSteel-Toe\b/gi, "鋼製先芯"],
  ],
  fr: [
    [/^VTGS\s+([A-Z0-9-]+)\s+/i, "VTGS $1 — "],
    [/\bTwo-Piece\b/gi, "Ensemble 2 pièces"],
    [/\bCoverall\b/gi, "Combinaison intégrale"],
    [/\bBib Overall\b/gi, "Salopette de travail"],
    [/\bWork Suit\b/gi, "Tenue de travail 2 pièces"],
    [/\bRain Suit\b/gi, "Ensemble de pluie imperméable"],
    [/\bParka\b/gi, "Parka grand froid"],
    [/\bBomber Jacket\b/gi, "Blouson isolé"],
    [/\bJacket\b/gi, "Veste de travail"],
    [/\bSafety Vest\b/gi, "Gilet haute visibilité"],
    [/\bSurveyor Vest\b/gi, "Gilet géomètre multipoches"],
    [/\bVest\b/gi, "Gilet rétroréfléchissant"],
    [/\bWork Shirt\b/gi, "Chemise technique"],
    [/\bShirt\b/gi, "Chemise de travail"],
    [/\bTrouser(s)?\b/gi, "Pantalon technique"],
    [/\bSafety Boot\b/gi, "Botte de sécurité"],
    [/\bRigging Boot\b/gi, "Botte montante de chantier"],
    [/\bSafety Shoe(s)?\b/gi, "Chaussure de sécurité"],
    [/\bSafety Sneaker(s)?\b/gi, "Basket de sécurité"],
    [/\bSneaker(s)?\b/gi, "Basket de sécurité"],
    [/\bBoot\b/gi, "Brodequin de sécurité"],
    [/\bWelding Gauntlet\b/gi, "Gant manchette de soudage"],
    [/\bRigger Glove\b/gi, "Gant manutention cuir"],
    [/\bRigging Glove\b/gi, "Gant cuir renforcé"],
    [/\bGauntlet\b/gi, "Manchette de protection"],
    [/\bWork Glove\b/gi, "Gant de travail"],
    [/\bGlove\b/gi, "Gant de sécurité"],
    [/\bSafety Helmet\b/gi, "Casque de sécurité industriel"],
    [/\bHard Hat\b/gi, "Casque de chantier"],
    [/\bBump Cap\b/gi, "Casquette anti-heurt ABS"],
    [/\bFlame-Resistant\b/gi, "ignifuge"],
    [/\bFlame-Retardant\b/gi, "ignifuge"],
    [/\bCut-Resistant\b/gi, "anti-coupure"],
    [/\bWaterproof\b/gi, "imperméable"],
    [/\bSeam-Sealed\b/gi, "coutures étanchées"],
    [/\bDielectric\b/gi, "diélectrique"],
    [/\bSplit Cowhide( Leather)?\b/gi, "croûte de bovin"],
    [/\bFull-Grain Leather\b/gi, "cuir pleine fleur"],
    [/\bTop-Grain Cowhide\b/gi, "cuir bovin pleine fleur"],
    [/\bComposite-Toe\b/gi, "embout composite"],
    [/\bSteel-Toe\b/gi, "embout acier"],
  ],
  de: [
    [/^VTGS\s+([A-Z0-9-]+)\s+/i, "VTGS $1 — "],
    [/\bTwo-Piece\b/gi, "2-teiliger"],
    [/\bCoverall\b/gi, "Industrie-Overall"],
    [/\bBib Overall\b/gi, "Arbeitslatzhose"],
    [/\bWork Suit\b/gi, "Arbeitsanzug"],
    [/\bRain Suit\b/gi, "Regenschutzanzug"],
    [/\bParka\b/gi, "Winter-Warnschutzparka"],
    [/\bBomber Jacket\b/gi, "Pilotenjacke"],
    [/\bJacket\b/gi, "Arbeitsjacke"],
    [/\bSafety Vest\b/gi, "Warnschutzweste"],
    [/\bSurveyor Vest\b/gi, "Ingenieur-Warnweste"],
    [/\bVest\b/gi, "Reflex-Warnweste"],
    [/\bWork Shirt\b/gi, "Arbeitshemd"],
    [/\bShirt\b/gi, "Funktionshemd"],
    [/\bTrouser(s)?\b/gi, "Arbeitshose"],
    [/\bSafety Boot\b/gi, "Sicherheitsstiefel"],
    [/\bRigging Boot\b/gi, "Hochschaft-Montagestiefel"],
    [/\bSafety Shoe(s)?\b/gi, "Sicherheitsschuh"],
    [/\bSafety Sneaker(s)?\b/gi, "Sicherheits-Sneaker"],
    [/\bSneaker(s)?\b/gi, "ESD-Sneaker"],
    [/\bBoot\b/gi, "Schutzstiefel"],
    [/\bWelding Gauntlet\b/gi, "Schweißerhandschuh"],
    [/\bRigger Glove\b/gi, "Rindspaltleder-Handschuh"],
    [/\bRigging Glove\b/gi, "Schwerlast-Lederhandschuh"],
    [/\bGauntlet\b/gi, "Stulpenhandschuh"],
    [/\bWork Glove\b/gi, "Arbeitshandschuh"],
    [/\bGlove\b/gi, "Sicherheitshandschuh"],
    [/\bSafety Helmet\b/gi, "Industrie-Schutzhelm"],
    [/\bHard Hat\b/gi, "Bau-Schutzhelm"],
    [/\bBump Cap\b/gi, "ABS-Anstoßkappe"],
    [/\bFlame-Resistant\b/gi, "flammhemmend"],
    [/\bFlame-Retardant\b/gi, "flammhemmend"],
    [/\bCut-Resistant\b/gi, "schnittfest"],
    [/\bWaterproof\b/gi, "wasserdicht"],
    [/\bSeam-Sealed\b/gi, "nahtversiegelt"],
    [/\bDielectric\b/gi, "dielektrisch isolierend"],
    [/\bSplit Cowhide( Leather)?\b/gi, "Rindspaltleder"],
    [/\bFull-Grain Leather\b/gi, "Vollrindleder"],
    [/\bTop-Grain Cowhide\b/gi, "Vollrindleder"],
    [/\bComposite-Toe\b/gi, "Composite-Kappe"],
    [/\bSteel-Toe\b/gi, "Stahlkappe"],
  ],
  ko: [
    [/^VTGS\s+([A-Z0-9-]+)\s+/i, "VTGS $1 · "],
    [/\bTwo-Piece\b/gi, "투피스 상하의"],
    [/\bCoverall\b/gi, "일체형 커버올 작업복"],
    [/\bBib Overall\b/gi, "산업용 멜빵바지(오버올)"],
    [/\bWork Suit\b/gi, "산업용 작업복 세트"],
    [/\bRain Suit\b/gi, "방수 레인수트 우의"],
    [/\bParka\b/gi, "방한 방수 파카"],
    [/\bBomber Jacket\b/gi, "방한 봄버 재킷"],
    [/\bJacket\b/gi, "워크 재킷"],
    [/\bSafety Vest\b/gi, "고시인성 안전조끼"],
    [/\bSurveyor Vest\b/gi, "다포켓 엔지니어 안전조끼"],
    [/\bVest\b/gi, "반사 안전조끼"],
    [/\bWork Shirt\b/gi, "산업용 워크 셔츠"],
    [/\bShirt\b/gi, "작업용 셔츠"],
    [/\bTrouser(s)?\b/gi, "작업용 팬츠"],
    [/\bSafety Boot\b/gi, "안전 부츠"],
    [/\bRigging Boot\b/gi, "하이컷 중작업 안전화"],
    [/\bSafety Shoe(s)?\b/gi, "산업용 안전화"],
    [/\bSafety Sneaker(s)?\b/gi, "초경량 안전 스니커즈"],
    [/\bSneaker(s)?\b/gi, "안전 스니커즈"],
    [/\bBoot\b/gi, "안전 부츠"],
    [/\bWelding Gauntlet\b/gi, "롱커프 용접 가죽장갑"],
    [/\bRigger Glove\b/gi, "소가죽 리거 작업장갑"],
    [/\bRigging Glove\b/gi, "중작업 소가죽 장갑"],
    [/\bGauntlet\b/gi, "장목 보호장갑"],
    [/\bWork Glove\b/gi, "작업장갑"],
    [/\bGlove\b/gi, "안전장갑"],
    [/\bSafety Helmet\b/gi, "산업용 안전모"],
    [/\bHard Hat\b/gi, "건설용 안전모"],
    [/\bBump Cap\b/gi, "통풍형 ABS 범프캡"],
    [/\bFlame-Resistant\b/gi, "방염(FR)"],
    [/\bFlame-Retardant\b/gi, "방염(FR)"],
    [/\bCut-Resistant\b/gi, "베임방지"],
    [/\bWaterproof\b/gi, "완전방수"],
    [/\bSeam-Sealed\b/gi, "심실링 방수"],
    [/\bDielectric\b/gi, "고압절연"],
    [/\bSplit Cowhide( Leather)?\b/gi, "소가죽"],
    [/\bFull-Grain Leather\b/gi, "천연 풀그레인 가죽"],
    [/\bTop-Grain Cowhide\b/gi, "최고급 천연 소가죽"],
    [/\bComposite-Toe\b/gi, "컴포지트 토캡"],
    [/\bSteel-Toe\b/gi, "스틸 토캡"],
  ],
};

const DESC_PREFIX_RULES: Record<Exclude<Locale, "en">, readonly PhraseRule[]> = {
  vi: [
    [
      /^Manufactured at VINATEX VN \(VTGS\) in Ho Chi Minh City \(Style ([^)]+)\) from ([^.]+)\. Engineered with (.+), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 \(AQL 2\.5\) export inspection\.$/,
      "Sản xuất trực tiếp tại nhà máy VINATEX VN (VTGS) TP.HCM (Mã mẫu $1) từ chất liệu $2. Cấu trúc kỹ thuật gồm $3, cắt rập tự động CNC V9E, dò kim băng tải 100% và kiểm định xuất khẩu ISO 2859-1 (AQL 2.5).",
    ],
    [
      /^Industrial B2B export safety footwear \(Model ([^)]+)\) built with (.+), 200 J impact toe protection, puncture-resistant midsole, and (.+)\.$/,
      "Giày bảo hộ xuất khẩu B2B công nghiệp (Mẫu $1) cấu tạo từ $2, mũi bảo vệ chịu va đập 200 J, đế giữa chống đâm xuyên và $3.",
    ],
    [
      /Supplied under WORKX® B2B export quality control by VINATEX VN \(VTGS\) with ISO 2859-1 \(AQL 2\.5\) pre-shipment inspection\.$/,
      "Cung ứng theo quy chuẩn chất lượng xuất khẩu B2B WORKX® bởi VINATEX VN (VTGS), kiểm định lô hàng ISO 2859-1 (AQL 2.5) trước khi xuất cảng.",
    ],
    [
      /Supplied under WORKX® B2B export quality control by VINATEX VN \(VTGS\) with custom pad-printed corporate logo options\.$/,
      "Cung ứng theo quy chuẩn xuất khẩu B2B WORKX® bởi VINATEX VN (VTGS), hỗ trợ in tampon logo doanh nghiệp theo yêu cầu.",
    ],
  ],
  ja: [
    [
      /^Manufactured at VINATEX VN \(VTGS\) in Ho Chi Minh City \(Style ([^)]+)\) from ([^.]+)\. Engineered with (.+), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 \(AQL 2\.5\) export inspection\.$/,
      "ホーチミン市のVINATEX VN（VTGS）自社工場にて製造（型番 $1・素材：$2）。仕様：$3。CNC V9E自動裁断、ハシマ製コンベア検針100%、ISO 2859-1（AQL 2.5）出荷検査済。",
    ],
    [
      /^Industrial B2B export safety footwear \(Model ([^)]+)\) built with (.+), 200 J impact toe protection, puncture-resistant midsole, and (.+)\.$/,
      "B2B輸出向け産業用安全靴（モデル $1）。アッパー・裏地：$2、200 J耐衝撃先芯、耐踏抜きミッドソール、アウトソール仕様：$3。",
    ],
    [
      /Supplied under WORKX® B2B export quality control by VINATEX VN \(VTGS\) with ISO 2859-1 \(AQL 2\.5\) pre-shipment inspection\.$/,
      "VINATEX VN（VTGS）のWORKX® B2B輸出品質管理のもと、ISO 2859-1（AQL 2.5）出荷前検査を実施して供給。",
    ],
    [
      /Supplied under WORKX® B2B export quality control by VINATEX VN \(VTGS\) with custom pad-printed corporate logo options\.$/,
      "VINATEX VN（VTGS）のWORKX® B2B輸出品質管理のもと供給（企業ロゴのパッド印刷OEM対応）。",
    ],
  ],
  fr: [
    [
      /^Manufactured at VINATEX VN \(VTGS\) in Ho Chi Minh City \(Style ([^)]+)\) from ([^.]+)\. Engineered with (.+), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 \(AQL 2\.5\) export inspection\.$/,
      "Fabriqué à l’usine VINATEX VN (VTGS) d’Hô Chi Minh-Ville (Modèle $1) en $2. Conçu avec $3, coupe automatisée CNC V9E, détection d’aiguilles sur convoyeur à 100 % et contrôle export ISO 2859-1 (AQL 2.5).",
    ],
    [
      /^Industrial B2B export safety footwear \(Model ([^)]+)\) built with (.+), 200 J impact toe protection, puncture-resistant midsole, and (.+)\.$/,
      "Chaussure de sécurité industrielle export B2B (Modèle $1) dotée de $2, embout antichoc 200 J, semelle anti-perforation et $3.",
    ],
    [
      /Supplied under WORKX® B2B export quality control by VINATEX VN \(VTGS\) with ISO 2859-1 \(AQL 2\.5\) pre-shipment inspection\.$/,
      "Fourni sous contrôle qualité export B2B WORKX® par VINATEX VN (VTGS) avec inspection avant expédition ISO 2859-1 (AQL 2.5).",
    ],
    [
      /Supplied under WORKX® B2B export quality control by VINATEX VN \(VTGS\) with custom pad-printed corporate logo options\.$/,
      "Fourni sous contrôle qualité export B2B WORKX® par VINATEX VN (VTGS) avec option de marquage logo entreprise par tampographie.",
    ],
  ],
  de: [
    [
      /^Manufactured at VINATEX VN \(VTGS\) in Ho Chi Minh City \(Style ([^)]+)\) from ([^.]+)\. Engineered with (.+), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 \(AQL 2\.5\) export inspection\.$/,
      "Direkt gefertigt im Werk VINATEX VN (VTGS) in Ho-Chi-Minh-Stadt (Modell $1) aus $2. Ausgestattet mit $3, automatischem CNC-V9E-Zuschnitt, 100 % Durchlauf-Nadeldetektion und ISO 2859-1 (AQL 2.5) Exportprüfung.",
    ],
    [
      /^Industrial B2B export safety footwear \(Model ([^)]+)\) built with (.+), 200 J impact toe protection, puncture-resistant midsole, and (.+)\.$/,
      "Industrie-Sicherheitsschuh für den B2B-Export (Modell $1) mit $2, 200-J-Zehenschutzkappe, durchtrittsicherer Zwischensohle und $3.",
    ],
    [
      /Supplied under WORKX® B2B export quality control by VINATEX VN \(VTGS\) with ISO 2859-1 \(AQL 2\.5\) pre-shipment inspection\.$/,
      "Geliefert unter WORKX® B2B-Exportqualitätskontrolle durch VINATEX VN (VTGS) inklusive ISO 2859-1 (AQL 2.5) Versandprüfung.",
    ],
    [
      /Supplied under WORKX® B2B export quality control by VINATEX VN \(VTGS\) with custom pad-printed corporate logo options\.$/,
      "Geliefert unter WORKX® B2B-Exportqualitätskontrolle durch VINATEX VN (VTGS) mit optionalem Firmenlogo-Tampondruck.",
    ],
  ],
  ko: [
    [
      /^Manufactured at VINATEX VN \(VTGS\) in Ho Chi Minh City \(Style ([^)]+)\) from ([^.]+)\. Engineered with (.+), CNC V9E automated pattern cutting, 100% conveyor needle detection, and ISO 2859-1 \(AQL 2\.5\) export inspection\.$/,
      "호치민시 VINATEX VN(VTGS) 직영 공장에서 제조(스타일 $1 · 원단: $2). 주요 사양: $3, CNC V9E 자동 패턴 재단, 100% 컨베이어 검침 및 ISO 2859-1(AQL 2.5) 수출 품질 검사 적용.",
    ],
    [
      /^Industrial B2B export safety footwear \(Model ([^)]+)\) built with (.+), 200 J impact toe protection, puncture-resistant midsole, and (.+)\.$/,
      "산업용 B2B 수출 안전화(모델 $1): $2, 200 J 충격 보호 토캡, 관통 방지 미드솔 및 $3 적용.",
    ],
    [
      /Supplied under WORKX® B2B export quality control by VINATEX VN \(VTGS\) with ISO 2859-1 \(AQL 2\.5\) pre-shipment inspection\.$/,
      "VINATEX VN(VTGS)의 WORKX® B2B 수출 품질 관리 및 ISO 2859-1(AQL 2.5) 선적 전 검사를 거쳐 공급됩니다.",
    ],
    [
      /Supplied under WORKX® B2B export quality control by VINATEX VN \(VTGS\) with custom pad-printed corporate logo options\.$/,
      "VINATEX VN(VTGS)의 WORKX® B2B 수출 품질 관리하에 공급되며 기업 로고 패드 인쇄(OEM) 옵션을 지원합니다.",
    ],
  ],
};

const COLOR_RULES: Record<Exclude<Locale, "en">, readonly PhraseRule[]> = {
  vi: [
    [/\bHi-Vis Lime\b/gi, "Xanh chuối phản quang"],
    [/\bHi-Vis Yellow\b/gi, "Vàng phản quang"],
    [/\bHi-Vis Orange\b/gi, "Cam phản quang"],
    [/\bDark Navy\b/gi, "Xanh đen đậm"],
    [/\bRoyal Blue\b/gi, "Xanh bích"],
    [/\bNavy\b/gi, "Xanh đen"],
    [/\bBlack\b/gi, "Đen"],
    [/\bWhite\b/gi, "Trắng"],
    [/\bYellow\b/gi, "Vàng"],
    [/\bOrange\b/gi, "Cam"],
    [/\bRed\b/gi, "Đỏ"],
    [/\bCrimson\b/gi, "Đỏ sẫm"],
    [/\bGreen\b/gi, "Xanh lá"],
    [/\bGrey\b/gi, "Xám"],
    [/\bCharcoal\b/gi, "Xám than"],
    [/\bSand\b/gi, "Vàng cát"],
    [/\bWheat\b/gi, "Vàng lúa mạch"],
    [/\bBrown\b/gi, "Nâu"],
    [/\bKhaki\b/gi, "Kaki"],
    [/\bColours Available\b/gi, "màu tùy chọn"],
    [/\bColours\b/gi, "màu"],
  ],
  ja: [
    [/\bHi-Vis Lime\b/gi, "蛍光ライム"],
    [/\bHi-Vis Yellow\b/gi, "蛍光イエロー"],
    [/\bHi-Vis Orange\b/gi, "蛍光オレンジ"],
    [/\bDark Navy\b/gi, "ダークネイビー"],
    [/\bRoyal Blue\b/gi, "ロイヤルブルー"],
    [/\bNavy\b/gi, "ネイビー"],
    [/\bBlack\b/gi, "ブラック"],
    [/\bWhite\b/gi, "ホワイト"],
    [/\bYellow\b/gi, "イエロー"],
    [/\bOrange\b/gi, "オレンジ"],
    [/\bRed\b/gi, "レッド"],
    [/\bGreen\b/gi, "グリーン"],
    [/\bGrey\b/gi, "グレー"],
    [/\bCharcoal\b/gi, "チャコール"],
    [/\bSand\b/gi, "サンドベージュ"],
    [/\bBrown\b/gi, "ブラウン"],
    [/\bColours Available\b/gi, "色展開"],
    [/\bColours\b/gi, "色"],
  ],
  fr: [
    [/\bHi-Vis Lime\b/gi, "Jaune fluo HV"],
    [/\bHi-Vis Yellow\b/gi, "Jaune haute visibilité"],
    [/\bHi-Vis Orange\b/gi, "Orange haute visibilité"],
    [/\bDark Navy\b/gi, "Marine foncé"],
    [/\bRoyal Blue\b/gi, "Bleu roi"],
    [/\bNavy\b/gi, "Bleu marine"],
    [/\bBlack\b/gi, "Noir"],
    [/\bWhite\b/gi, "Blanc"],
    [/\bYellow\b/gi, "Jaune"],
    [/\bOrange\b/gi, "Orange"],
    [/\bRed\b/gi, "Rouge"],
    [/\bGreen\b/gi, "Vert"],
    [/\bGrey\b/gi, "Gris"],
    [/\bCharcoal\b/gi, "Anthracite"],
    [/\bSand\b/gi, "Sable"],
    [/\bBrown\b/gi, "Marron"],
    [/\bColours Available\b/gi, "coloris disponibles"],
    [/\bColours\b/gi, "coloris"],
  ],
  de: [
    [/\bHi-Vis Lime\b/gi, "Warngelb-Limette"],
    [/\bHi-Vis Yellow\b/gi, "Warngelb"],
    [/\bHi-Vis Orange\b/gi, "Warnorange"],
    [/\bDark Navy\b/gi, "Dunkelmarine"],
    [/\bRoyal Blue\b/gi, "Königsblau"],
    [/\bNavy\b/gi, "Marineblau"],
    [/\bBlack\b/gi, "Schwarz"],
    [/\bWhite\b/gi, "Weiß"],
    [/\bYellow\b/gi, "Gelb"],
    [/\bOrange\b/gi, "Orange"],
    [/\bRed\b/gi, "Rot"],
    [/\bGreen\b/gi, "Grün"],
    [/\bGrey\b/gi, "Grau"],
    [/\bCharcoal\b/gi, "Anthrazit"],
    [/\bSand\b/gi, "Sandbeige"],
    [/\bBrown\b/gi, "Braun"],
    [/\bColours Available\b/gi, "Farben verfügbar"],
    [/\bColours\b/gi, "Farben"],
  ],
  ko: [
    [/\bHi-Vis Lime\b/gi, "형광 라임"],
    [/\bHi-Vis Yellow\b/gi, "형광 옐로우"],
    [/\bHi-Vis Orange\b/gi, "형광 오렌지"],
    [/\bDark Navy\b/gi, "다크 네이비"],
    [/\bRoyal Blue\b/gi, "로얄 블루"],
    [/\bNavy\b/gi, "네이비"],
    [/\bBlack\b/gi, "블랙"],
    [/\bWhite\b/gi, "화이트"],
    [/\bYellow\b/gi, "옐로우"],
    [/\bOrange\b/gi, "오렌지"],
    [/\bRed\b/gi, "레드"],
    [/\bGreen\b/gi, "그린"],
    [/\bGrey\b/gi, "그레이"],
    [/\bCharcoal\b/gi, "차콜"],
    [/\bSand\b/gi, "샌드 베이지"],
    [/\bBrown\b/gi, "브라운"],
    [/\bColours Available\b/gi, "색상 선택"],
    [/\bColours\b/gi, "색상"],
  ],
};

function applyRules(input: string, rules: readonly PhraseRule[]): string {
  let out = input;
  for (const [pattern, replacement] of rules) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

export function localizeColorLabel(color: string, locale: Locale): string {
  if (locale === "en") return color;
  return applyRules(color, COLOR_RULES[locale]);
}

export function localizeProductForLocale(
  product: PpeSku,
  locale: Locale,
): {
  readonly name: string;
  readonly description: string;
  readonly primaryColorDisplay: string;
  readonly colorsDisplay: readonly string[];
  readonly techBadgeLabel: string;
  readonly techBadgeTone: "orange" | "dark" | "amber" | "emerald" | "sky";
} {
  const rawBadge = getSkuTechnicalBadge(product);
  if (locale === "en") {
    return {
      name: product.name,
      description: product.description,
      primaryColorDisplay: product.colors[0] ?? "Standard",
      colorsDisplay: product.colors,
      techBadgeLabel: rawBadge.label,
      techBadgeTone: rawBadge.tone,
    };
  }

  const localizedName = applyRules(product.name, TITLE_RULES[locale]);
  const localizedDesc = applyRules(
    applyRules(product.description, DESC_PREFIX_RULES[locale]),
    TITLE_RULES[locale],
  );
  const localizedBadge = TECH_BADGE_MAP[locale][rawBadge.label] ?? rawBadge.label;

  return {
    name: localizedName,
    description: localizedDesc,
    primaryColorDisplay: localizeColorLabel(product.colors[0] ?? "Standard", locale),
    colorsDisplay: product.colors.map((c) => localizeColorLabel(c, locale)),
    techBadgeLabel: localizedBadge,
    techBadgeTone: rawBadge.tone,
  };
}
