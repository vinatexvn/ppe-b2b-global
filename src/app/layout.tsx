import { CompareBar } from "@/components/compare-bar";
import { SITE_BASE_URL } from "@/components/format";
import { ProductComparisonModal } from "@/components/product-comparison-modal";
import { ProductDetailModal } from "@/components/product-detail-view";
import { RfqProvider } from "@/components/rfq-context";
import { RfqDrawer } from "@/components/rfq-drawer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_BASE_URL),
  title: {
    default: "WORKX® Industrial PPE – Global B2B Supply | VINATEX VN",
    template: "%s | WORKX® B2B Industrial PPE",
  },
  description:
    "Certified safety footwear (EN ISO 20345), cut-resistant gloves (EN 388 / ANSI Cut A6), flame-resistant coveralls (EN ISO 11612 / NFPA 2112) and Class E head protection for global B2B procurement.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "WORKX® Industrial PPE – VINATEX VN",
    title: "WORKX® Industrial PPE – Global B2B Supply | VINATEX VN",
    description:
      "Direct B2B export supply of certified industrial PPE with transparent MOQs, volume tier pricing, technical datasheets, and FOB/CIF/DDP quotations.",
    images: [
      {
        url: "/og/WX-SB-S3-01.png",
        width: 1200,
        height: 630,
        alt: "WORKX® Certified Industrial B2B PPE Catalogue",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "WORKX® Industrial PPE – Global B2B Supply | VINATEX VN",
    description:
      "Certified industrial safety footwear, cut-resistant gloves, FR coveralls, and Class E head protection for global B2B buyers.",
    images: ["/og/WX-SB-S3-01.png"],
  },
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-100 pb-16 text-slate-900 antialiased">
        <RfqProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <footer className="border-t border-slate-200 bg-white py-6 text-xs text-slate-500">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
              <p className="font-medium text-slate-700">
                VINATEX VN CO., LTD. (VTGS) · WORKX® Industrial Safety &amp; Protective Equipment
              </p>
              <p className="font-mono text-[11px]">
                Public List USD · FOB / CIF / DDP from Cat Lai (VNCLI)
              </p>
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
