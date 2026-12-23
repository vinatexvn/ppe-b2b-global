import { ProductDetailModal } from "@/components/product-detail-view";
import { RfqProvider } from "@/components/rfq-context";
import { RfqDrawer } from "@/components/rfq-drawer";
import { SiteHeader } from "@/components/site-header";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "WORKX® Industrial PPE – Global B2B Supply | VINATEX VN",
  description:
    "Certified safety footwear (EN ISO 20345), cut-resistant gloves (EN 388 / ANSI Cut A6), flame-resistant coveralls (EN ISO 11612 / NFPA 2112) and Class E head protection for global B2B procurement.",
};

export default function RootLayout({ children }: { readonly children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-100 text-slate-900 antialiased flex flex-col">
        <RfqProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <footer className="border-t border-slate-200 bg-white py-6 text-xs text-slate-500">
            <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
              <p className="font-medium text-slate-700">
                VINATEX VN CO., LTD. (VTGS) · WORKX® Industrial Safety &amp; Protective Equipment
              </p>
              <p className="font-mono text-[11px]">
                Public List USD (Ex-Works) · Global B2B Export Supply
              </p>
            </div>
          </footer>
          <ProductDetailModal />
          <RfqDrawer />
        </RfqProvider>
      </body>
    </html>
  );
}
