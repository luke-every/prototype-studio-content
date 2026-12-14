// PROTOTYPE SHIM: not the production file. Same export as every-website's lib/shopify/admin-client.ts, so callers lift
// back unchanged; swap the real one in when the code moves into the app.
//
// A prototype has no Shopify store, so the Admin API is never asked. A query for products by id (`ids`) is answered with
// a SAMPLE product for each: names and pictures come from Storyblok anyway, so this only gives the meal a placeholder
// price and a variant, which production needs to show it at all. A bundle has no components here, so bundle cards fall
// back to the meal count and price per meal in their Storyblok story. Any other query finds nothing (no nodes).
import { ok, type Result } from "@/lib/result";
import pricingSchemeTags from "@/lib/fake-account/storyblok/pricing-scheme-tags.json";

const sampleProduct = (id: string) => ({
  id,
  title: "Sample meal",
  handle: "",
  featuredImage: null,
  description: "",
  productType: "meal",
  tags: [pricingSchemeTags.rc, pricingSchemeTags.quantityEligible],
  storyblokSlug: null,
  source: null,
  components: null,
  freeGiftsMultiple: null,
  variants: {
    nodes: [
      {
        id: `${id}-variant`,
        title: "Default",
        price: "6.49",
        compareAtPrice: null,
        sku: null,
        inventoryItem: { measurement: { weight: { value: 400, unit: "GRAMS" } } },
      },
    ],
  },
});

export async function shopifyAdminQuery<T>(
  _query: string,
  variables?: Record<string, unknown>,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _opts?: { revalidate?: number },
): Promise<Result<T>> {
  const ids = Array.isArray(variables?.ids) ? (variables.ids as string[]) : [];
  return ok({ nodes: ids.map(sampleProduct), shop: { currencyCode: "EUR" } } as T);
}
