import {
  EDITORIAL_ARTICLES,
  findEditorialArticleBySlug,
} from "@/components/brand-content";
import {
  InsightArticleGallery,
  InsightRfqActionDock,
} from "@/components/editorial-insights";
import { CATEGORY_META, formatUom } from "@/components/format";
import {
  BreadcrumbJsonLd,
  TechArticleJsonLd,
} from "@/components/product-json-ld";
import {
  canonicalUrl,
  CATEGORY_SLUG_BY_KEY,
  findStandardSeoBySlug,
} from "@/components/seo";
import { resolveRobotsMetadata } from "@/components/seo-server";
import { findSku, type PpeSku } from "@/data/ppe-schema";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamicParams = false;

interface InsightDetailPageProps {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return EDITORIAL_ARTICLES.map((article) => ({ slug: article.id }));
}

export async function generateMetadata({
  params,
}: InsightDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = findEditorialArticleBySlug(decodeURIComponent(slug));
  const robots = await resolveRobotsMetadata();

  if (!article) {
    return {
      title: "Article Not Found",
      robots,
    };
  }

  const canonical = canonicalUrl(`/insights/${article.id}`);

  return {
    title: article.seoTitle,
    description: article.metaDescription,
    keywords: [...article.seoKeywords],
    robots,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "article",
      locale: "en_US",
      url: canonical,
      siteName: "WORKX® × VINATEX VN (VTGS) – Industrial Workwear & Safety Footwear",
      title: article.seoTitle,
      description: article.metaDescription,
      publishedTime: `${article.publishedIso}T00:00:00.000Z`,
      section: CATEGORY_META[article.targetCategory].label,
      tags: [...article.seoKeywords],
      images: article.gallery.map((g) => ({
        url: g.url,
        width: 1440,
        height: 900,
        alt: g.alt,
      })),
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle,
      description: article.metaDescription,
      images: [
        {
          url: article.image,
          alt: article.imageAlt,
        },
      ],
    },
  };
}

export default async function InsightDetailPage({ params }: InsightDetailPageProps) {
  const { slug } = await params;
  const article = findEditorialArticleBySlug(decodeURIComponent(slug));
  if (!article) {
    notFound();
  }

  const catMeta = CATEGORY_META[article.targetCategory];
  const catSlug = CATEGORY_SLUG_BY_KEY[article.targetCategory];

  const relatedProducts: PpeSku[] = article.relatedSkus
    .map((code) => findSku(code))
    .filter((item): item is PpeSku => item !== undefined);

  const relatedStandards = article.relatedStandardSlugs
    .map((s) => findStandardSeoBySlug(s))
    .filter((s): s is NonNullable<typeof s> => s !== undefined);

  const otherArticles = EDITORIAL_ARTICLES.filter((a) => a.id !== article.id);

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Factory & B2B Insights", path: "/insights" },
    { name: article.programCode, path: `/insights/${article.id}` },
  ] as const;

  return (
    <main className="bg-[#F3F4F6] pb-16">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <TechArticleJsonLd article={article} />

      {/* Article Dark Engineering Header */}
      <header className="border-b border-zinc-800 bg-[#0B0D11] py-10 text-white sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 font-mono text-xs text-zinc-400">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition hover:text-[#FF5500]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-zinc-600">
                /
              </li>
              <li>
                <Link href="/insights" className="transition hover:text-[#FF5500]">
                  Factory &amp; B2B Insights
                </Link>
              </li>
              <li aria-hidden="true" className="text-zinc-600">
                /
              </li>
              <li className="font-bold text-zinc-200">{article.programCode}</li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="rounded-xs bg-[#FF5500] px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase tracking-wider text-white">
              {article.programCode}
            </span>
            <span className="rounded border border-zinc-700 bg-zinc-900 px-2.5 py-1 font-mono text-[10px] font-bold uppercase text-zinc-300">
              {article.badge}
            </span>
            <span className="font-mono text-xs text-zinc-400">
              {article.dateLabel} · {article.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white sm:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
            {article.excerpt}
          </p>

          {/* 4-Column Engineering Telemetry Strip */}
          <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {article.specMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3.5 py-3"
              >
                <dt className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-mono text-xs font-extrabold text-white sm:text-sm">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {/* Main Article Body + Sidebar */}
      <div className="mx-auto max-w-5xl space-y-10 px-4 py-10 sm:px-6 lg:px-8">
        {/* Interactive 4-Photo Studio Factory & Exhibition Gallery */}
        <section aria-label="Interactive factory and exhibition photo gallery">
          <InsightArticleGallery gallery={article.gallery} title={article.title} />
        </section>

        {/* Executive B2B Procurement Summary Box */}
        <section className="rounded-2xl border border-orange-200 bg-white p-6 shadow-2xs sm:p-8">
          <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
            EXECUTIVE B2B PROCUREMENT TAKEAWAYS
          </p>
          <ul className="mt-3 grid gap-2.5 text-sm font-semibold text-zinc-800 sm:grid-cols-2">
            {article.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 bg-[#FF5500]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Editorial H2 Sections Paired with Inline Crawl-Indexed Studio Photo Plates */}
        <article className="space-y-10 rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xs sm:p-10">
          {article.sections.map((section, idx) => {
            const inlinePhoto = article.gallery[idx + 1];
            return (
              <section key={section.heading} className="space-y-4">
                <div className="flex items-center gap-2 font-mono text-[11px] font-extrabold uppercase tracking-wider text-[#FF5500]">
                  <span>SECTION 0{idx + 1}</span>
                  <span aria-hidden="true">·</span>
                  <span>VTGS TECHNICAL REPORT</span>
                </div>
                <h2 className="text-xl font-black tracking-tight text-zinc-950 sm:text-2xl">
                  {section.heading}
                </h2>
                <div className="space-y-3.5 text-sm leading-relaxed text-zinc-700 sm:text-base">
                  {section.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>{para}</p>
                  ))}
                </div>

                {inlinePhoto && (
                  <figure className="mt-5 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-950">
                    <img
                      src={inlinePhoto.url}
                      alt={inlinePhoto.alt}
                      width={1440}
                      height={900}
                      loading="lazy"
                      decoding="async"
                      className="aspect-16/10 w-full object-cover"
                    />
                    <figcaption className="flex flex-col gap-1 border-t border-zinc-800 bg-[#0F1218] px-4 py-3 text-xs text-zinc-300 sm:flex-row sm:items-center sm:justify-between">
                      <span>{inlinePhoto.caption}</span>
                      <span className="shrink-0 font-mono text-[10px] font-bold text-[#FF5500]">
                        {inlinePhoto.locationTag}
                      </span>
                    </figcaption>
                  </figure>
                )}
              </section>
            );
          })}

          {/* Internal SEO Links: Compliance Standards & Division Hub */}
          <div className="border-t border-zinc-200 pt-6">
            <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-zinc-500">
              RELATED COMPLIANCE STANDARDS &amp; PRODUCT DIVISIONS
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <Link
                href={`/categories/${catSlug}`}
                className="rounded-lg bg-zinc-950 px-3.5 py-2 font-mono text-xs font-bold text-white transition hover:bg-[#FF5500]"
              >
                {catMeta.label} Division →
              </Link>
              {relatedStandards.map((std) => (
                <Link
                  key={std.slug}
                  href={`/standards/${std.slug}`}
                  className="rounded-lg border border-zinc-300 bg-zinc-50 px-3.5 py-2 font-mono text-xs font-bold text-zinc-800 transition hover:border-[#FF5500] hover:text-[#FF5500]"
                >
                  {std.codeLabel} Compliance Hub →
                </Link>
              ))}
            </div>
          </div>
        </article>

        {/* Related Studio-Certified WORKX® SKUs (MOQ: 300pcs, Zero Price Exposure) */}
        {relatedProducts.length > 0 && (
          <section aria-labelledby="related-skus-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="font-mono text-xs font-extrabold uppercase tracking-widest text-[#FF5500]">
                  FEATURED STUDIO-CERTIFIED MODELS
                </p>
                <h2
                  id="related-skus-heading"
                  className="text-xl font-black uppercase tracking-tight text-zinc-950 sm:text-2xl"
                >
                  WORKX® SKUs Engineered Under This Program
                </h2>
              </div>
              <Link
                href={`/categories/${catSlug}`}
                className="font-mono text-xs font-bold text-zinc-700 hover:text-[#FF5500] hover:underline"
              >
                View All {catMeta.label} →
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {relatedProducts.map((product) => (
                <Link
                  key={product.sku}
                  href={`/products/${encodeURIComponent(product.sku)}`}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white p-4 shadow-2xs transition hover:-translate-y-0.5 hover:border-zinc-950 hover:shadow-lg"
                >
                  <div>
                    <div className="aspect-square w-full overflow-hidden rounded-lg bg-zinc-50 p-2">
                      <img
                        src={product.images[0].url}
                        alt={product.images[0].alt}
                        width={600}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                      />
                    </div>
                    <p className="mt-3 font-mono text-xs font-extrabold text-[#FF5500]">
                      {product.sku}
                    </p>
                    <h3 className="mt-1 line-clamp-2 text-sm font-black text-zinc-950 group-hover:text-[#FF5500]">
                      {product.name}
                    </h3>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-zinc-100 pt-2.5 font-mono text-[11px] font-bold text-zinc-700">
                    <span>
                      MOQ: {product.moq}
                      {formatUom(product.uom, product.moq)}
                    </span>
                    <span className="text-[#FF5500]">Spec &amp; PDF →</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Direct Factory B2B RFQ CTA */}
        <InsightRfqActionDock
          relatedSkus={article.relatedSkus}
          categoryLabel={catMeta.label}
          categorySlug={catSlug}
        />

        {/* Cross-Links to Other 5 Factory & Exhibition SEO Reports */}
        <section aria-labelledby="more-programs-heading" className="space-y-4 pt-2">
          <div className="flex items-center justify-between">
            <h2
              id="more-programs-heading"
              className="text-lg font-black uppercase tracking-tight text-zinc-950 sm:text-xl"
            >
              More VTGS Factory &amp; Trade Exhibition Programs
            </h2>
            <Link
              href="/insights"
              className="font-mono text-xs font-bold text-[#FF5500] hover:underline"
            >
              All 6 Programs →
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherArticles.map((other) => (
              <Link
                key={other.id}
                href={`/insights/${other.id}`}
                className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xs transition hover:border-zinc-950 hover:shadow-md"
              >
                <div className="aspect-16/10 w-full overflow-hidden bg-zinc-900">
                  <img
                    src={other.image}
                    alt={other.imageAlt}
                    width={720}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] font-extrabold uppercase text-[#FF5500]">
                    {other.programCode} · {other.gallery.length} PHOTOS
                  </p>
                  <h3 className="mt-1 line-clamp-2 text-sm font-black text-zinc-950 group-hover:text-[#FF5500]">
                    {other.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
