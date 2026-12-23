import {
  CatalogueItemListJsonLd,
  OrganizationJsonLd,
} from "@/components/product-json-ld";
import { canonicalUrl } from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import { StorefrontCatalogue } from "@/components/storefront-catalogue";
import { CATALOGUE } from "@/data/ppe-schema";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const robots = await resolveRobotsMetadata();
  const homeCanonical = canonicalUrl("/");

  return {
    title: "VINATEX VN (VTGS) Certified Industrial PPE & Workwear – Global B2B Export",
    description:
      "Factory-direct B2B PPE & technical workwear export catalogue from VINATEX VN (VTGS): EN ISO 20345 / ASTM F2413 safety boots, EN 388 / ANSI Cut A6 gloves, EN ISO 11612 / NFPA 2112 FR & Hi-Vis garments, and Class E hard hats. FOB/CIF/DDP Cat Lai (VNCLI).",
    robots,
    alternates: {
      canonical: homeCanonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: homeCanonical,
      siteName: "VINATEX VN (VTGS) – Industrial PPE & Workwear Export",
      title: "VINATEX VN (VTGS) Certified Industrial PPE & Workwear – Global B2B Export",
      description:
        "Filter by EU and US compliance standards, compare up to 3 PPE SKUs side-by-side, inspect technical PDF datasheets, and submit FOB/CIF/DDP export RFQs from Cat Lai (VNCLI).",
      images: [
        {
          url: "/og/WX-SB-S3-01.png",
          width: 1200,
          height: 630,
          alt: "VINATEX VN (VTGS) Certified Industrial B2B PPE Export Catalogue",
        },
      ],
    },
  };
}

export default function HomePage() {
  return (
    <main>
      <OrganizationJsonLd catalogue={CATALOGUE} />
      <CatalogueItemListJsonLd catalogue={CATALOGUE} />
      <StorefrontCatalogue catalogue={CATALOGUE} />
    </main>
  );
}
