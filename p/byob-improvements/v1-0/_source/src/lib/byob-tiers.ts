// TODO(lift): sample data — replace with the cart discount tiers from the CMS (the October pricing change: 10/15/20/25 meals)
export const TIERS = [
  { meals: 10, percent: 10, freeShipping: true },
  { meals: 15, percent: 15, freeShipping: true },
  { meals: 20, percent: 20, freeShipping: true },
  { meals: 25, percent: 25, freeShipping: true },
] as const;

export type Tier = (typeof TIERS)[number];

// TODO(lift): sample data — replace with the box's minimum from the CMS
/** The fewest meals a box can be ordered with. */
export const MIN_MEALS = 6;

/** How many meals before a tier the "N more to go!" nudge appears. */
export const NUDGE_LEAD = 3;
/** The box sizes that get the nudge: three short of each tier (7, 12, 17, 22). */
export const NUDGE_POINTS: readonly number[] = TIERS.map((tier) => tier.meals - NUDGE_LEAD);
/** The nudge as a message state, beside the tier ones. */
export type NudgeState = { kind: "nudge"; remaining: number };

/** What the toast's card says about the box: which tier it has just reached, is heading for, or has maxed out. */
export type TierState =
  | { kind: "start"; remaining: number; next: Tier }
  | { kind: "unlocked"; tier: Tier; next: Tier | null; remaining: number }
  | { kind: "progress"; current: Tier; next: Tier; remaining: number }
  | { kind: "max"; tier: Tier };

/**
 * Picks the card for a box that went from `previous` to `count` meals. Crossing a tier is the celebration; otherwise the card
 * follows where the box sits: before the first tier, between tiers, or past the last.
 */
export function pickTierState(count: number, previous: number): TierState {
  const crossed = [...TIERS].reverse().find((tier) => previous < tier.meals && count >= tier.meals);
  const next = TIERS.find((tier) => tier.meals > count) ?? null;
  if (crossed) return { kind: "unlocked", tier: crossed, next, remaining: next ? next.meals - count : 0 };
  if (!next) return { kind: "max", tier: TIERS[TIERS.length - 1] };
  const current = [...TIERS].reverse().find((tier) => tier.meals <= count);
  if (!current) return { kind: "start", remaining: next.meals - count, next };
  return { kind: "progress", current, next, remaining: next.meals - count };
}

/** Where a tier's marker sits along the bar, 0 to 1. Markers are evenly spaced, with half a step of bar before the first and after the last. */
export const toMarkerPosition = (index: number) => (index + 0.5) / TIERS.length;

/** How far along the bar a box of `count` meals is, 0 to 1: each stretch between markers fills at the same pace, the first from the bar's start, and passing the last tier fills the bar. */
export function toBarFill(count: number): number {
  const i = TIERS.findIndex((tier) => count < tier.meals);
  if (i === -1) return 1;
  const from = i === 0 ? 0 : TIERS[i - 1].meals;
  const start = i === 0 ? 0 : toMarkerPosition(i - 1);
  return start + ((count - from) / (TIERS[i].meals - from)) * (toMarkerPosition(i) - start);
}

/** How far a box of `count` meals is toward its next tier, 0 to 1 (1 once the last tier is passed). Starts again at each tier. */
export function toSegmentProgress(count: number): number {
  const next = TIERS.find((tier) => tier.meals > count);
  if (!next) return 1;
  const from = [...TIERS].reverse().find((tier) => tier.meals <= count)?.meals ?? 0;
  return (count - from) / (next.meals - from);
}

// TODO(lift): fake box sizes for the studio's fixed states
export const FIXED_COUNTS: Record<string, number> = { empty: 0, short: 3, start: 7, tier10: 10, progress: 12, tier15: 15, max: 27 };

/** The tier a box loses when it goes from `before` meals to `after`: the highest one it had and no longer has, or null. */
export function pickDroppedTier(before: number, after: number): Tier | null {
  return [...TIERS].reverse().find((tier) => before >= tier.meals && after < tier.meals) ?? null;
}
