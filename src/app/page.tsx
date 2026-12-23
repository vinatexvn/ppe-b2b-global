import { StorefrontCatalogue } from "@/components/storefront-catalogue";
import { CATALOGUE } from "@/data/ppe-schema";

export default function HomePage() {
  return (
    <main>
      <StorefrontCatalogue catalogue={CATALOGUE} />
    </main>
  );
}
