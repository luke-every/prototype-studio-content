import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { TIERS, type TierState } from "@/lib/byob-tiers";

/** The one line that says where the box is: what is left to the next tier, or which one was just reached. */
export function toProgressLine(state: TierState): string {
  const copy = COPY.boxProgress;
  if (state.kind === "start") return fillCopy(copy.toFirstTier, { count: state.remaining, percent: state.next.percent });
  if (state.kind === "progress") return fillCopy(copy.toNextTier, { count: state.remaining, percent: state.next.percent });
  if (state.kind === "max") return copy.maxTitle;
  return fillCopy(copy.unlocked, { percent: state.tier.percent });
}

/** The celebration line for a tier just reached: the first tier also says free shipping. */
export function toUnlockedLine(percent: number): string {
  const first = percent === TIERS[0].percent && TIERS[0].freeShipping;
  return fillCopy(first ? COPY.boxToast.discountUnlockedShipping : COPY.boxToast.discountUnlocked, { percent });
}
