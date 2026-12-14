import type { CartLine } from "@/store/useWebCartStore";

/** A meal in the box. `productId` and `handle` are null for the sample meals the studio's fixed states show: there is nothing to open. */
export type SlotMeal = { imageUrl: string | null; title: string; productId: string | null; handle: string | null };

/** One entry per meal in the box, in the order they were added: a line of three is three slots. */
export function toSlotMeals(lines: CartLine[]): SlotMeal[] {
  return lines.flatMap((line) => Array.from({ length: line.quantity }, () => ({ imageUrl: line.imageUrl ?? null, title: line.title, productId: line.productId, handle: line.handle })));
}
