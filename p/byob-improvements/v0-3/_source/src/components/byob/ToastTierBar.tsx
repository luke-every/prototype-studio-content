import type { TierState } from "@/lib/byob-tiers";
import { CelebrationIcon } from "./BoxCard";
import { toProgressLine, toUnlockedLine } from "./toProgressLine";
import { TierProgress } from "./TierProgress";

type Props = {
  state: TierState;
  count: number;
};

/**
 * The tier bar under the box toast, drawn as the sticky bar's card is, above the toast: a heading (what is left, or the celebration with the
 * big tag icon on a tier just reached), then the bar with every discount under its marker. It tucks 16px behind the toast
 * below it, so it looks as if it comes out from behind; the extra 16px of bottom padding keeps its bar clear of the toast.
 * Extends BoxCard's card (same heading and celebration).
 */
export function ToastTierBar({ state, count }: Props) {
  const celebrating = state.kind === "unlocked";
  const title = celebrating ? toUnlockedLine(state.tier.percent) : toProgressLine(state);
  return (
    <div className={`relative -mb-4 rounded-2xl px-6 pt-3 pb-6 ${celebrating ? "animate-card-pop bg-pastel-green" : "bg-light-brown"}`}>
      {/* The same green pulse as the sticky card, so a tier reached is one celebration, not two things sliding in */}
      {celebrating ? <span key={count} aria-hidden className="animate-card-burst pointer-events-none absolute inset-0 rounded-2xl" /> : null}
      {celebrating ? <div className="flex justify-center pt-1 pb-3"><CelebrationIcon /></div> : null}
      <p className={`pb-3 text-center ${celebrating ? "text-base" : "text-sm"} font-medium text-dark`}>{title}</p>
      <TierProgress count={count} compact rewards="discount" tone={celebrating ? "green" : "light"} />
    </div>
  );
}
