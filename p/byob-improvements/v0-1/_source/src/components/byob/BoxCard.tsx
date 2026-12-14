"use client";

import { useState } from "react";
import { TagIcon } from "@/components/icons";
import { useWebCartStore } from "@/store/useWebCartStore";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { FIXED_COUNTS, NUDGE_LEAD, pickTierState, TIERS } from "@/lib/byob-tiers";
import { useControl } from "@/lib/studio-controls";
import { TierBarCard } from "./TierBarCard";
import { toProgressLine } from "./toProgressLine";
import { useBoxCount } from "./useBoxCount";
import { useTierCelebration } from "./useTierCelebration";

/**
 * An always-on card floating at the bottom: the tier bar, with every marker saying its discount. Within three meals of the next
 * tier a centred line appears above it saying what is left, and the card grows to make room; further away, it is just the bar.
 * Reaching a tier turns the card green for three seconds, with a pop and a green outline that radiates out once, as the sticky
 * ring's does, and the line becomes "10% discount unlocked" under a big icon; then it goes back to normal.
 * New: nothing in every-website does this.
 */
export function BoxCard() {
  const variant = useControl("variant");
  const held = FIXED_COUNTS[useControl("toastState")] !== undefined;
  const count = useBoxCount();
  const drawerOpen = useWebCartStore((s) => s.isOpen);
  const { green, percent, burstId } = useTierCelebration(count, held);

  const next = TIERS.find((tier) => tier.meals > count);
  const near = next !== undefined && next.meals - count <= NUDGE_LEAD;
  const state = pickTierState(count, count - 1);
  // What the heading row says: the celebration, or how far the box is from the next tier, or nothing (the row folds away)
  const wanted = green ? { text: fillCopy(COPY.boxToast.discountUnlocked, { percent }), celebrating: true } : near ? { text: toProgressLine(state), celebrating: false } : null;
  // The row keeps its words and icon while it folds away, so they do not change as it goes
  const [shown, setShown] = useState<{ text: string; celebrating: boolean }>(wanted ?? { text: toProgressLine(state), celebrating: false });
  if (wanted && (wanted.text !== shown.text || wanted.celebrating !== shown.celebrating)) setShown(wanted);
  if (variant !== "card") return null;

  return (
    <div className={`pointer-events-none fixed inset-x-0 bottom-2 z-40 flex justify-center px-2 transition-opacity duration-300 motion-reduce:transition-none ${drawerOpen ? "opacity-0" : "opacity-100"}`}>
      <div role="status" className="pointer-events-auto relative w-full max-w-104">
        {burstId !== null ? <span key={burstId} aria-hidden className="animate-card-burst pointer-events-none absolute inset-0 rounded-2xl" /> : null}
        <TierBarCard count={count} title={shown.text} showTitle={wanted !== null} icon={shown.celebrating ? <CelebrationIcon /> : undefined} rewards="discount" padding="tight" tone={green ? "green" : "light"} className="shadow-xl" />
      </div>
    </div>
  );
}

/** The big icon over the celebration line: a tag, tilted, in the savings green. It pops in a beat after the card does. */
function CelebrationIcon() {
  return (
    <span className="animate-ring-pop flex size-16 -rotate-6 items-center justify-center rounded-2xl bg-savings-green text-white [animation-delay:150ms]">
      <TagIcon size={32} />
    </span>
  );
}
