"use client";

import React, {memo, useCallback, useEffect, useMemo, useRef} from "react";
import dynamic from "next/dynamic";
// TODO(lift): the copy can't resolve @storyblok/react, so the editor-only storyblokEditable props are dropped
type SbBlokData = Record<string, unknown>;
import {CategoryTabBar} from "@/components/account/all-meals/CategoryTabBar";
import {MealCardRow} from "@/components/account/all-meals/MealCardRow";
import {type FilterSection, type MealCategory} from "@/app/[locale]/(account)/account/all-meals/types";
import {hasMiniCartRail, useImprovedUI} from "@/lib/scrollsHeaderAway";
import {useControl} from "@/lib/studio-controls";
import {MiniCartRail} from "@/components/byob/MiniCartRail";
import {TierRail} from "@/components/byob/TierRail";
import {ALL_MEALS_LIST, trackViewItemList} from "@/lib/analytics";
import {useTranslations} from "@/providers/TranslationsProvider";
import {formatPrice} from "@/lib/format";
import {marketCurrency, type Market} from "@/lib/market";
import {useAllMealsFilters} from "@/hooks/useAllMealsFilters";
import {useAllMealsTabs} from "@/hooks/useAllMealsTabs";
import {pricingScheme as oldPricingScheme} from "@/lib/shopify/order-pricing";
import type {ProductDisplayDetails} from "@/lib/shopify/bundles";
import {selectActiveDiscount, useWebCartStore} from "@/store/useWebCartStore";
import {useCartStore} from "@/store/useCartStore";

const FilterSortDrawer = dynamic(
    () => import("@/components/account/all-meals/FilterSortDrawer").then((m) => ({default: m.FilterSortDrawer})),
    {ssr: false}
);

function categoryDisplayTitle(category: MealCategory, blokMap: Map<string, SbBlokData>): string {
    const blok = blokMap.get(category.id);
    if (!blok) return category.label;
    const title = (blok as { title?: string }).title;
    if (typeof title === "string" && title.trim() !== "") return title;
    return category.label;
}

type Props = {
    categories: MealCategory[];
    filterSections: FilterSection[];
    categoryBloks?: SbBlokData[];
    cartMap: Map<string, number>;
    onQuantityChange: (id: string, qty: number, meta: { title: string; image: string, shopifyProductType: string, tags?: string[] }) => void;
    quantityDisabled?: boolean;
    market?: Market;
    discountPercentage?: number;
    milestoneDiscount?: number;
    isOneTime?: boolean;
    stickyTop?: string;
    renderBundleCategory?: (category: MealCategory) => React.ReactNode;
    // TODO(lift): prop — drawn under the search and category bar, above the first category (not in search results)
    beforeCategories?: React.ReactNode;
    pricingScheme?: string;
    productsById?: Map<string, ProductDisplayDetails>;
    isAccountComponent: boolean;
    quantityEligibleTag: string;
};

export const AllMealsClient = memo(function AllMealsClient({
                                                               categories,
                                                               filterSections,
                                                               categoryBloks,
                                                               cartMap,
                                                               onQuantityChange,
                                                               quantityDisabled,
                                                               market,
                                                               discountPercentage = 0,
                                                               milestoneDiscount = 0,
                                                               isOneTime = false,
                                                               stickyTop = "top-0",
                                                               renderBundleCategory,
                                                               beforeCategories,
                                                               pricingScheme,
                                                               productsById,
                                                               isAccountComponent,
                                                               quantityEligibleTag
                                                           }: Props) {
    const t = useTranslations();
    // TODO(lift): fake — the improved UI (every variant but "Current day") drops the category titles a step so the page title leads
    const improved = useImprovedUI();
    const variant = useControl("variant");
    const inPageRail = variant === "tier-bar-v2" || hasMiniCartRail(variant);
    const categoryTitleSize = improved ? "text-2xl font-regular" : "text-[28px] font-regular";
    const categoryCountClass = improved
        ? "text-[22px] font-regular text-light-text"
        : "flex text-[22px] items-center justify-center w-8 h-8 text-sm text-dark bg-light-grey rounded-full text-center";
    const quantityDiscountEligibility = useWebCartStore(s => s.quantityDiscountEligibility);
    const quantityDiscountPercentage = quantityDiscountEligibility.quantityDiscountRange?.discountPercentage || 0;
    const activeDiscount = useWebCartStore(selectActiveDiscount);
    const ncDiscountPercentage = activeDiscount?.percentage ?? 0;
    const accountQuantityDiscountEligibility = useCartStore(s => s.quantityDiscountEligibility);
    const accountQuantityDiscountPercentage = accountQuantityDiscountEligibility.quantityDiscountRange?.discountPercentage || 0;

    const computeMealPriceRC = useCallback(
        (formattedPrice: string | null, priceEur: number | null, isAddon = false): {
            price: string;
            strikethroughPrice?: string
        } => {
            const currency = market ? marketCurrency(market) : "EUR";
            const effectiveDiscount = isAddon ? 0 : milestoneDiscount;
            if (!market || (!discountPercentage && !effectiveDiscount) || priceEur === null) {
                return {price: formattedPrice ?? ""};
            }

            const afterMilestone = Math.max(0, priceEur - effectiveDiscount);
            const discounted = Math.max(0, afterMilestone * (1 - discountPercentage / 100));
            const hasCodeDiscount = discountPercentage > 0;
            return {
                price: formatPrice(discounted, currency),
                strikethroughPrice: formatPrice(hasCodeDiscount ? afterMilestone : priceEur, currency),
            };
        },
        [market, discountPercentage, milestoneDiscount],
    );

    const computeMealPrice = useCallback(
        (id: string, productPrice: number | null): {
            price: string;
            strikethroughPrice?: string
        } => {
            const currency = market ? marketCurrency(market) : "EUR";
            const product = productsById?.get(id);
            const eligibleForQuantityDiscount = product?.tags.includes(quantityEligibleTag);
            let discountedPrice: number = productPrice || 0;
            let price: number = productPrice || 0;
            const quantityDiscPercentage = isAccountComponent ? accountQuantityDiscountPercentage : quantityDiscountPercentage;
            if (eligibleForQuantityDiscount && quantityDiscPercentage > 0) {
                discountedPrice = discountedPrice * (1 - (quantityDiscPercentage / 100));
            }
            if (!isAccountComponent) {
                if (ncDiscountPercentage > 0) {
                    if (eligibleForQuantityDiscount) {
                        price *= (1 - (quantityDiscPercentage / 100));
                    }
                    discountedPrice *= (1 - (ncDiscountPercentage / 100));
                }
            }

            return {
                strikethroughPrice: discountedPrice !== price ? formatPrice(price || 0, currency) : "",
                price: formatPrice(discountedPrice || 0, currency),
            }
        },
        [market, productsById, quantityDiscountPercentage, ncDiscountPercentage, isAccountComponent, accountQuantityDiscountPercentage, quantityEligibleTag],
    );

    const categoryBlokMap = useMemo(
        () => new Map((categoryBloks ?? []).map((b) => [b._uid as string, b])),
        [categoryBloks],
    );

    const {
        filterOpen, draftFilters, query,
        inResultsMode, selectedFilterCount, draftProductCount,
        allMeals, filteredMeals, filteredMealsByCategory,
        openFilter, closeFilter, applyFilter, resetDraftFilters, toggleDraft, setQuery,
    } = useAllMealsFilters(categories);

    const {activeTab, scrollToSection} = useAllMealsTabs(categories, inResultsMode);

    const filteredByCatId = useMemo(() => {
        const m = new Map<string, typeof filteredMealsByCategory[number]["meals"]>();
        for (const f of filteredMealsByCategory) m.set(f.category.id, f.meals);
        return m;
    }, [filteredMealsByCategory]);

    const tabs = useMemo(
        () =>
            categories
                .filter((c) => c.meals.length > 0 || (c.bundleItems?.length ?? 0) > 0)
                .map((c) => ({
                    id: c.anchor ?? c.id,
                    label: categoryDisplayTitle(c, categoryBlokMap),
                    count: c.bundleItems?.length ?? c.meals.length,
                })),
        [categories, categoryBlokMap],
    );

    // Pre-compute prices for all meals once. Only invalidates when discount/market changes,
    // not on every cart interaction.
    const priceMapById = useMemo(
        () => new Map(allMeals.map((m) => [
            m.shopifyProductId,
            isAccountComponent && pricingScheme === oldPricingScheme ?
                computeMealPriceRC(m.price, m.priceEur, m.isAddon) :
                computeMealPrice(m.shopifyProductId || "", m.priceEur)
        ])),
        [allMeals, computeMealPrice, computeMealPriceRC, pricingScheme, isAccountComponent],
    );

    const listTracked = useRef<boolean>(false);
    useEffect(() => {
        if (listTracked.current || allMeals.length === 0) return;
        listTracked.current = true;
        trackViewItemList({
            id: ALL_MEALS_LIST.id,
            title: ALL_MEALS_LIST.name,
            products: allMeals.map((m, i) => ({
                sku: m.sku ?? m.shopifyProductId ?? undefined,
                id: m.shopifyProductId ?? undefined,
                variantId: m.shopifyVariantId,
                title: m.title,
                price: m.price ? parseFloat(m.price) : undefined,
                type: m.productType ?? undefined,
                variantTitle: m.variantTitle ?? undefined,
                index: i,
            })),
        });
    }, [allMeals]);

    return (
        <div className={`flex flex-col ${improved ? "gap-6 lg:gap-12" : "gap-2 lg:gap-8"} lg:py-0 py-2 select-none z-50`}>
            {/* Sticky tab bar */}
            <div className={`sticky ${stickyTop} z-10 ${improved ? "-mx-4 border-b border-dark/10 bg-white px-4 md:-mx-8 md:px-8" : "bg-white"}`}>
                <CategoryTabBar
                    tabs={tabs}
                    activeId={activeTab}
                    onSelect={scrollToSection}
                    onFilterOpen={openFilter}
                    selectedFilterCount={selectedFilterCount}
                    hideTabs={inResultsMode}
                    onSearchChange={setQuery}
                    mobileSearchOverlayContent={
                        query.trim() ? (
                            <div className="pb-6">
                                <div className="flex items-center gap-2 mb-2 lg:mb-4">
                                    <h2 className="text-[28px] font-regular text-dark">{t.allMeals.results}</h2>
                                    <span
                                        className="flex text-[22px] items-center justify-center w-8 h-8 text-sm text-dark bg-light-grey rounded-full text-center">
                    {filteredMeals.length}
                  </span>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
                                    {filteredMeals.map((meal, idx) => {
                                        const {
                                            price,
                                            strikethroughPrice
                                        } = priceMapById.get(meal.id) ?? {price: meal.price ?? ""};
                                        return (
                                            <MealCardRow
                                                key={`search:mobile:${meal.id}`}
                                                meal={meal}
                                                cartQty={meal.shopifyProductId ? (cartMap.get(meal.shopifyProductId) ?? 0) : 0}
                                                price={price}
                                                strikethroughPrice={strikethroughPrice}
                                                isOneTime={isOneTime}
                                                onQuantityChange={onQuantityChange}
                                                quantityDisabled={quantityDisabled}
                                                imagePriority={idx < 4}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        ) : null
                    }
                />
            </div>

            <FilterSortDrawer
                open={filterOpen}
                sections={filterSections}
                draftSelected={draftFilters}
                productCount={draftProductCount}
                onToggle={toggleDraft}
                onClose={closeFilter}
                onReset={resetDraftFilters}
                onApply={applyFilter}
            />

            {inResultsMode ? (
                <section>
                    <div className="flex items-center gap-2 mb-2 lg:mb-4">
                        <h2 className="text-[28px] font-regular text-dark">{t.allMeals.results}</h2>
                        <span
                            className="flex text-[22px] items-center justify-center w-8 h-8 text-sm text-dark bg-light-grey rounded-full text-center">
              {filteredMeals.length}
            </span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
                        {filteredMeals.map((meal, idx) => {
                            const {price, strikethroughPrice} = priceMapById.get(meal.id) ?? {price: meal.price ?? ""};
                            return (
                                <MealCardRow
                                    key={`results:${meal.id}`}
                                    meal={meal}
                                    cartQty={meal.shopifyProductId ? (cartMap.get(meal.shopifyProductId) ?? 0) : 0}
                                    price={price}
                                    strikethroughPrice={strikethroughPrice}
                                    isOneTime={isOneTime}
                                    onQuantityChange={onQuantityChange}
                                    quantityDisabled={quantityDisabled}
                                    imagePriority={idx < 4}
                                />
                            );
                        })}
                    </div>
                </section>
            ) : (
                // On "Your Benefits" and the mini cart at desktop width the rail shares one grid with the categories, so its top is the first category title's top
                <div className={inPageRail ? "lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] lg:gap-8" : ""}>
                  <div className="min-w-0">
                    {beforeCategories}
                    {categories.map((category, categoryIdx) => {
                        const blokProps = {};

                        if (category.bundleItems?.length) {
                            return (
                                <section
                                    key={category.id}
                                    id={category.anchor ?? category.id}
                                    className={`scroll-mt-16 ${improved ? "pb-8" : ""}`}
                                    {...blokProps}
                                >
                                    <div className="flex items-center gap-2 mb-2 lg:mb-4">
                                        <h2 className={`${categoryTitleSize} text-dark`}>
                                            {categoryDisplayTitle(category, categoryBlokMap)}
                                        </h2>
                                        <span
                                            className={categoryCountClass}>
                      {category.bundleItems.length}
                    </span>
                                    </div>
                                    {renderBundleCategory?.(category)}
                                </section>
                            );
                        }

                        const meals = filteredByCatId.get(category.id) ?? [];
                        if (meals.length === 0) return null;

                        return (
                            <section
                                key={category.id}
                                id={category.anchor ?? category.id}
                                className={`scroll-mt-16 ${improved ? "pb-8" : ""}`}
                                {...blokProps}
                            >
                                <div className="flex items-center gap-2 mb-2 lg:mb-4">
                                    <h2 className={`${categoryTitleSize} text-dark`}>
                                        {categoryDisplayTitle(category, categoryBlokMap)}
                                    </h2>
                                    <span
                                        className={categoryCountClass}>
                    {meals.length}
                  </span>
                                </div>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 lg:gap-4">
                                    {meals.map((meal, idx) => {
                                        const {
                                            price,
                                            strikethroughPrice
                                        } = priceMapById.get(meal.shopifyProductId) ?? {price: meal.price ?? ""};
                                        return (
                                            <MealCardRow
                                                key={`${category.id}:${meal.id}`}
                                                meal={meal}
                                                cartQty={meal.shopifyProductId ? (cartMap.get(meal.shopifyProductId) ?? 0) : 0}
                                                price={price}
                                                strikethroughPrice={strikethroughPrice}
                                                isOneTime={isOneTime}
                                                onQuantityChange={onQuantityChange}
                                                quantityDisabled={quantityDisabled}
                                                imagePriority={categoryIdx === 0 && idx < 4}
                                            />
                                        );
                                    })}
                                </div>
                            </section>
                        );
                    })}
                  </div>
                  {inPageRail ? (variant === "tier-bar-v2" ? <TierRail /> : <MiniCartRail />) : null}
                </div>
            )}
        </div>
    );
});
