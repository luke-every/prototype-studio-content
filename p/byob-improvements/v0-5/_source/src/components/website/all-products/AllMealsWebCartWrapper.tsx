"use client";

import { useMemo, useCallback } from "react";
import { useControl } from "@/lib/studio-controls";
import { useHeaderScrolls } from "@/lib/scrollsHeaderAway";
import { useWebCartQuantity } from "@/hooks/useWebCartQuantity";
import { useWebCartStore, selectActiveDiscount } from "@/store/useWebCartStore";
import { AllMealsClient } from "@/components/account/all-meals/AllMealsClient";
import { TierBar } from "@/components/byob/TierBar";
import { TierBarV2 } from "@/components/byob/TierBarV2";
import { TierBenefitsOptions } from "@/components/byob/TierBenefitsOptions";
import { DiscoverBundleClient } from "@/components/website/all-products/DiscoverBundleClient";
import type { MealCategory, FilterSection } from "@/app/[locale]/(account)/account/all-meals/types";
import { mealDiscountPerItem, computeCartMealCounts, MEAL_MILESTONES } from "@/lib/shopify/order-pricing";
import type { Market } from "@/lib/market";
import { trackAddToCart } from "@/lib/analytics";
import type { ProductDisplayDetails } from "@/lib/shopify/bundles";

/**
 * Extends production's AllMealsWebCartWrapper (copied, one prop changed): on the "Sticky card, header scrolls away"
 * variant the site header leaves with the page, so the sticky category bar sticks at the very top (`top-0`, not 70px).
 * With Improved UI on (category pills), the wrapper is `contents` so CategoryTabBar can stick just its pill row and let search scroll away.
 * On the "Benefits card exploration" variant it draws only the benefit cards, not the box page.
 */
type Props = {
  categories: MealCategory[];
  filterSections: FilterSection[];
  market: Market;
  isOneTime?: boolean;
  pricingScheme: string;
  productsById: Map<string, ProductDisplayDetails>;
  quantityEligibleTag: string;
};

export function AllMealsWebCartWrapper({
  categories,
  filterSections,
  market,
  isOneTime = false,
  pricingScheme,
  productsById,
  quantityEligibleTag,
}: Props) {
  const pills = useControl("improvedUI") === "on";
  const cardsOnly = useControl("variant") === "benefit-cards";
  const headerScrolls = useHeaderScrolls();
  const mealByProductId = useMemo(() => {
    const map = new Map(
      categories.flatMap((c) => c.meals).filter((m) => m.shopifyProductId).map((m) => [m.shopifyProductId!, m])
    );
    return map;
  }, [categories]);

  const onAdded = useCallback((productIds: string[]) => {
    const products = productIds.map((id) => {
      const meal = mealByProductId.get(id);
      if (meal) {
        return { id, variantId: meal.shopifyVariantId, sku: meal.sku ?? id, title: meal.title, price: meal.priceEur ?? undefined, type: meal.productType ?? undefined };
      }
      // An item the listed meals do not name, as a meal's other pricing-scheme item: its Shopify
      // details still give the variant, so the add carries a variant_id like every other (ACQ-74)
      const details = productsById.get(id);
      return {
        id,
        variantId: details?.variantId,
        sku: details?.sku || id,
        title: details?.title,
        price: details?.price ? parseFloat(details.price) : undefined,
        type: details?.productType || undefined,
      };
    });
    trackAddToCart(products);
  }, [mealByProductId, productsById]);

  const { cartMap, onQuantityChange: webOnQuantityChange } = useWebCartQuantity({ onAdded, isOneTime });

  const onQuantityChange = useCallback(
    (id: string, qty: number) => webOnQuantityChange(id, qty),
    [webOnQuantityChange],
  );

  const selectedMilestone = useWebCartStore((s) => s.selectedMilestone);
  const lines = useWebCartStore((s) => s.lines);
  const bundleMealCounts = useWebCartStore((s) => s.bundleMealCounts);
  const rawDiscountPercentage = useWebCartStore((s) => selectActiveDiscount(s)?.percentage ?? 0);
  const discountPercentage = isOneTime ? 0 : rawDiscountPercentage;

  const { hasBundles, totalActualMeals, displayedMilestone } = useMemo(() => {
    const { bundleMeals, standaloneMeals, hasBundles: hasBundle } = computeCartMealCounts(lines, bundleMealCounts);
    // When bundles are present, only bundle meals count toward the discount tier.
    // Standalone add-ons next to a bundle must not inflate the count.
    const totalMealCount = hasBundle ? bundleMeals : standaloneMeals;
    const lastReached = [...MEAL_MILESTONES].reverse().find((m) => m <= totalMealCount) ?? MEAL_MILESTONES[0];
    return {
      hasBundles: hasBundle,
      totalActualMeals: totalMealCount,
      displayedMilestone: selectedMilestone ?? lastReached,
    };
  }, [lines, bundleMealCounts, selectedMilestone]);

  const rawMilestoneDiscount = useMemo(
    () => mealDiscountPerItem(hasBundles ? totalActualMeals : displayedMilestone, market),
    [hasBundles, totalActualMeals, displayedMilestone, market],
  );
  const milestoneDiscount = rawMilestoneDiscount;

  // The "Benefits card exploration" variant is only the cards, one under the other, with none of the box page around them
  if (cardsOnly) return <TierBenefitsOptions />;

  return (
    <AllMealsClient
      categories={categories}
      filterSections={filterSections}
      cartMap={cartMap}
      onQuantityChange={onQuantityChange}
      quantityDisabled={false}
      market={market}
      discountPercentage={discountPercentage}
      milestoneDiscount={milestoneDiscount}
      isOneTime={isOneTime}
      stickyTop={pills ? "contents" : !headerScrolls ? "top-[70px]" : "top-0"}
      beforeCategories={<><TierBar /><TierBarV2 /></>}
      renderBundleCategory={(category) =>
        category.bundleItems ? <DiscoverBundleClient bundles={category.bundleItems} /> : null
      }
      pricingScheme={pricingScheme}
      productsById={productsById}
      isAccountComponent={false}
      quantityEligibleTag={quantityEligibleTag}
    />
  );
}
