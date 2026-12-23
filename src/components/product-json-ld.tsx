import type { PpeSku } from "@/data/ppe-schema";
import {
  CATEGORY_META,
  formatCentsPlainDecimal,
  formatStandardFull,
  getBestVolumePriceTier,
  getStartingPriceTier,
  SITE_BASE_URL,
} from "./format";

export function buildProductJsonLd(product: PpeSku, baseUrl: string = SITE_BASE_URL) {
  const catMeta = CATEGORY_META[product.category];
  const productUrl = `${baseUrl}/products/${encodeURIComponent(product.sku)}`;
  const imageUrl = `${baseUrl}/og/${encodeURIComponent(product.sku)}.png`;
  const datasheetAbsoluteUrl = `${baseUrl}${product.datasheetUrl}`;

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
    image: [imageUrl],
    brand: {
      "@type": "Brand",
      name: "WORKX",
    },
    manufacturer: {
      "@type": "Organization",
      name: "VINATEX VN CO., LTD. (VTGS)",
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

export function CatalogueItemListJsonLd({
  catalogue,
}: {
  readonly catalogue: readonly PpeSku[];
}) {
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "WORKX® Certified Industrial B2B PPE Catalogue",
    numberOfItems: catalogue.length,
    itemListElement: catalogue.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_BASE_URL}/products/${encodeURIComponent(product.sku)}`,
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
