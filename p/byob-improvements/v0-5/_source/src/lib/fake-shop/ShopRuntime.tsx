"use client";
// The page's meals, handed to the cart stand-in (cart.ts) so its lines carry their names, pictures and prices. Importing
// cart.ts also adds its routes to the stand-in API before anything on the page asks.
import { setCatalogue, type ShopProduct } from "./cart";

export function ShopCatalogue({ products }: { products: ShopProduct[] }) {
  setCatalogue(products);
  return null;
}
