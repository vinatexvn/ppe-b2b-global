import { CompareBar } from "@/components/compare-bar";
import { LanguageProvider } from "@/components/i18n/language-context";
import { ProductComparisonModal } from "@/components/product-comparison-modal";
import { ProductDetailModal } from "@/components/product-detail-view";
import { RfqProvider } from "@/components/rfq-context";
import { RfqDrawer } from "@/components/rfq-drawer";
import { CANONICAL_ORIGIN, canonicalUrl } from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const robots = await resolveRobotsMetadata();
  const homeCanonical = canonicalUrl("/");

  return {
    metadataBase: new URL(CANONICAL_ORIGIN),
    title: {
      default: "WORKX® Workwear & Safety Footwear | VINATEX VN (VTGS) Global B2B Export",
      template: "%s | WORKX® × VINATEX VN (VTGS)",
    },
    description:
      "Official global B2B portal of VINATEX VN CO., LTD. (VTGS) and flagship PPE brand WORKX®: 140 studio-certified SKUs across 6 separated categories—Workwear & Uniforms, Industrial Rainwear, Reflective Safety Vests, Safety Gloves, Safety Footwear, and Safety Helmets (MOQ: 300pcs)—shipped FOB/CIF/DDP from Cat Lai Port (VNCLI), Ho Chi Minh City.",
    robots,
    alternates: {
      canonical: homeCanonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: homeCanonical,
      siteName: "WORKX® × VINATEX VN (VTGS) – Industrial Workwear, Rainwear, Gloves & Safety Footwear",
      title: "WORKX® Workwear & Safety Footwear | VINATEX VN (VTGS) Global B2B Export",
      description:
        "140 factory-direct WORKX® workwear, waterproof rainwear, reflective vests, EN 388 safety gloves, EN ISO 20345 safety shoes & EN 397 helmets manufactured by VINATEX VN (VTGS) in Ho Chi Minh City (MOQ: 300pcs).",
      images: [
        {
          url: "/og/WX-SB-S3-01.png",
          width: 1200,
          height: 630,
          alt: "WORKX® Technical Workwear & Safety Footwear by VINATEX VN (VTGS)",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "WORKX® Workwear & Safety Footwear | VINATEX VN (VTGS) Global B2B",
      description:
        "140 studio-certified WORKX® workwear, rainwear, safety vests, safety gloves, safety shoes & helmets (MOQ: 300pcs) for EU, US, and Japan B2B buyers.",
      images: [
        {
          url: "/og/WX-SB-S3-01.png",
          alt: "WORKX® Technical Workwear & Safety Footwear by VINATEX VN (VTGS)",
        },
      ],
    },
  };
}

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[#F3F4F6] pb-16 text-zinc-900 antialiased">
        <LanguageProvider>
          <RfqProvider>
            <SiteHeader />
            <div className="min-w-0 flex-1 overflow-x-clip">{children}</div>
            <SiteFooter />
            <CompareBar />
            <ProductComparisonModal />
            <ProductDetailModal />
            <RfqDrawer />
          </RfqProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
