// The website's All Meals page (/collections/all-products), where a new customer builds a box meal by meal: the filter bar,
// Our Bestsellers, then every category, each meal added with +/−, into the cart. Production builds it on the server from
// the `collections/all-products` story (GlobalAllMeals, the `global_all_meals` block); here the story and its meals are
// read from the public Storyblok CDN when the prototype is built, and turned into categories by production's own code
// (transformProduct, fetchAllMealsFilters). What renders them, AllMealsWebCartWrapper and everything in it, is
// production's own, unchanged; adding a meal goes to the cart stand-in (lib/fake-shop/cart.ts).
//
// Left out: the "Our Bundles" category (production builds it from bundle stories and Shopify), star ratings (Reviews.io).
import { AllMealsWebCartWrapper } from "@/components/website/all-products/AllMealsWebCartWrapper";
import { TierDropConfirm } from "@/components/byob/TierDropConfirm";
import { MiniCartLayout } from "@/components/byob/MiniCartLayout";
import {
  fetchAllMealsFilters,
  isResolvedProductStory,
  transformProduct,
  type Meal,
  type MealCategory,
  type SbAllMealsCategoryBlok,
  type SbProductStory,
} from "@/app/[locale]/(account)/account/all-meals/data";
import { bloksForMarket } from "@/lib/storyblok/market-bloks";
import type { SbBlok } from "@/lib/storyblok/types";
import { storyWithRels } from "@/lib/fake-account/storyblok-cdn";
import { MARKET } from "@/lib/fake-shop/market";
import { sampleShopifyDetails } from "@/lib/fake-shop/products";
import { ShopCatalogue } from "@/lib/fake-shop/ShopRuntime";
import pricingSchemeTags from "@/lib/fake-account/storyblok/pricing-scheme-tags.json";

/** The page's categories that hold add-ons, not meals (their anchors in Storyblok). */
const ADDON_CATEGORIES: string[] = ["breakfast", "sweet-snacks", "toppings", "merch"];

type SbGlobalAllMealsBlok = SbBlok & { component: "global_all_meals"; categories?: (SbAllMealsCategoryBlok | SbBlok)[] };

export default async function AllProductsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const { story, rels } = await storyWithRels<SbBlok & { body?: SbBlok[] }>("collections/all-products", locale, { resolveRelations: "all_meals_category.products" });
  const blok = (story.content.body ?? []).find((one): one is SbGlobalAllMealsBlok => one.component === "global_all_meals");
  const { filterSections, tagLookup, labelTextLookup, stockLabelTextLookup, currencyCode } = await fetchAllMealsFilters(locale);
  const productsById = sampleShopifyDetails(rels);

  // As GlobalAllMeals: this market's meal categories, each meal as a new customer sees it (the new-customer pricing scheme).
  const categories: MealCategory[] = bloksForMarket(blok?.categories, MARKET)
    .filter((cat): cat is SbAllMealsCategoryBlok => cat.component === "all_meals_category")
    .map((cat) => ({
      id: cat._uid,
      anchor: cat.id || undefined,
      label: cat.title,
      meals: (cat.products ?? [])
        .filter((ref): ref is SbProductStory => isResolvedProductStory(ref))
        .map((product) => transformProduct(product, tagLookup, MARKET, currencyCode, productsById, pricingSchemeTags.nc, labelTextLookup, stockLabelTextLookup, false))
        .filter((meal): meal is Meal => meal !== null),
    }))
    .filter((cat) => cat.meals.length > 0);

  const meals = new Map(categories.flatMap((cat) => cat.meals).filter((meal) => meal.shopifyProductId).map((meal) => [meal.shopifyProductId!, meal]));
  // TODO(lift): fake — production types each product in Shopify ("add-on" or by weight). Here a product is an add-on when it sits only in the categories of breakfast, snacks, toppings and merch
  const inMealCategory = new Set(categories.filter((cat) => !ADDON_CATEGORIES.includes(cat.anchor ?? "")).flatMap((cat) => cat.meals.map((meal) => meal.shopifyProductId)));
  const products = [...meals.values()].map((meal) => ({
    productId: meal.shopifyProductId!,
    variantId: meal.shopifyVariantId ?? null,
    sku: meal.sku,
    handle: meal.handle,
    title: meal.title,
    imageUrl: meal.image || null,
    price: meal.priceEur ?? Number(productsById.get(meal.shopifyProductId!)?.price ?? 0),
    productType: inMealCategory.has(meal.shopifyProductId!) ? meal.productType : "add-on",
  }));

  return (
    <div className="px-4 md:px-8 py-2 lg:py-6">
      <ShopCatalogue products={products} />
      <TierDropConfirm />
      <MiniCartLayout>
        <AllMealsWebCartWrapper
          categories={categories}
          filterSections={filterSections}
          market={MARKET}
          pricingScheme={pricingSchemeTags.nc}
          productsById={productsById}
          quantityEligibleTag={pricingSchemeTags.quantityEligible}
        />
      </MiniCartLayout>
    </div>
  );
}
