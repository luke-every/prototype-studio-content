// PROTOTYPE SHIM of production's lib/shopify/shop.ts (same export): the German shop's currency, which production asks Shopify for.
// TODO(lift): production's own file is used as it is.
export async function fetchShopCurrency(): Promise<string | null> {
  return "EUR";
}
