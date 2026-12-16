// The customer's order history, for the account's Orders page: as many boxes as the Orders switch says (none, the first,
// or a fifth), one a week back from the latest order (customer.ts), each with real meals from the catalogue. Which meals
// and how many is invented. Typed against the website's own types, so a wrong shape fails tsc.
import type { OrderDetail, OrderItem, OrderSummary } from "@/app/[locale]/(account)/account/orders/data";
import { ORDER_ATTR_DELIVERY_DATE } from "@/lib/shopify/order-utils";
import { CATALOGUE } from "./catalogue";
import { CUSTOMER } from "./customer";
import type { FakeAccount } from "./customer";

const MEALS = CATALOGUE.filter((product) => product.productType !== "add-on");
const PER_BOX = 5;
const money = (amount: number) => ({ amount: amount.toFixed(2), currencyCode: "EUR" });
const address = {
  name: `${CUSTOMER.firstName} ${CUSTOMER.lastName}`,
  address1: "Samplestraße 1",
  address2: null,
  zip: "10115",
  city: "Berlin",
  country: "Germany",
  phone: CUSTOMER.phone,
};

/** Every order, newest first. */
export function orderHistory(account: FakeAccount): OrderDetail[] {
  const latest = account.order;
  if (!latest) return [];
  const latestNumber = latest.number ?? 1000;
  const count = latestNumber - 1000;
  const lastDelivery = new Date((latest.customAttributes ?? []).find((attribute) => attribute.key === ORDER_ATTR_DELIVERY_DATE)?.value ?? latest.processedAt ?? Date.now());
  return Array.from({ length: count }, (_, back) => {
    const number = latestNumber - back;
    const delivery = new Date(lastDelivery.getTime() - back * 7 * 86_400_000);
    const processed = new Date(delivery.getTime() - 3 * 86_400_000);
    // Each box a few meals along from the one after it, so the history and the collection hold more than one box's worth.
    const meals = Array.from({ length: PER_BOX }, (_, index) => MEALS[(back * 2 + index) % MEALS.length]);
    const lines = meals.map((meal, index) => {
      const quantity = index < 2 ? 2 : 1;
      const unit = Number(meal.price ?? 0);
      return {
        id: `gid://shopify/LineItem/fake-${number}-${index}`,
        title: meal.title,
        quantity,
        imageUrl: meal.image,
        productId: meal.id,
        handle: meal.handle,
        sku: null,
        sellingPlanName: "Every week",
        unitPrice: money(unit),
        lineTotal: money(unit * quantity),
      };
    });
    const subtotal = lines.reduce((sum, line) => sum + Number(line.lineTotal.amount), 0);
    const onItsWay = back === 0 && (latest.fulfillments ?? []).some((fulfillment) => fulfillment.displayStatus === "IN_TRANSIT");
    const notSent = back === 0 && (latest.fulfillments ?? []).length === 0;
    return {
      id: back === 0 ? latest.id : `gid://shopify/Order/fake-${number}`,
      name: `#${number}`,
      number,
      createdAt: processed.toISOString(),
      processedAt: processed.toISOString(),
      displayFinancialStatus: "PAID",
      displayFulfillmentStatus: notSent ? "UNFULFILLED" : "FULFILLED",
      deliveryDate: delivery.toISOString().slice(0, 10),
      trackingUrl: onItsWay ? "https://example.com/tracking" : null,
      invoiceUrl: null,
      totals: { subtotal: money(subtotal), discount: null, tax: money(subtotal * 0.07), total: money(subtotal) },
      lineItems: lines,
      addresses: { delivery: address, invoice: address },
    };
  });
}

export function orderSummary(order: OrderDetail): OrderSummary {
  return {
    id: order.id,
    name: order.name,
    number: order.number,
    deliveryZip: order.addresses.delivery?.zip ?? null,
    createdAt: order.createdAt,
    processedAt: order.processedAt,
    total: order.totals.total,
    displayFinancialStatus: order.displayFinancialStatus,
    displayFulfillmentStatus: order.displayFulfillmentStatus,
    trackingUrl: order.trackingUrl,
  };
}

/** Every meal the customer has had, once each, newest first: the Orders page's Collection tab. The first two are reviewed. */
export function collection(account: FakeAccount): OrderItem[] {
  const seen = new Map<string, OrderItem>();
  for (const order of orderHistory(account)) {
    for (const line of order.lineItems) {
      if (!line.productId || seen.has(line.productId)) continue;
      seen.set(line.productId, { productId: line.productId, title: line.title, imageUrl: line.imageUrl, handle: line.handle, reviewed: seen.size < 2 });
    }
  }
  return [...seen.values()];
}
