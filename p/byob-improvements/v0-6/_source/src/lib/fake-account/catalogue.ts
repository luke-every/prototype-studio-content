// The products the fake customer's box and the upsell pool are made of: real Storyblok product stories (titles, Shopify
// product GIDs, handles, photos, weights), snapshotted by scripts/snapshot-storyblok.mjs. What Storyblok doesn't hold
// (Shopify's price, product type, shipping weight and tags) is SAMPLE below. TODO(lift): production reads them from Shopify.
import type { BundleComponentProduct, CartProduct } from "@/lib/shopify/bundles";
import type { Market } from "@/lib/market";
import pricingSchemeTags from "./storyblok/pricing-scheme-tags.json";
import stories from "./storyblok/products.json";

export const MARKET: Market = "dev";

type ShopifyItem = { id: string; name: string; image?: string; handle?: string };
export type ProductStory = {
  uuid: string;
  slug: string;
  name: string;
  content: Partial<Record<`shopify_product_${Market}`, { items: ShopifyItem[] }>> & {
    image?: { filename?: string; alt?: string } | null;
    label?: string;
    label_background?: string;
    short_description?: string;
    product_weight?: string;
    serving?: string;
  };
};

export const PRODUCT_STORIES = stories as ProductStory[];

/** SAMPLE: Shopify's side of each product. A product not listed is priced and typed as an add-on. */
const SAMPLE_SHOPIFY: Record<string, { price: string; productType: string; weightGrams: number }> = {
  "creamy-fricassee": { price: "9.49", productType: "Meal", weightGrams: 1000 },
  "lemon-zucchini-gnocchi": { price: "9.49", productType: "Meal", weightGrams: 1000 },
  "sesame-fried-rice": { price: "8.99", productType: "Meal", weightGrams: 1000 },
  "creamy-paprika-pasta": { price: "9.49", productType: "Meal", weightGrams: 1000 },
  "red-pesto-gnocchi": { price: "8.99", productType: "Meal", weightGrams: 1000 },
  "lemongrass-thai-ragout": { price: "9.49", productType: "Meal", weightGrams: 1000 },
};
const SAMPLE_ADDON = { price: "3.95", productType: "add-on", weightGrams: 250 };

export type CatalogueProduct = BundleComponentProduct & { slug: string; storyblokImage: string | null; storyWeight: string | null; serving: string | null };

function toProduct(story: ProductStory): CatalogueProduct | null {
  const item = story.content[`shopify_product_${MARKET}`]?.items?.[0];
  if (!item?.id) return null;
  const shopify = SAMPLE_SHOPIFY[story.slug] ?? SAMPLE_ADDON;
  const isMeal = shopify.productType !== "add-on";
  return {
    id: item.id,
    slug: story.slug,
    title: item.name || story.name,
    handle: item.handle ?? story.slug,
    image: item.image ?? story.content.image?.filename ?? null,
    storyblokImage: story.content.image?.filename || null,
    price: shopify.price,
    compareAtPrice: null,
    productType: shopify.productType,
    weightGrams: shopify.weightGrams,
    // SAMPLE: meals carry the returning-customer pricing tag and the quantity-discount tag.
    tags: isMeal ? [pricingSchemeTags.rc, pricingSchemeTags.quantityEligible] : [pricingSchemeTags.rc],
    storyWeight: story.content.product_weight ?? null,
    serving: story.content.serving ?? null,
  };
}

export const CATALOGUE: CatalogueProduct[] = PRODUCT_STORIES.map(toProduct).filter((p): p is CatalogueProduct => p !== null);
const BY_ID = new Map(CATALOGUE.map((p) => [p.id, p]));
const BY_SLUG = new Map(CATALOGUE.map((p) => [p.slug, p]));
const BY_HANDLE = new Map(CATALOGUE.map((p) => [p.handle, p]));

export const productById = (id: string) => BY_ID.get(id);
export const productByHandle = (handle: string) => BY_HANDLE.get(handle);
export function productBySlug(slug: string): CatalogueProduct {
  const product = BY_SLUG.get(slug);
  if (!product) throw new Error(`${slug} is not in the snapshot: add it to scripts/snapshot-storyblok.mjs`);
  return product;
}

export function cartProduct(product: CatalogueProduct): CartProduct {
  return { id: product.id, tags: product.tags, productType: product.productType, price: product.price };
}
