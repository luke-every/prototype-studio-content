import { useState, type ReactNode } from "react";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import type { NudgeState, TierState } from "@/lib/byob-tiers";
import { Button } from "@/components/shared/Button";
import { CelebrationIcon } from "./BoxCard";
import { TierBarCard } from "./TierBarCard";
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
export function FoldRow({ open, box = false, className = "", children }: { open: boolean; box?: boolean; className?: string; children: ReactNode }) {
  // `box` is the move of "See box": the height takes 500ms on the same curve, and the content fades in 150ms behind it
  if (box) {
    return (
      <div inert={!open} className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"} ${className}`}>
        <div className={`-mx-1 flex min-h-0 flex-col overflow-hidden px-1 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "opacity-100 delay-150" : "opacity-0"}`}>{children}</div>
      </div>
    );
  }
  return (
    <div inert={!open} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"} ${className}`}>
      {/* The side margin and padding cancel out, so a slot's ring or pop is not clipped by the fold */}
      <div className="-mx-1 flex min-h-0 flex-col overflow-hidden px-1">{children}</div>
    </div>
  );
}

/**
 * What the mini cart's card shows in place of its content when a tier is reached: the big tag icon and the discount line, as the
 * sticky card's celebration does (free shipping with the first tier). The card behind it is dark brown. `tall` makes it 35% of the screen high.
 * Extends BoxCard's celebration.
 */
export function MiniCartCelebration({ state, count, onDismiss, tall = false }: { state: TierState; count?: number; onDismiss?: () => void; tall?: boolean }) {
  if (state.kind !== "unlocked" && state.kind !== "max") return null;
  const line = state.kind === "max" ? fillCopy(COPY.boxToast.maxTitle, { percent: state.tier.percent }) : toUnlockedLine(state.tier.percent);
  return (
    // `tall` fills 35% of the screen (less the card's 12px padding and 1px border), so the card grows to 35vh for the moment
    <div className={`flex flex-col items-center justify-center gap-4 py-2 ${tall ? "min-h-[calc(35dvh-26px)]" : ""}`}>
      <CelebrationIcon tone="orange" />
      <p className="text-balance text-center text-2xl font-medium text-white">{line}</p>
      {/* The page's tier bar, without its title, so the way on to the next tier is in sight */}
      {count !== undefined ? <TierBarCard count={count} rewards="discount" padding="tight" tone="dark" className="w-full" /> : null}
      {onDismiss ? (
        <Button variant="white" className="w-full justify-center text-sm font-medium" onClick={onDismiss}>
          {COPY.miniCart.gotIt}
        </Button>
      ) : null}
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
