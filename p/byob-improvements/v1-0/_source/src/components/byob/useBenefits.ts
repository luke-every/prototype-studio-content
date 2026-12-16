"use client";

import { pickTierState, type Tier, type TierState } from "@/lib/byob-tiers";
import { useBoxCount } from "./useBoxCount";

/**
 * Where the box stands for the benefits cards: its meals, the tier state, the discount it has now (null before the first tier),
 * the next one (null at the top) and how many meals away that is.
 * New: nothing in every-website does this.
 */
export function useBenefits(): { count: number; state: TierState; current: Tier | null; next: Tier | null; remaining: number } {
  const count = useBoxCount();
  const state = pickTierState(count, count - 1);
  const next = state.kind === "max" ? null : state.next;
  const current = state.kind === "max" || state.kind === "unlocked" ? state.tier : state.kind === "progress" ? state.current : null;
  return { count, state, current, next, remaining: next ? next.meals - count : 0 };
}
