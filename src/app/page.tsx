import { CatalogueItemListJsonLd } from "@/components/product-json-ld";
import { StorefrontCatalogue } from "@/components/storefront-catalogue";
import { CATALOGUE } from "@/data/ppe-schema";

export default function HomePage() {
  return (
    <main>
      <CatalogueItemListJsonLd catalogue={CATALOGUE} />
      <StorefrontCatalogue catalogue={CATALOGUE} />
    </main>
  );
}
