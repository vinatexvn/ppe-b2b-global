import {
  VERIFIED_COMPANY_NAP,
  type GeoFaqEntry,
} from "@/data/geo-solutions";
import type { PpeSku } from "@/data/ppe-schema";
import type { EditorialArticle } from "./brand-content";
import {
  CATEGORY_META,
  formatStandardFull,
  SITE_BASE_URL,
} from "./format";
import { canonicalUrl } from "./seo";

function resolveAbsoluteUrl(path: string, baseUrl: string): string {
  if (baseUrl === SITE_BASE_URL) {
    return canonicalUrl(path);
  }
  const cleanBase = baseUrl.replace(/\/+$/, "");
  if (path === "" || path === "/") return cleanBase;
  const cleanPath = path.startsWith("/") ? path.replace(/\/+$/, "") : `/${path.replace(/\/+$/, "")}`;
  return `${cleanBase}${cleanPath}`;
}

export function buildProductJsonLd(product: PpeSku, baseUrl: string = SITE_BASE_URL) {
  const catMeta = CATEGORY_META[product.category];
  const productUrl = resolveAbsoluteUrl(`/products/${encodeURIComponent(product.sku)}`, baseUrl);
  const productPhotoUrls = product.images.map((img) => resolveAbsoluteUrl(img.url, baseUrl));
  const datasheetAbsoluteUrl = resolveAbsoluteUrl(product.datasheetUrl, baseUrl);

  const additionalProperty = [
    ...product.standards.map((std) => ({
      "@type": "PropertyValue" as const,
      name: "Safety Standard",
      propertyID: `${std.body} ${std.code}`,
      value: formatStandardFull(std),
    })),
    {
      "@type": "PropertyValue" as const,
      name: "Minimum Order Quantity (MOQ)",
      value: product.moq,
      unitText: product.uom,
    },
    {
      "@type": "PropertyValue" as const,
      name: "Order Pack Increment",
      value: product.orderIncrement,
      unitText: product.uom,
    },
    {
      "@type": "PropertyValue" as const,
      name: "Production Lead Time",
      value: product.leadTimeDays,
      unitCode: "DAY",
    },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    sku: product.sku,
    mpn: product.sku,
    name: product.name,
    description: product.description,
    category: catMeta.label,
    url: productUrl,
    image: productPhotoUrls,
    brand: {
      "@type": "Brand",
      name: "WORKX® by VINATEX VN (VTGS)",
    },
    manufacturer: {
      "@type": "Organization",
      name: "VINATEX VN CO., LTD. (VTGS)",
      url: resolveAbsoluteUrl("/", baseUrl),
    },
    color: [...product.colors],
    size: [...product.sizes],
    subjectOf: {
      "@type": "DigitalDocument",
      name: `${product.name} (${product.sku}) Technical Datasheet`,
      encodingFormat: "application/pdf",
      url: datasheetAbsoluteUrl,
    },
    additionalProperty,
  };
}

/**
 * Builds factual Schema.org Organization structured data strictly from the public catalogue.
 * Contains no fabricated certificate numbers, ratings, or reviews.
 */
export function buildOrganizationJsonLd(
  catalogue: readonly PpeSku[],
  baseUrl: string = SITE_BASE_URL,
) {
  const homeUrl = resolveAbsoluteUrl("/", baseUrl);
  const uniqueStandards = Array.from(
    new Set(catalogue.flatMap((p) => p.standards.map((s) => formatStandardFull(s)))),
  );
  const uniqueCategories = Array.from(
    new Set(catalogue.map((p) => CATEGORY_META[p.category].label)),
  );

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${homeUrl}/#organization`,
    name: "VINATEX VN CO., LTD.",
    alternateName: ["VTGS", "VINATEX VN", "WORKX", "WORKX®"],
    url: homeUrl,
    logo: resolveAbsoluteUrl("/images/brand/vtgs-logo.png", baseUrl),
    description: `Direct Vietnam B2B automated garment manufacturer (VTGS) and owner of the WORKX® technical workwear & industrial PPE brand across ${uniqueCategories.join(", ")} for EU, US, and Japan procurement buyers. Shipped under FOB, CIF, and DDP Incoterms from Cat Lai Port, Ho Chi Minh City (VNCLI).`,
    brand: {
      "@type": "Brand",
      name: "WORKX® by VINATEX VN (VTGS)",
    },
    knowsAbout: uniqueStandards,
    makesOffer: catalogue.map((product) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        sku: product.sku,
        name: product.name,
        category: CATEGORY_META[product.category].label,
        url: resolveAbsoluteUrl(`/products/${encodeURIComponent(product.sku)}`, baseUrl),
      },
    })),
  };
}

export interface BreadcrumbItem {
  readonly name: string;
  readonly path: string;
}

export function buildBreadcrumbJsonLd(
  items: readonly BreadcrumbItem[],
  baseUrl: string = SITE_BASE_URL,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: entry.name,
      item: resolveAbsoluteUrl(entry.path, baseUrl),
    })),
  };
}

/** Safely serializes JSON-LD escaping `<` to prevent script tag injection. */
function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function ProductJsonLd({ product }: { readonly product: PpeSku }) {
  const schema = buildProductJsonLd(product);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

export function OrganizationJsonLd({
  catalogue,
}: {
  readonly catalogue: readonly PpeSku[];
}) {
  const schema = buildOrganizationJsonLd(catalogue);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  readonly items: readonly BreadcrumbItem[];
}) {
  const schema = buildBreadcrumbJsonLd(items);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

export function CatalogueItemListJsonLd({
  catalogue,
  name = "VINATEX VN (VTGS) Certified Industrial B2B PPE Export Catalogue",
}: {
  readonly catalogue: readonly PpeSku[];
  readonly name?: string;
}) {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: catalogue.length,
    itemListElement: catalogue.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: resolveAbsoluteUrl(`/products/${encodeURIComponent(product.sku)}`, SITE_BASE_URL),
      item: buildProductJsonLd(product),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(itemListSchema) }}
    />
  );
}

/**
 * Builds factual Schema.org TechArticle structured data for B2B PPE & Factory Engineering SEO reports.
 */
export function buildTechArticleJsonLd(
  article: EditorialArticle,
  baseUrl: string = SITE_BASE_URL,
) {
  const articleUrl = resolveAbsoluteUrl(`/insights/${encodeURIComponent(article.id)}`, baseUrl);
  const homeUrl = resolveAbsoluteUrl("/", baseUrl);
  const galleryUrls = article.gallery.map((g) => resolveAbsoluteUrl(g.url, baseUrl));

  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${articleUrl}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    headline: article.title,
    description: article.metaDescription,
    image: galleryUrls,
    datePublished: article.publishedIso,
    dateModified: article.publishedIso,
    inLanguage: "en-US",
    articleSection: CATEGORY_META[article.targetCategory].label,
    keywords: article.seoKeywords.join(", "),
    author: {
      "@type": "Organization",
      name: "VINATEX VN CO., LTD. (VTGS)",
      url: homeUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "VINATEX VN CO., LTD. (VTGS)",
      url: homeUrl,
      logo: {
        "@type": "ImageObject",
        url: resolveAbsoluteUrl("/images/brand/vtgs-logo.png", baseUrl),
      },
    },
    about: article.relatedSkus.map((sku) => ({
      "@type": "Product",
      sku,
      url: resolveAbsoluteUrl(`/products/${encodeURIComponent(sku)}`, baseUrl),
    })),
  };
}

export function TechArticleJsonLd({ article }: { readonly article: EditorialArticle }) {
  const schema = buildTechArticleJsonLd(article);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

export function InsightsHubJsonLd({
  articles,
}: {
  readonly articles: readonly EditorialArticle[];
}) {
  const hubUrl = resolveAbsoluteUrl("/insights", SITE_BASE_URL);
  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${hubUrl}#blog`,
    name: "VTGS × WORKX® Factory Engineering, Trade Exhibitions & B2B PPE Insights",
    description:
      "Technical B2B PPE procurement guides, VTGS District 12 automated garment factory tours, 100% Hashima needle-detection QC reports, and international trade exhibition dispatches.",
    url: hubUrl,
    inLanguage: "en-US",
    publisher: {
      "@type": "Organization",
      name: "VINATEX VN CO., LTD. (VTGS)",
      url: resolveAbsoluteUrl("/", SITE_BASE_URL),
    },
    blogPost: articles.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      description: article.metaDescription,
      url: resolveAbsoluteUrl(`/insights/${encodeURIComponent(article.id)}`, SITE_BASE_URL),
      datePublished: article.publishedIso,
      image: article.gallery.map((g) => resolveAbsoluteUrl(g.url, SITE_BASE_URL)),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

/**
 * Builds Schema.org FAQPage structured data directly from the exact `faqs` array
 * rendered visibly in the page's HTML so every Question & Answer matches 100% character-for-character.
 */
export function buildFaqPageJsonLd(
  faqs: readonly Pick<GeoFaqEntry, "question" | "answer">[],
  pagePath: string,
  baseUrl: string = SITE_BASE_URL,
) {
  const pageUrl = resolveAbsoluteUrl(pagePath, baseUrl);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    url: pageUrl,
    mainEntity: faqs.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: entry.answer,
      },
    })),
  };
}

export function FaqPageJsonLd({
  faqs,
  pagePath,
}: {
  readonly faqs: readonly Pick<GeoFaqEntry, "question" | "answer">[];
  readonly pagePath: string;
}) {
  const schema = buildFaqPageJsonLd(faqs, pagePath);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}

/**
 * Builds Schema.org Organization structured data matching 100% of the visible verified NAP block
 * rendered on GEO industry and division technical pages.
 */
export function buildVerifiedNapOrganizationJsonLd(baseUrl: string = SITE_BASE_URL) {
  const homeUrl = resolveAbsoluteUrl("/", baseUrl);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${homeUrl}/#organization`,
    name: VERIFIED_COMPANY_NAP.legalName,
    alternateName: [
      VERIFIED_COMPANY_NAP.englishLegalName,
      ...VERIFIED_COMPANY_NAP.brands,
    ],
    taxID: VERIFIED_COMPANY_NAP.taxId,
    url: homeUrl,
    logo: resolveAbsoluteUrl("/images/brand/vtgs-logo.png", baseUrl),
    telephone: VERIFIED_COMPANY_NAP.phoneE164,
    email: VERIFIED_COMPANY_NAP.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: VERIFIED_COMPANY_NAP.address,
      addressLocality: "Quận 12, TP.HCM",
      addressCountry: "VN",
    },
  };
}

export function VerifiedNapOrganizationJsonLd() {
  const schema = buildVerifiedNapOrganizationJsonLd();
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}
