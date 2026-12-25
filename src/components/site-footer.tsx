"use client";

import Link from "next/link";
import { UI_COPY } from "./format";
import { useLanguage } from "./i18n/language-context";
import { LanguageGridSelector } from "./language-switcher";
import { CATEGORY_SEO_PAGES, STANDARD_SEO_PAGES } from "./seo";

export function SiteFooter() {
  const { ui, categoryMeta } = useLanguage();

  return (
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
              <p className="mt-1 leading-relaxed text-zinc-400">{ui.footer.companyDesc}</p>
            </div>

            <dl className="space-y-1.5 rounded-lg border border-zinc-800 bg-zinc-900/70 p-3.5 font-mono text-[11px]">
              <div className="flex flex-wrap gap-1.5">
                <dt className="text-zinc-500">{ui.footer.taxIdLabel}</dt>
                <dd className="font-semibold text-zinc-200">{UI_COPY.companyTaxId}</dd>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <dt className="text-zinc-500">{ui.footer.plantHqLabel}</dt>
                <dd className="text-zinc-300">{UI_COPY.factoryAddress}</dd>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <dt className="text-zinc-500">{ui.footer.exportPortLabel}</dt>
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
                <a href="tel:+84919733663" className="text-zinc-200 hover:text-[#FF5500]">
                  WhatsApp/Tel: {UI_COPY.exportHotline}
                </a>
              </div>
            </dl>
          </div>

          {/* Col 2: WORKX® Product Divisions */}
          <nav aria-label={ui.footer.divisionsHeading} className="lg:col-span-3">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-white">
              {ui.footer.divisionsHeading}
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
                    <span>{categoryMeta[cat.category].label}</span>
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link
                  href="/industries"
                  className="font-semibold text-orange-300 transition hover:text-white"
                >
                  {ui.footer.industryMatrixLink}
                </Link>
              </li>
              <li>
                <Link
                  href="/divisions"
                  className="font-semibold text-zinc-200 transition hover:text-[#FF5500]"
                >
                  {ui.footer.b2bDivisionsLink}
                </Link>
              </li>
              <li>
                <Link href="/#technology" className="text-zinc-400 transition hover:text-white">
                  {ui.footer.techAnatomyLink}
                </Link>
              </li>
              <li>
                <Link href="/#vtgs-factory" className="text-zinc-400 transition hover:text-white">
                  {ui.footer.plantOemLink}
                </Link>
              </li>
              <li>
                <Link href="/insights" className="text-zinc-400 transition hover:text-white">
                  {ui.footer.insightsLink}
                </Link>
              </li>
            </ul>
          </nav>

          {/* Col 3: International Compliance Hub */}
          <nav aria-label={ui.footer.complianceHeading} className="lg:col-span-4">
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-white">
              {ui.footer.complianceHeading}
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
                {ui.footer.tradeDocsHeading}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-zinc-400">
                {ui.footer.tradeDocsBody}
              </p>
            </div>
          </nav>
        </div>

        {/* 6-Language Selector Bar */}
        <div className="mt-8 rounded-xl border border-zinc-800/90 bg-[#0F1218] p-3.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-zinc-400">
              {ui.footer.languageHeading}
            </span>
            <span className="font-mono text-[10px] text-zinc-500">
              VI · EN · JA · FR · DE · KO
            </span>
          </div>
          <LanguageGridSelector />
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-2 border-t border-zinc-800/90 pt-5 font-mono text-[11px] text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} VINATEX VN CO., LTD. (VTGS) · WORKX® Industrial PPE &amp;
            Technical Workwear. {ui.footer.rightsReserved}
          </p>
          <p>{ui.footer.moqFooterNote}</p>
        </div>
      </div>
    </footer>
  );
}
