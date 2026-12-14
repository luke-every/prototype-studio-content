import { useState, type ReactNode } from "react";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import type { NudgeState, TierState } from "@/lib/byob-tiers";
import { CelebrationIcon } from "./BoxCard";
import { toUnlockedLine } from "./toProgressLine";

/** Whether a mini cart message is a tier reached (the card turns green and swaps its content), as opposed to the nudge. */
export function isTierMessage(message: { state: TierState | NudgeState; open: boolean } | null): message is { state: TierState; open: boolean } {
  return Boolean(message?.open) && message?.state.kind !== "nudge";
}

/**
 * A row that folds shut and open: its height animates between 1fr and 0fr and its content fades, with inert while shut. Two of
 * them, one open at a time, swap a card's content for another without the card ever jumping in height.
 * New: nothing in every-website does this.
 */
export function FoldRow({ open, className = "", children }: { open: boolean; className?: string; children: ReactNode }) {
  return (
    <div inert={!open} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"} ${className}`}>
      {/* The side margin and padding cancel out, so a slot's ring or pop is not clipped by the fold */}
      <div className="-mx-1 flex min-h-0 flex-col overflow-hidden px-1">{children}</div>
    </div>
  );
}

/**
 * What the mini cart's card shows in place of its content when a tier is reached: the big tag icon and the discount line, as the
 * sticky card's celebration does (free shipping with the first tier). The card behind it is green. `tall` makes it 35% of the screen high.
 * Extends BoxCard's celebration.
 */
export function MiniCartCelebration({ state, tall = false }: { state: TierState; tall?: boolean }) {
  if (state.kind !== "unlocked" && state.kind !== "max") return null;
  const line = state.kind === "max" ? fillCopy(COPY.boxToast.maxTitle, { percent: state.tier.percent }) : toUnlockedLine(state.tier.percent);
  return (
    // `tall` fills 35% of the screen (less the card's 12px padding and 1px border), so the card grows to 35vh for the moment
    <div className={`flex flex-col items-center justify-center gap-4 py-2 ${tall ? "min-h-[calc(35dvh-26px)]" : ""}`}>
      <CelebrationIcon />
      <p className="text-balance text-center text-2xl font-medium text-dark">{line}</p>
    </div>
  );
}

/**
 * Keeps the last tier state while its row folds shut. The row's content has to stay until the fold has finished, or the row
 * empties at once and the card jumps back instead of easing.
 */
export function useKeptTier(celebrating: { state: TierState } | null): TierState | null {
  const [kept, setKept] = useState<TierState | null>(null);
  if (celebrating && celebrating.state !== kept) setKept(celebrating.state);
  return kept;
}
