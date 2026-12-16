// PROTOTYPE SHIM: stands in for the website's own /api routes, which a static prototype doesn't have. It wraps
// window.fetch, so production's hooks run unchanged: each route is answered from the fake customer (customer.ts) and
// the product snapshot (catalogue.ts), and the actions change the customer in memory, the way Eversubs and Shopify
// would, so the page updates as on the real site. Anything not answered gets a 501 and a console warning.
//
// Answered here: what the whole account area reads and every page can change (the subscription, the customer, their
// latest order, the products in the box, the delivery date and calendar, pause / reactivate, the address, SMS, the
// language). A page's own routes live beside the page (app/[locale]/account/<page>/stand-in.tsx) and are added with
// registerRoutes(), so leaving a page out leaves its routes out too.
//
// State lives for the page load, and is made again when the studio's switches change (switches.ts).
import type { ProductDisplayDetails } from "@/lib/shopify/bundles";
import type { DeliveryBillingDatePair, SubscriptionContractFull, SubscriptionResponse } from "@/lib/eversubs/types";
import type { ShopifyCustomer } from "@/lib/shopify/customer";
import { ORDER_ATTR_DELIVERY_DATE } from "@/lib/shopify/order-utils";
import { cartProduct, productByHandle, productById } from "./catalogue";
import { contractLine, eligibleDates, initialAccount, type FakeAccount } from "./customer";
import { readSwitches } from "./switches";
import type { MealDetailApiResponse } from "@/lib/meals/meal-detail";
import { STORYBLOK_TOKEN } from "@/lib/storyblok-products";

export type Req = { method: string; url: URL; body: Record<string, unknown> };
export type Reply = { status?: number; json: unknown };
/** Most answer at once; one that reads Storyblok (the meal modal's /api/product) answers when it has. */
export type Handler = (req: Req) => Reply | Promise<Reply>;
/** Keyed "METHOD /api/path". */
export type Routes = Record<string, Handler>;

let state: FakeAccount | null = null;

/** The customer as the switches say, kept between requests; made again from scratch when a switch has changed. */
export function account(): FakeAccount {
  const switches = readSwitches();
  if (!state || JSON.stringify(state.switches) !== JSON.stringify(switches)) state = initialAccount(switches);
  return state;
}

export const fail = (status: number, error: string, code = "VALIDATION"): Reply => ({ status, json: { error, code } });
export const noSubscription = (): Reply => fail(404, "No subscription found", "NOT_FOUND");

/** Every change is a new revision, as Eversubs makes it, so the hooks keyed on revision_id refresh. Needs a contract. */
export function change(patch: Partial<SubscriptionContractFull>): SubscriptionResponse {
  const before = account().contract;
  if (!before) throw new Error("change() needs a subscription: answer noSubscription() first");
  const contract = { ...before, ...patch, revision_id: before.revision_id + 1, updated_at: new Date().toISOString() };
  account().contract = contract;
  return { subscription: contract };
}

export function changeCustomer(patch: Partial<ShopifyCustomer>): ShopifyCustomer {
  const now = account();
  now.customer = { ...now.customer, ...patch };
  return now.customer;
}

/** Moves the next box to a delivery in the calendar: its billing date, and the delivery day paired with it. */
export function moveTo(pair: DeliveryBillingDatePair): SubscriptionResponse {
  const attributes = (account().contract?.custom_attributes ?? []).filter((a) => a.key !== ORDER_ATTR_DELIVERY_DATE);
  return change({
    next_billing_date: pair.corresponding_billing_date,
    custom_attributes: [...attributes, { key: ORDER_ATTR_DELIVERY_DATE, value: pair.delivery_date }],
  });
}

/** The calendar's delivery after the one the contract is on now: a skip. */
export function pairAfterNext(): DeliveryBillingDatePair | undefined {
  const dates = eligibleDates();
  const at = dates.findIndex((d) => d.corresponding_billing_date === account().contract?.next_billing_date);
  return dates[at + 1];
}

const ids = (body: Record<string, unknown>): string[] =>
  Array.isArray(body.productIds) ? body.productIds.filter((id): id is string => typeof id === "string") : [];
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");

/** The customer's subscription, as /api/eversubs/subscription answers it: also handed to the account layout as it is drawn, so it starts with it. */
export function subscriptionNow() {
  const { contract } = account();
  return { data: contract, hasSubscription: contract !== null };
}

/**
 * The meal modal's data (GET /api/product), on every account page that opens one. Production builds it on its server from
 * Storyblok and Shopify; here the meal's story is read from the public Storyblok CDN in the browser, as the meals kit
 * does for the PDP. No Shopify, so the modal shows no price of its own, and nothing is sold out.
 */
/**
 * The Shopify item the modal was opened for (`id`), as production's route adds it: the modal's + is drawn only when there is
 * one. Its name, handle, SKU and picture are the item's own in the meal's story; no price (the modal shows the one the card
 * passed it). None when the modal is opened without an id.
 */
function productOf(story: MealDetailApiResponse["story"], id: string | null): MealDetailApiResponse["product"] {
  if (!id) return undefined;
  type Item = { id?: string; name?: string; handle?: string; sku?: string; image?: string };
  const content = (story.content ?? {}) as Record<string, unknown>;
  const items = Object.entries(content).flatMap(([key, value]) => (key.startsWith("shopify_product") ? ((value as { items?: Item[] } | null)?.items ?? []) : []));
  const item = items.find((each) => each.id === id);
  return {
    id, title: item?.name ?? story.name, handle: item?.handle ?? story.slug, image: item?.image ?? null, description: null, productType: "meal", tags: [],
    price: null, compareAtPrice: null, sku: item?.sku ?? null, variantId: null, variantTitle: null, weight: null, weightUnit: null, currencyCode: "EUR", storyblokSlug: story.slug,
  };
}

async function mealDetail({ url }: Req): Promise<Reply> {
  const slug = url.searchParams.get("slug") ?? "";
  const locale = url.searchParams.get("locale") ?? "en";
  const query = new URLSearchParams({ version: "published", token: STORYBLOK_TOKEN });
  if (locale !== "en") query.set("language", locale);
  const response = await fetch(`https://api.storyblok.com/v2/cdn/stories/products/${encodeURIComponent(slug)}?${query}`).catch(() => null);
  if (!response?.ok) return fail(404, `No meal "${slug}" in Storyblok`, "NOT_FOUND");
  const { story } = (await response.json()) as { story: MealDetailApiResponse["story"] };
  const reply: MealDetailApiResponse = {
    story,
    product: productOf(story, url.searchParams.get("id")),
    rels: [],
    translatedSlugs: {},
    soldOut: false,
    filterDatasources: { nutritionFilter: [], spicinessFilter: [], recipeWithoutFilter: [] },
  };
  return { json: reply };
}

const ROUTES: Routes = {
  "GET /api/product": mealDetail,
  "GET /api/eversubs/subscription": () => ({ json: subscriptionNow() }),
  "GET /api/shopify/customer": () => ({ json: { data: account().customer } }),
  // A box already charged is a Shopify order; the delivery date then comes from it rather than the contract.
  "GET /api/shopify/orders/latest": () => ({ json: { data: account().order } }),

  // The box holds no Custom Bundle, so there is nothing to expand.
  "POST /api/subscription/expand-bundles": () => ({ json: { bundleProductIds: [], bundleMealsByBundleId: {} } }),

  "POST /api/shopify/product-handles": ({ body }) => {
    const handles: Record<string, string> = {};
    const productTypes: Record<string, string> = {};
    const weightGrams: Record<string, number> = {};
    for (const id of ids(body)) {
      const product = productById(id);
      if (!product) continue;
      handles[id] = product.handle;
      productTypes[id] = product.productType;
      weightGrams[id] = product.weightGrams;
    }
    return { json: { handles, productTypes, weightGrams } };
  },
  "POST /api/shopify/product-tags": ({ body }) => ({
    json: { tags: Object.fromEntries(ids(body).map((id) => [id, productById(id)?.tags ?? []])) },
  }),
  "POST /api/shopify/cart-products": ({ body }) => ({
    json: {
      cartProducts: ids(body).flatMap((id) => {
        const product = productById(id);
        return product ? [cartProduct(product)] : [];
      }),
      bundleComponentsById: {},
    },
  }),
  "GET /api/shopify/product-details": ({ url }) => ({
    json: {
      products: url.searchParams.getAll("id").flatMap((id): ProductDisplayDetails[] => {
        const p = productById(id);
        if (!p) return [];
        return [{
          id: p.id, title: p.title, handle: p.handle, image: p.image, description: null, productType: p.productType, tags: p.tags,
          price: p.price, compareAtPrice: null, sku: null, variantTitle: null, weight: p.weightGrams, weightUnit: "GRAMS",
          currencyCode: "EUR", storyblokSlug: p.slug,
        }];
      }),
    },
  }),
  "POST /api/storyblok/meal-weights": ({ body }) => {
    const products = Array.isArray(body.products) ? (body.products as { handle?: string; productId?: string | null }[]) : [];
    const weightByHandle: Record<string, string | null> = {};
    const servingByHandle: Record<string, string | null> = {};
    for (const { handle, productId } of products) {
      if (!handle) continue;
      const product = (productId ? productById(productId) : undefined) ?? productByHandle(handle);
      weightByHandle[handle] = product?.storyWeight ?? null;
      servingByHandle[handle] = product?.serving ?? null;
    }
    return { json: { weightByHandle, servingByHandle } };
  },

  "POST /api/eversubs/delivery-dates/eligible-dates": ({ body }) =>
    body.address ? { json: { data: { eligible_dates: eligibleDates() } } } : fail(422, "address is required"),

  // Change the delivery date, pause (with the customer status below), and the date a reactivation picks.
  "POST /api/eversubs/subscription/set-next-billing-date": ({ body }) => {
    if (!account().contract) return noSubscription();
    const billing = text(body.next_billing_date).slice(0, 10);
    const pair = eligibleDates().find((d) => d.corresponding_billing_date === billing);
    if (!pair) return fail(422, "next_billing_date is not an eligible billing date");
    return { json: { data: moveTo(pair) } };
  },

  // Confirm the box: the body is the whole box wanted, { product_id, quantity }[]; lines not in it are removed.
  "POST /api/eversubs/subscription/multi-update": ({ body }) => {
    const contract = account().contract;
    if (!contract) return noSubscription();
    const wanted = (Array.isArray(body.lines) ? body.lines : []) as { product_id?: unknown; quantity?: unknown }[];
    const lines = wanted.flatMap((w) => {
      const quantity = typeof w.quantity === "number" ? Math.floor(w.quantity) : 0;
      const product = typeof w.product_id === "string" ? productById(w.product_id) : undefined;
      if (!product || quantity <= 0) return [];
      const existing = contract.lines.find((l) => l.product_id === product.id);
      return [existing ? { ...existing, quantity, line_discounted_price: existing.current_price ? { ...existing.current_price, amount: Math.round(existing.current_price.amount * quantity * 100) / 100 } : null } : contractLine(product, quantity)];
    });
    if (lines.length === 0) return fail(422, "No operations provided");
    return { json: { data: change({ lines }) } };
  },
  "POST /api/eversubs/subscription/sync-shipping": () => {
    const contract = account().contract;
    return contract ? { json: { subscription: contract } } : noSubscription();
  },

  // The customer's own status (Shopify metafield): PAUSED after a pause, CANCELLED after a cancel, ACTIVE again on reactivating.
  "PATCH /api/shopify/customer/status": ({ body }) => {
    const status = text(body.clientSubStatus);
    if (!["ACTIVE", "CANCELLED", "EXPIRED", "FAILED", "PAUSED", "STALE"].includes(status)) return fail(422, "Invalid clientSubStatus");
    return { json: { data: { clientSubStatus: changeCustomer({ clientSubStatus: status }).clientSubStatus } } };
  },
  // Eversubs refuses to reactivate a running contract, with the message production's reactivation popup recognises.
  "POST /api/eversubs/subscription/reactivate": () => {
    const contract = account().contract;
    if (!contract) return noSubscription();
    if (contract.status === "ACTIVE") return fail(422, "Subscription cannot be reactivated, current status is ACTIVE");
    return { json: { data: change({ status: "ACTIVE" }) } };
  },

  // The delivery address (Settings, and the reactivation popup when the address is changed there).
  "POST /api/eversubs/subscription/set-delivery-address": ({ body }) => {
    const contract = account().contract;
    if (!contract) return noSubscription();
    const address = (body.address ?? null) as Record<string, unknown> | null;
    if (!address || !text(address.address1) || !text(address.zip) || !text(address.city)) return fail(422, "address is incomplete");
    const value = (key: string) => (text(address[key]) || null);
    const code = value("country_code") ?? contract.delivery_method.address?.country_code ?? null;
    // The form sends the country's code only; Eversubs fills in its name.
    const country = code ? (new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code) : null;
    return {
      json: {
        data: change({
          delivery_method: {
            ...contract.delivery_method,
            address: {
              first_name: value("first_name"), last_name: value("last_name"), address1: value("address1"), address2: value("address2"),
              zip: value("zip"), city: value("city"), country, country_code: code, phone: value("phone"),
            },
          },
        }),
      },
    };
  },
  // The Shopify copy of the address, sent without waiting. Nothing in the account reads it back.
  "PATCH /api/shopify/customer/address": () => ({ json: { data: { updated: true } } }),

  "GET /api/klaviyo/sms-status": () => ({ json: { data: { subscribed: account().smsSubscribed } } }),
  "POST /api/klaviyo/sms-subscribe": ({ body }) => {
    if (body.action !== "subscribe" && body.action !== "unsubscribe") return fail(422, "action must be subscribe or unsubscribe");
    if (!account().customer.phone) return fail(422, "No phone number on account");
    account().smsSubscribed = body.action === "subscribe";
    return { json: { data: { ok: true } } };
  },
  // The language tag Klaviyo emails in. The page itself changes language by its address.
  "PATCH /api/shopify/customer/language": ({ body }) => ({ json: { data: { locale: text(body.locale) || "en" } } }),
};

/** Adds a page's own routes (see the comment at the top). A later one with the same key wins. */
export function registerRoutes(routes: Routes): void {
  Object.assign(ROUTES, routes);
}

/** Answers one request as the website's route would. Exported for the stand-in's own check (scripts/check-stand-in.mjs). */
export function respond(method: string, url: URL, body: Record<string, unknown>): Reply | Promise<Reply> {
  const handler = ROUTES[`${method} ${url.pathname}`];
  // eslint-disable-next-line no-console -- the one place an unanswered route shows up while prototyping
  if (!handler) console.warn(`[fake account api] unanswered: ${method} ${url.pathname}`);
  return handler
    ? handler({ method, url, body })
    : fail(501, `${method} ${url.pathname} isn't answered by the prototype's stand-in API`, "SERVER");
}

async function answer(method: string, url: URL, init: RequestInit | undefined, input: RequestInfo | URL): Promise<Response> {
  let body: Record<string, unknown> = {};
  const raw = init?.body ?? (input instanceof Request ? await input.clone().text() : undefined);
  if (typeof raw === "string" && raw) {
    try { body = JSON.parse(raw) as Record<string, unknown>; } catch { /* not JSON: the handler sees an empty body */ }
  }
  const reply = await respond(method, url, body);
  // A short wait, so loading states show as they would on the site.
  await new Promise((done) => setTimeout(done, 250));
  return new Response(JSON.stringify(reply.json), { status: reply.status ?? 200, headers: { "Content-Type": "application/json" } });
}

/** Wraps window.fetch once. Only same-origin /api/ requests are answered here; everything else goes out as before. */
export function installFakeAccountApi(): void {
  if (typeof window === "undefined" || (window as { __fakeAccountApi?: boolean }).__fakeAccountApi) return;
  (window as { __fakeAccountApi?: boolean }).__fakeAccountApi = true;
  const realFetch = window.fetch.bind(window);
  window.fetch = (input, init) => {
    const url = new URL(input instanceof Request ? input.url : String(input), window.location.href);
    if (url.origin !== window.location.origin || !url.pathname.startsWith("/api/")) return realFetch(input, init);
    const method = (init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
    const signal = init?.signal ?? (input instanceof Request ? input.signal : undefined);
    if (signal?.aborted) return Promise.reject(new DOMException("Aborted", "AbortError"));
    pending++;
    return answer(method, url, init, input).finally(() => {
      pending--;
    });
  };
}

let pending = 0;

/**
 * Resolves once the stand-in has answered everything asked of it and nothing more has been asked for a moment (an answer often leads to the next
 * request), or after three seconds whatever is still out: when the account drawn for a new customer has its data (see FakeAccountRuntime).
 */
export function settled(): Promise<void> {
  return new Promise((done) => {
    const started = Date.now();
    let quiet = 0;
    const check = () => {
      quiet = pending ? 0 : quiet + 1;
      if (quiet >= 3 || Date.now() - started > 3000) done();
      else setTimeout(check, 50);
    };
    setTimeout(check, 50);
  });
}
