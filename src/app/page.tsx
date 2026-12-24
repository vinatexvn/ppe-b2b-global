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
    title: "WORKX® Technical Workwear & Safety Footwear | VINATEX VN (VTGS) Global B2B",
    description:
      "Official global B2B export portal of VINATEX VN CO., LTD. (VTGS) and flagship PPE brand WORKX®: 140 studio-certified SKUs across 6 separated categories—Workwear, Industrial Rainwear, Safety Vests, Safety Gloves, Safety Footwear, and Safety Helmets (MOQ: 300pcs)—shipped FOB/CIF/DDP from Cat Lai (VNCLI).",
    robots,
    alternates: {
      canonical: homeCanonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: homeCanonical,
      siteName: "WORKX® × VINATEX VN (VTGS) – Industrial Workwear & Safety Footwear",
      title: "WORKX® Technical Workwear & Safety Footwear | VINATEX VN (VTGS) Global B2B",
      description:
        "Engineered to protect, tested to work: explore 140 WORKX® safety shoes, safety gloves, rainwear, helmets, vests, and VTGS factory-manufactured technical workwear SKUs (MOQ: 300pcs) in 6 languages.",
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
