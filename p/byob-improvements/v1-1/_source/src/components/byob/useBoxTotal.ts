"use client";

import { useWebCartQuantity } from "@/hooks/useWebCartQuantity";
import { useWebCartStore } from "@/store/useWebCartStore";
import { TIERS } from "@/lib/byob-tiers";

/**
 * What the box costs now: the meals' regular prices summed (Shopify's compare-at when a meal has one, else its unit price), less the
 * discount the box has at `count` meals. `held` is the studio's fixed states, which have no cart.
 * New: nothing in every-website does this. Reads production's cart store.
 */
export function useBoxTotal(count: number, held: boolean): number {
  const lines = useWebCartStore((s) => s.lines);
  const { cartMap } = useWebCartQuantity();
  const percent = [...TIERS].reverse().find((tier) => tier.meals <= count)?.percent ?? 0;
  // TODO(lift): fake — the studio's fixed states have no cart, so every portion costs the sample price
  const regular = held
    ? count * 9.49
    : lines.reduce((sum, line) => sum + (Number(line.compareAtAmount ?? line.unitPrice) || 0) * (line.productId ? (cartMap.get(line.productId) ?? line.quantity) : 0), 0);
  return regular * (1 - percent / 100);
}
