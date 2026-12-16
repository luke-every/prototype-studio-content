"use client";
// SAMPLE: the website's Shopify cart, answered in the browser (through the account kit's stand-in API, fake-account/api.ts),
// so production's cart code runs unchanged: adding meals on the page (useWebCartQuantity), the cart drawer (CartDrawerV2)
// and its quantities, and checkout. The cart is kept in this browser across reloads, as Shopify's is.
// TODO(lift): production's routes are app/api/shopify/cart/* (Shopify's Storefront API).
import { registerRoutes, type Reply, type Req } from "@/lib/fake-account/api";
import type { CartLine } from "@/lib/shopify/cart";

/** What a cart line needs to know of a meal: given by the page (ShopCatalogue), from the same meals it shows. */
export type ShopProduct = { productId: string; variantId: string | null; sku: string | null; handle: string | null; title: string; imageUrl: string | null; price: number; productType: string | null };

const catalogue = new Map<string, ShopProduct>();
export function setCatalogue(products: ShopProduct[]) {
  for (const product of products) catalogue.set(product.productId, product);
}
/** True for a product Shopify types "add-on" (not a meal), so the box can count it apart. */
export const isAddonProduct = (productId: string | null): boolean => (productId ? catalogue.get(productId)?.productType === "add-on" : false);
/** A meal's picture, from the same meals the page shows: what flies into the box the moment it is tapped, before the cart answers. */
export const catalogueImage = (productId: string): string | null => catalogue.get(productId)?.imageUrl ?? null;

const KEY = "byob.cart";
const CART_ID = "gid://shopify/Cart/prototype";
type Kept = { productId: string; quantity: number; isOneTime: boolean };

function read(): Kept[] {
  try {
    const kept = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(kept) ? kept : [];
  } catch {
    return [];
  }
}
const write = (lines: Kept[]) => window.localStorage.setItem(KEY, JSON.stringify(lines.filter((line) => line.quantity > 0)));
const lineId = (productId: string) => `gid://shopify/CartLine/${productId.split("/").pop()}`;

/** The cart as Shopify's routes answer it: its lines priced, and where checkout is. */
function cart(locale: string): Reply {
  const kept = read();
  const lines: CartLine[] = kept.map((line) => {
    const product = catalogue.get(line.productId);
    const price = product?.price ?? 0;
    return {
      id: lineId(line.productId),
      productId: line.productId,
      variantId: product?.variantId ?? null,
      sku: product?.sku ?? null,
      handle: product?.handle ?? null,
      title: product?.title ?? "Meal",
      imageUrl: product?.imageUrl ?? null,
      quantity: line.quantity,
      unitPrice: price.toFixed(2),
      totalAmount: (price * line.quantity).toFixed(2),
      cartTotalAmount: null,
      currencyCode: "EUR",
      compareAtAmount: null,
      isOneTime: line.isOneTime,
      isGiftCard: false,
    };
  });
  const total = lines.reduce((sum, line) => sum + Number(line.totalAmount), 0).toFixed(2);
  for (const line of lines) line.cartTotalAmount = total;
  return { json: { cartId: CART_ID, checkoutUrl: checkoutUrl(locale), lines, discountCodes: [] } };
}

/** Checkout is the prototype's own page: Shopify's checkout isn't part of it. */
const checkoutUrl = (locale: string) => `${window.location.origin}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${locale || "de"}/checkout`;
const localeOf = (req: Req) => String(req.body.locale ?? req.url.searchParams.get("locale") ?? "de");

function add({ body, ...req }: Req): Reply {
  const kept = read();
  const isOneTime = body.isOneTime === true;
  for (const { productId, quantity } of (body.lines ?? []) as { productId: string; quantity: number }[]) {
    const there = kept.find((line) => line.productId === productId && line.isOneTime === isOneTime);
    if (there) there.quantity += quantity;
    else kept.push({ productId, quantity, isOneTime });
  }
  write(kept);
  return cart(localeOf({ body, ...req }));
}

function update(req: Req): Reply {
  const kept = read();
  const changes = (req.body.lines as { lineId: string; quantity: number }[] | undefined) ?? [{ lineId: String(req.body.lineId), quantity: Number(req.body.quantity) }];
  for (const { lineId: id, quantity } of changes) {
    const there = kept.find((line) => lineId(line.productId) === id);
    if (there) there.quantity = quantity;
  }
  write(kept);
  return cart(localeOf(req));
}

registerRoutes({
  "POST /api/shopify/cart/create": add,
  "POST /api/shopify/cart/lines": add,
  "PATCH /api/shopify/cart/lines": update,
  "GET /api/shopify/cart": (req) => cart(localeOf(req)),
  "POST /api/shopify/cart/checkout": (req) => ({ json: { checkoutUrl: checkoutUrl(localeOf(req)) } }),
  "POST /api/shopify/cart/attributes": () => ({ json: { ok: true } }),
  // Every code is good: there are no real ones to check.
  "GET /api/shopify/discount/validate": () => ({ json: { active: true, expired: false } }),
  // What the drawer asks of each line: meals here are meals, not bundles or add-ons.
  "POST /api/subscription/expand-bundles": ({ body }) => ({
    json: {
      bundleProductIds: [],
      bundleMealsByBundleId: {},
      freeGiftMealsByBundleId: {},
      standaloneProductMeta: Object.fromEntries(((body.productIds ?? []) as string[]).map((id) => [id, { isAddon: false }])),
    },
  }),
  "POST /api/shopify/product-handles": ({ body }) => {
    const ids = (body.productIds ?? []) as string[];
    const of = (pick: (product: ShopProduct) => string | null) => Object.fromEntries(ids.flatMap((id) => { const value = catalogue.get(id) && pick(catalogue.get(id)!); return value ? [[id, value]] : []; }));
    return { json: { handles: of((product) => product.handle), productTypes: of((product) => product.productType), weightGrams: {} } };
  },
  "POST /api/storyblok/meal-weights": () => ({ json: { weightByHandle: {}, servingByHandle: {} } }),
});
