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
        <RfqProvider>
          <SiteHeader />
          <div className="min-w-0 flex-1 overflow-x-clip">{children}</div>

          {/* MASCOT-Inspired Enterprise Industrial Carbon Footer */}
          <footer className="border-t-4 border-[#FF5500] bg-[#0B0D11] text-xs text-zinc-400">
            <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-12">
                {/* Col 1: Co-Branded Identity & VTGS Factory Credentials */}
                <div className="space-y-4 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <img
                      src={UI_COPY.workxLogoDarkUrl}
                      alt={UI_COPY.workxLogoAlt}
                      width={140}
                      height={44}
                      loading="lazy"
                      decoding="async"
                      className="h-7 w-auto object-contain"
                    />
                    <span aria-hidden="true" className="h-6 w-px bg-zinc-700" />
                    <span className="inline-flex items-center rounded bg-white px-2 py-1">
                      <img
                        src={UI_COPY.brandLogoUrl}
                        alt={UI_COPY.brandLogoAlt}
                        width={68}
                        height={25}
                        loading="lazy"
                        decoding="async"
                        className="h-5 w-auto"
                      />
                    </span>
                  </div>

                  <div>
                    <p className="text-sm font-extrabold tracking-wide text-white">
                      {UI_COPY.companyLegalName}
                    </p>
                    <p className="mt-1 leading-relaxed text-zinc-400">
                      Direct automated garment factory and owner of the{" "}
                      <strong className="text-zinc-200">WORKX®</strong> technical workwear &amp;
                      safety footwear brand. Equipped with CNC V9E automated cutting, programmable
                      template sewing, hot-air seam-sealing, automated quilting, and 100% conveyor
                      needle detection for EU, US, and Japan B2B procurement.
                    </p>
                  </div>

                  <dl className="space-y-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 p-3.5 font-mono text-[11px]">
                    <div className="flex flex-wrap gap-1.5">
                      <dt className="text-zinc-500">TAX ID (MST):</dt>
                      <dd className="font-semibold text-zinc-200">{UI_COPY.companyTaxId}</dd>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <dt className="text-zinc-500">PLANT &amp; HQ:</dt>
                      <dd className="text-zinc-300">{UI_COPY.factoryAddress}</dd>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <dt className="text-zinc-500">EXPORT PORT:</dt>
                      <dd className="text-[#FF5500]">{UI_COPY.portOfLoading}</dd>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-1">
                      <a
                        href={`mailto:${UI_COPY.exportEmail}`}
                        className="text-zinc-200 underline-offset-2 hover:text-[#FF5500] hover:underline"
                      >
                        {UI_COPY.exportEmail}
                      </a>
                      <span className="text-zinc-700">|</span>
                      <a
                        href="tel:+84919733663"
                        className="text-zinc-200 hover:text-[#FF5500]"
                      >
                        WhatsApp/Tel: {UI_COPY.exportHotline}
                      </a>
                    </div>
                  </dl>
                </div>

                {/* Col 2: WORKX® Product Divisions */}
                <nav aria-label="PPE Category Pages" className="lg:col-span-3">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-white">
                    WORKX® Product Divisions
                  </p>
                  <ul className="mt-3 space-y-2">
                    {CATEGORY_SEO_PAGES.map((cat) => (
                      <li key={cat.slug}>
                        <Link
                          href={`/categories/${cat.slug}`}
                          className="inline-flex items-center gap-1.5 font-medium text-zinc-300 transition hover:text-[#FF5500]"
                        >
                          <span aria-hidden="true" className="text-[#FF5500]">
                            ›
                          </span>
                          <span>{cat.label}</span>
                        </Link>
                      </li>
                    ))}
                    <li className="pt-2">
                      <Link
                        href="/#industries"
                        className="text-zinc-400 transition hover:text-white"
                      >
                        Industry PPE Matrix (6 Sectors)
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/#technology"
                        className="text-zinc-400 transition hover:text-white"
                      >
                        4-Core Shoe Anatomy &amp; TH- Fabrics
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/#vtgs-factory"
                        className="text-zinc-400 transition hover:text-white"
                      >
                        VTGS Automated Plant &amp; OEM Process
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/insights"
                        className="text-zinc-400 transition hover:text-white"
                      >
                        Factory Programs &amp; B2B SEO Insights (6 Reports)
                      </Link>
                    </li>
                  </ul>
                </nav>

                {/* Col 3: International Compliance Hub */}
                <nav aria-label="Compliance Standard Pages" className="lg:col-span-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-white">
                    Certified Compliance Standards
                  </p>
                  <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {STANDARD_SEO_PAGES.map((std) => (
                      <li key={std.slug}>
                        <Link
                          href={`/standards/${std.slug}`}
                          className="flex items-center justify-between rounded border border-zinc-800 bg-zinc-900/60 px-2.5 py-1.5 font-mono text-[11px] text-zinc-200 transition hover:border-[#FF5500] hover:text-white"
                        >
                          <span>{std.codeLabel}</span>
                          <span aria-hidden="true" className="text-[#FF5500]">
                            →
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 rounded-lg border border-zinc-800 bg-zinc-900/50 p-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                      B2B Trade Documentation Ready
                    </p>
                    <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                      EUR.1 &amp; REX (EU EVFTA) · VJEPA / Form AJ (Japan) · Form B (US) ·
                      OEKO-TEX® 100 Input Dossiers · Pre-Shipment ISO 2859-1 AQL 2.5 CQ Reports.
                    </p>
                  </div>
                </nav>
              </div>

              <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-zinc-800/90 pt-5 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center">
                <p>
                  © {new Date().getFullYear()} VINATEX VN CO., LTD. (VTGS) · WORKX® Industrial PPE &amp;
                  Technical Workwear. All rights reserved.
                </p>
                <p>MOQ: 300pcs · Custom FOB / CIF / DDP Export Quotations via Official B2B RFQ</p>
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
