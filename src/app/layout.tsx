import { CompareBar } from "@/components/compare-bar";
import { UI_COPY } from "@/components/format";
import { ProductComparisonModal } from "@/components/product-comparison-modal";
import { ProductDetailModal } from "@/components/product-detail-view";
import { RfqProvider } from "@/components/rfq-context";
import { RfqDrawer } from "@/components/rfq-drawer";
import {
  CANONICAL_ORIGIN,
  canonicalUrl,
  CATEGORY_SEO_PAGES,
  STANDARD_SEO_PAGES,
} from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const robots = await resolveRobotsMetadata();
  const homeCanonical = canonicalUrl("/");

  return {
    metadataBase: new URL(CANONICAL_ORIGIN),
    title: {
      default: "VINATEX VN (VTGS) Industrial PPE & Workwear – Global B2B Export Supply",
      template: "%s | VINATEX VN (VTGS) B2B PPE",
    },
    description:
      "Factory-direct B2B export of certified industrial safety footwear (EN ISO 20345 / ASTM F2413), cut-resistant gloves (EN 388 / ANSI Cut A6), flame-resistant & Hi-Vis workwear (EN ISO 11612 / NFPA 2112), and Class E hard hats from Ho Chi Minh City (Cat Lai VNCLI).",
    robots,
    alternates: {
      canonical: homeCanonical,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: homeCanonical,
      siteName: "VINATEX VN (VTGS) – Industrial PPE & Workwear Export",
      title: "VINATEX VN (VTGS) Industrial PPE & Workwear – Global B2B Export Supply",
      description:
        "Direct Vietnam factory export of certified PPE & technical workwear for EU, US, and Japan buyers—100% needle-detected garments, AQL 2.5 QC, and FOB/CIF/DDP shipping from Cat Lai (VNCLI).",
      images: [
        {
          url: "/og/WX-SB-S3-01.png",
          width: 1200,
          height: 630,
          alt: "VINATEX VN (VTGS) Certified Industrial B2B PPE Export Catalogue",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "VINATEX VN (VTGS) Industrial PPE & Workwear – Global B2B Export Supply",
      description:
        "Certified industrial safety footwear, cut-resistant gloves, FR & Hi-Vis workwear, and Class E head protection for EU, US, and Japan B2B buyers.",
      images: [
        {
          url: "/og/WX-SB-S3-01.png",
          alt: "VINATEX VN (VTGS) Certified Industrial B2B PPE Export Catalogue",
        },
      ],
    },
  };
}

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-100 pb-16 text-slate-900 antialiased">
        <RfqProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <footer className="border-t border-slate-200 bg-white py-8 text-xs text-slate-600">
            <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={UI_COPY.brandLogoUrl}
                      alt={UI_COPY.brandLogoAlt}
                      width={72}
                      height={27}
                      loading="lazy"
                      decoding="async"
                      className="h-6 w-auto"
                    />
                    <p className="font-bold text-slate-900">
                      VINATEX VN CO., LTD. (VTGS)
                    </p>
                  </div>
                  <p className="mt-2 leading-relaxed text-slate-500">
                    Direct automated garment &amp; PPE manufacturer in Ho Chi Minh City, Vietnam—serving
                    EU, US, and Japan industrial distributors with 100% needle-detected workwear and
                    ISO 2859-1 (AQL 2.5) pre-shipment QC.
                  </p>
                  <p className="mt-2 font-mono text-[11px] text-slate-700">
                    Public List USD · FOB / CIF / DDP from Cat Lai (VNCLI)
                  </p>
                </div>

                <nav aria-label="PPE Category Pages" className="lg:col-span-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900">
                    PPE Export Categories
                  </p>
                  <ul className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                    {CATEGORY_SEO_PAGES.map((cat) => (
                      <li key={cat.slug}>
                        <Link
                          href={`/categories/${cat.slug}`}
                          className="transition hover:text-orange-600 hover:underline"
                        >
                          {cat.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>

                <nav aria-label="Compliance Standard Pages" className="lg:col-span-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-900">
                    Compliance Standards
                  </p>
                  <ul className="mt-2 grid grid-cols-2 gap-1.5">
                    {STANDARD_SEO_PAGES.map((std) => (
                      <li key={std.slug}>
                        <Link
                          href={`/standards/${std.slug}`}
                          className="font-mono text-[11px] transition hover:text-orange-600 hover:underline"
                        >
                          {std.codeLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>
          </footer>
          <CompareBar />
          <ProductComparisonModal />
          <ProductDetailModal />
          <RfqDrawer />
        </RfqProvider>
      </body>
    </html>
  );
}
