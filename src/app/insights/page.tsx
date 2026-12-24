import { EDITORIAL_ARTICLES } from "@/components/brand-content";
import { InsightsHubClient } from "@/components/editorial-insights";
import { BreadcrumbJsonLd, InsightsHubJsonLd } from "@/components/product-json-ld";
import { canonicalUrl } from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const robots = await resolveRobotsMetadata();
  const canonical = canonicalUrl("/insights");

  return {
    title: "Factory Engineering, PPE Quality Control & B2B Export Insights",
    description:
      "Explore 6 in-depth B2B PPE manufacturing & procurement reports from VINATEX VN (VTGS) in Ho Chi Minh City: 100% Hashima needle detection, automated workwear sewing lines, 4-point fabric inspection, ASIAFAS 2026 FR audits, and FOB/CIF/DDP Cat Lai (VNCLI) export.",
    robots,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: canonical,
      siteName: "WORKX® × VINATEX VN (VTGS) – Industrial Workwear & Safety Footwear",
      title: "VTGS × WORKX® Factory Engineering, PPE Quality Control & B2B Export Insights",
      description:
        "6 studio-documented factory and international trade exhibition reports covering Hashima needle-free cleanrooms, Bruce/Hikari automated lines, 32 TH- functional fabrics, and 140 WORKX® PPE SKUs (MOQ: 300pcs).",
      images: [
        {
          url: "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp",
          width: 1440,
          height: 900,
          alt: "VINATEX VN (VTGS) Automated Garment & PPE Plant in District 12, Ho Chi Minh City",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "VTGS × WORKX® Factory Engineering & B2B PPE Insights",
      description:
        "Inside our District 12 automated PPE garment plant, Hashima needle-detection cleanroom, 32-fabric TH- archive, and ASIAFAS 2026 international buyer audits.",
      images: [
        {
          url: "/images/editorial/vtgs-district12-automated-garment-plant-panorama.webp",
          alt: "VINATEX VN (VTGS) Automated Garment & PPE Plant in District 12, Ho Chi Minh City",
        },
      ],
    },
  };
}

export default function InsightsHubPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Factory & B2B Insights", path: "/insights" },
  ] as const;

  return (
    <main className="bg-[#F3F4F6] pb-16">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <InsightsHubJsonLd articles={EDITORIAL_ARTICLES} />
      <InsightsHubClient />
    </main>
  );
}
