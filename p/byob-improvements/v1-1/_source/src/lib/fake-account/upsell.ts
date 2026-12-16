// The upsell pool My plan's server page builds (page.tsx in production), from the snapshotted account layout instead of
// Storyblok and Shopify. Same rules: the market's cart_upsell products, shown to this customer's audience, never a sold
// out one. TODO(lift): the redesign also refills from All Meals (loadUpsellCatalogue); here the pool is the layout's alone.
import { resolveMealLabel } from "@/app/[locale]/(account)/account/all-meals/labelLookup";
import { upsellCandidates } from "@/components/account/my-plan/upsell/selectVisibleUpsells";
import type { UpsellProduct } from "@/components/account/my-plan/redesign/UpsellList";
import { isVisibleForAudience } from "@/lib/audience";
import { isPurchasable, resolveStockStatus } from "@/lib/meals/stockStatus";
import type { SbAccountLayoutContent } from "@/lib/storyblok/types";
import { MARKET, productById, type ProductStory } from "./catalogue";

export function upsellPool(layout: SbAccountLayoutContent, isRecurringCustomer: boolean): UpsellProduct[] {
  const entry = layout.cart?.[0]?.upsell?.find((u) => u.market.toLowerCase() === MARKET);
  const stories = ((entry?.products ?? []) as unknown[]).filter((p): p is ProductStory => typeof p === "object" && p !== null);
  const shown = stories.flatMap((story) => {
    const gid = story.content[`shopify_product_${MARKET}`]?.items?.[0]?.id;
    const product = gid ? productById(gid) : undefined;
    if (!product || !isVisibleForAudience(product.tags, isRecurringCustomer)) return [];
    const upsell: UpsellProduct = {
      ...product,
      label: resolveMealLabel(story.content.label, story.content.label_background, new Map()),
      description: story.content.short_description?.trim() || null,
    };
    return [{ upsell, soldOut: !isPurchasable(resolveStockStatus(story.content, MARKET)) }];
  });
  const soldOutIds = new Set(shown.filter((s) => s.soldOut).map((s) => s.upsell.id));
  return upsellCandidates<UpsellProduct>(shown.map((s) => s.upsell), [], soldOutIds);
}
