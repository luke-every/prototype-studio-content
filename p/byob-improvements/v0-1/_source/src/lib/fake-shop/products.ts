// SAMPLE: what Shopify would say of each item a meal links in the German shop, so production's transformProduct can pick
// the new customer's one and price it. Title, handle, SKU and picture are the item's own (from Storyblok); the price is a
// placeholder. TODO(lift): production reads these from Shopify (fetchProductDisplayDetails).
import { getMarketShopifyPlugin, type SbProductStory } from "@/app/[locale]/(account)/account/all-meals/data";
import type { ProductDisplayDetails } from "@/lib/shopify/bundles";
import type { SbBlok, SbStory } from "@/lib/storyblok/types";
import pricingSchemeTags from "@/lib/fake-account/storyblok/pricing-scheme-tags.json";
import { MARKET } from "./market";

/** SAMPLE: the price of one meal. */
const PRICE = "6.49";

type Item = { id: string; name?: string; image?: string; handle?: string; sku?: string };

export function sampleShopifyDetails(rels: SbStory<SbBlok>[]): Map<string, ProductDisplayDetails> {
  const details = new Map<string, ProductDisplayDetails>();
  for (const rel of rels as SbProductStory[]) {
    if (rel.content?.component !== "product") continue;
    for (const item of (getMarketShopifyPlugin(rel.content, MARKET)?.items ?? []) as Item[]) {
      details.set(item.id, {
        id: item.id, title: item.name ?? rel.name, handle: item.handle ?? rel.slug, image: item.image ?? null, description: null,
        productType: "meal", tags: [pricingSchemeTags.nc, pricingSchemeTags.quantityEligible], price: PRICE, compareAtPrice: null,
        sku: item.sku ?? null, variantTitle: null, weight: null, weightUnit: null, currencyCode: "EUR", storyblokSlug: rel.slug,
      } as ProductDisplayDetails);
    }
  }
  return details;
}
