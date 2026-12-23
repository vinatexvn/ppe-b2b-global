import type { PpeSku } from "@/data/ppe-schema";
import {
  CATEGORY_META,
  formatCentsPlainDecimal,
  formatStandardFull,
  getBestVolumePriceTier,
  getStartingPriceTier,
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

  const startingTier = getStartingPriceTier(product);
  const bestVolumeTier = getBestVolumePriceTier(product);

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

  const offers =
    product.priceVisibility === "public_list" && startingTier && bestVolumeTier
      ? {
          "@type": "AggregateOffer" as const,
          url: productUrl,
          priceCurrency: product.currency,
          lowPrice: formatCentsPlainDecimal(bestVolumeTier.unitPriceCents),
          highPrice: formatCentsPlainDecimal(startingTier.unitPriceCents),
          offerCount: product.priceTiers.length,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          offers: product.priceTiers.map((tier) => ({
            "@type": "Offer" as const,
            sku: product.sku,
            url: productUrl,
            price: formatCentsPlainDecimal(tier.unitPriceCents),
            priceCurrency: product.currency,
            availability: "https://schema.org/InStock",
            eligibleQuantity: {
              "@type": "QuantitativeValue" as const,
              minValue: tier.minQty,
              unitText: product.uom,
            },
            deliveryLeadTime: {
              "@type": "QuantitativeValue" as const,
              value: product.leadTimeDays,
              unitCode: "DAY",
            },
          })),
        }
      : undefined;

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
    ...(offers !== undefined && { offers }),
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
