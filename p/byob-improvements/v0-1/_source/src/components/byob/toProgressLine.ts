import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import type { TierState } from "@/lib/byob-tiers";

/** The one line that says where the box is: what is left to the next tier, or which one was just reached. */
export function toProgressLine(state: TierState): string {
  const copy = COPY.boxProgress;
  if (state.kind === "start") return fillCopy(copy.toFirstTier, { count: state.remaining, percent: state.next.percent });
  if (state.kind === "progress") return fillCopy(copy.toNextTier, { count: state.remaining, percent: state.next.percent });
  if (state.kind === "max") return copy.maxTitle;
  return fillCopy(copy.unlocked, { percent: state.tier.percent });
}
