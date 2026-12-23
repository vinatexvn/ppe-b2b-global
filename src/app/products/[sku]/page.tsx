import { ProductDetailContent } from "@/components/product-detail-view";
import { CATALOGUE, findSku } from "@/data/ppe-schema";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface ProductPageProps {
  readonly params: Promise<{ sku: string }>;
}

export function generateStaticParams(): { sku: string }[] {
  return CATALOGUE.map((item) => ({ sku: item.sku }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { sku } = await params;
  const product = findSku(decodeURIComponent(sku));
  if (!product) {
    return { title: "Product Not Found – WORKX® B2B PPE" };
  }
  return {
    title: `${product.name} (${product.sku}) – WORKX® B2B PPE`,
    description: product.description,
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { sku } = await params;
  const product = findSku(decodeURIComponent(sku));
  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <ProductDetailContent product={product} />
      </div>
    </main>
  );
}
