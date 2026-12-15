// The fake logged-in customer, their subscription and their latest order, as the switches (switches.ts) ask for them.
// Typed against the website's own types, so a wrong shape fails tsc. The person, their address and their cards are
// invented; the meals are real products (catalogue.ts), which ones and how many is invented. Dates are worked out from
// today, in the browser, so the delivery is always upcoming.
import type {
  AvailableDeliveryRate,
  ContractLine,
  CustomerPaymentMethod,
  DeliveryBillingDatePair,
  SubscriptionContractFull,
} from "@/lib/eversubs/types";
import type { ShopifyCustomer } from "@/lib/shopify/customer";
import { ORDER_ATTR_DELIVERY_DATE, ORDER_TAG_SUBSCRIPTION_FIRST, type ShopifyOrder } from "@/lib/shopify/order-utils";
import { productBySlug, type CatalogueProduct } from "./catalogue";
import type { Switches } from "./switches";

export const CUSTOMER: ShopifyCustomer = {
  id: "gid://shopify/Customer/1000000001",
  email: "sam.sample@example.com",
  phone: "+4915100000000",
  displayName: "Sam Sample",
  firstName: "Sam",
  lastName: "Sample",
  clientSubStatus: "ACTIVE",
  eversubsDiscounts: null,
  churnDiscount20: null,
  churnDiscount25: null,
};

const BOX: [slug: string, quantity: number][] = [
  ["creamy-fricassee", 2],
  ["lemon-zucchini-gnocchi", 2],
  ["sesame-fried-rice", 2],
  ["creamy-paprika-pasta", 1],
  ["red-pesto-gnocchi", 1],
];

/** The customer's saved cards, as Eversubs lists them; the first is on the subscription. SAMPLE. */
export const PAYMENT_METHODS: CustomerPaymentMethod[] = [
  {
    id: "gid://shopify/CustomerPaymentMethod/fake-visa",
    instrument: { brand: "visa", last_digits: 4242, masked_number: "•••• •••• •••• 4242", expiry_month: 12, expiry_year: 2029, name: "Sam Sample" },
  },
  {
    id: "gid://shopify/CustomerPaymentMethod/fake-mastercard",
    instrument: { brand: "master", last_digits: 4444, masked_number: "•••• •••• •••• 4444", expiry_month: 3, expiry_year: 2028, name: "Sam Sample" },
  },
];

/** The shipping methods Eversubs offers for the box; the first is on the subscription. SAMPLE names and prices. */
export const SHIPPING_RATES: AvailableDeliveryRate[] = [
  { name: "Standard delivery", price: 0, conditions: [], delivery_type: "shipping" },
  { name: "Premium DPD (by 12pm)", price: 4.95, conditions: [], delivery_type: "shipping" },
];

/** Deliveries land on this weekday (0 Sunday … 6 Saturday), charged this many days before. SAMPLE. */
const DELIVERY_WEEKDAY = 4;
const CHARGE_DAYS_BEFORE = 3;
/** The earliest delivery that can still be edited is this many days out. SAMPLE. */
const FIRST_DELIVERY_AFTER_DAYS = 5;
/** How far ahead the delivery calendar goes: far enough for a three-month pause. SAMPLE. */
const CALENDAR_WEEKS = 20;
/** A paused subscription's next box is this many weeks after the one it would have had (the pause picker offers 1–3 months). */
const PAUSE_WEEKS = 8;

const isoDay = (date: Date) => date.toISOString().slice(0, 10);
const addDays = (date: Date, days: number) => new Date(date.getTime() + days * 86_400_000);
const utcDay = (date: Date) => new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));

/** The delivery days ahead and the billing day of each, as Eversubs' delivery calendar gives them. */
export function eligibleDates(today = new Date()): DeliveryBillingDatePair[] {
  const start = addDays(utcDay(today), FIRST_DELIVERY_AFTER_DAYS);
  const first = addDays(start, (DELIVERY_WEEKDAY - start.getUTCDay() + 7) % 7);
  return Array.from({ length: CALENDAR_WEEKS }, (_, week) => {
    const delivery = addDays(first, week * 7);
    return { delivery_date: isoDay(delivery), corresponding_billing_date: isoDay(addDays(delivery, -CHARGE_DAYS_BEFORE)) };
  });
}

let lineSeq = 0;
export function contractLine(product: CatalogueProduct, quantity: number): ContractLine {
  const price = { currency_code: "EUR", amount: Number(product.price ?? 0) };
  return {
    id: `gid://shopify/SubscriptionLine/fake-${++lineSeq}`,
    title: product.title,
    product_id: product.id,
    variant_id: product.id.replace("Product", "ProductVariant"), // fake: Storyblok doesn't hold variant ids
    quantity,
    current_price: price,
    line_discounted_price: { ...price, amount: Math.round(price.amount * quantity * 100) / 100 },
    custom_attributes: [],
    variant_title: null,
    variant_image: product.image,
  };
}

/**
 * The contract's next box. A skipped week moves it one delivery on; a pause, as the pause popup does, a couple of months
 * on. A box already charged (two days out, or with the courier) is a Shopify order, not the contract's: the contract
 * has moved on to the box after it, which is the first date that can still be changed.
 */
function nextPair(switches: Switches, dates: DeliveryBillingDatePair[]): DeliveryBillingDatePair {
  const skipped = switches.delivery === "skipped" ? 1 : 0;
  const paused = switches.status === "paused" ? PAUSE_WEEKS : 0;
  return dates[skipped + paused]!;
}

function initialContract(switches: Switches, today: Date): SubscriptionContractFull | null {
  if (switches.status === "none") return null;
  const next = nextPair(switches, eligibleDates(today));
  const created = isoDay(addDays(today, -120));
  const failed = switches.status === "payment-failed";
  const shipping = SHIPPING_RATES[0]!.name;
  return {
    id: "gid://shopify/SubscriptionContract/1000000001",
    // An in-app cancel leaves the contract PAUSED (a CANCELLED one isn't let into the account at all) and the customer's
    // own status says it was cancelled. A pause keeps the contract ACTIVE and moves its date.
    status: switches.status === "cancelled" ? "PAUSED" : "ACTIVE",
    next_billing_date: next.corresponding_billing_date,
    billing_policy: { interval: "WEEK", interval_count: 1 },
    delivery_policy: { interval: "WEEK", interval_count: 1 },
    customer: { id: CUSTOMER.id, email: CUSTOMER.email, first_name: CUSTOMER.firstName, last_name: CUSTOMER.lastName },
    lines: BOX.map(([slug, quantity]) => contractLine(productBySlug(slug), quantity)),
    customer_payment_method: PAYMENT_METHODS[0],
    custom_attributes: [{ key: ORDER_ATTR_DELIVERY_DATE, value: next.delivery_date }],
    delivery_method: {
      type: "shipping",
      title: shipping,
      address: {
        first_name: "Sam",
        last_name: "Sample",
        address1: "Musterstraße 1",
        zip: "10115",
        city: "Berlin",
        country: "Germany",
        country_code: "DE",
      },
      shipping_option: { title: shipping, presentment_title: shipping, code: "standard" },
    },
    delivery_price: { currency_code: "EUR", amount: 0 },
    discounts: [],
    revision_id: 1,
    created_at: created,
    updated_at: created,
    origin_order_id: null,
    // Eversubs' record of the last charge. Nothing in the account reads it yet: it is here for a design that does.
    last_payment_status: failed ? "FAILED" : "SUCCEEDED",
    last_billing_attempt_error_type: failed ? "PAYMENT_ERROR" : null,
  };
}

/**
 * The customer's latest Shopify order: what production reads for the order stage (the "Subscription First Order" tag)
 * and for a box on its way. A box already charged is the latest order; otherwise it is the last box, delivered last week.
 */
function latestOrder(switches: Switches, today: Date): ShopifyOrder | null {
  const charged = switches.delivery === "two-days" || switches.delivery === "on-its-way";
  if (!charged && switches.orders === "none") return null;
  // The charged box is one order more than those before it.
  const count = { none: 0, first: 1, repeat: 5 }[switches.orders] + (charged ? 1 : 0);
  const deliveryDay = addDays(utcDay(today), switches.delivery === "two-days" ? 2 : switches.delivery === "on-its-way" ? 1 : -5);
  const number = 1000 + count;
  const lines = BOX.map(([slug, quantity]) => ({ product: productBySlug(slug), quantity }));
  return {
    id: `gid://shopify/Order/fake-${number}`,
    name: `#${number}`,
    number,
    shippingAddress: { zip: "10115" },
    processedAt: addDays(deliveryDay, -CHARGE_DAYS_BEFORE).toISOString(),
    tags: count === 1 ? [ORDER_TAG_SUBSCRIPTION_FIRST] : [],
    customAttributes: [{ key: ORDER_ATTR_DELIVERY_DATE, value: isoDay(deliveryDay) }],
    displayFinancialStatus: "PAID",
    cancelledAt: null,
    fulfillments:
      switches.delivery === "two-days"
        ? []
        : [{
            displayStatus: charged ? "IN_TRANSIT" : "DELIVERED",
            deliveredAt: charged ? null : deliveryDay.toISOString(),
            estimatedDeliveryAt: deliveryDay.toISOString(),
            createdAt: addDays(deliveryDay, -1).toISOString(),
            trackingInfo: [{ url: null }],
          }],
    totalPrice: {
      amount: lines.reduce((sum, { product, quantity }) => sum + Number(product.price ?? 0) * quantity, 0).toFixed(2),
      currencyCode: "EUR",
    },
    lineItems: {
      nodes: lines.map(({ product, quantity }) => ({
        title: product.title,
        quantity,
        image: product.image ? { url: product.image, altText: product.title } : null,
      })),
    },
  };
}

/** Everything the stand-in API answers from, for one setting of the switches. */
export type FakeAccount = {
  switches: Switches;
  customer: ShopifyCustomer;
  contract: SubscriptionContractFull | null;
  order: ShopifyOrder | null;
  paymentMethods: CustomerPaymentMethod[];
  smsSubscribed: boolean;
};

const CLIENT_SUB_STATUS: Record<Switches["status"], string> = {
  active: "ACTIVE",
  paused: "PAUSED",
  cancelled: "CANCELLED",
  // Someone who never subscribed has no status metafield, which production reads as "".
  none: "",
  "payment-failed": "ACTIVE",
};

export function initialAccount(switches: Switches, today = new Date()): FakeAccount {
  return {
    switches,
    customer: { ...CUSTOMER, clientSubStatus: CLIENT_SUB_STATUS[switches.status] },
    contract: initialContract(switches, today),
    order: latestOrder(switches, today),
    paymentMethods: PAYMENT_METHODS,
    smsSubscribed: false,
  };
}
