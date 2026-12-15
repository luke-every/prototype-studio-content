"use client";

import { useEffect, useState } from "react";
import { useWebCartStore } from "@/store/useWebCartStore";
import { FIXED_COUNTS } from "@/lib/byob-tiers";
import { useControl } from "@/lib/studio-controls";
import { CelebrationIcon } from "./BoxCard";
import { FoldRow } from "./MiniCartCelebration";
import { TierProgress } from "./TierProgress";
import { useBoxCount } from "./useBoxCount";
import { useTierCelebration } from "./useTierCelebration";
import { useTierHeading } from "./useTierHeading";

/** The id of the tier bar card on the page, which this bar watches: it drops in once that card has scrolled off the top. */
export const TIER_CARD_ID = "tier-bar-card";

/**
 * The tier bar as part of the sticky category bar, on the "Tier bar, sticky at top" variant: drawn inside the same sticky box under
 * the pills, so the two share one background, one hairline and one shadow. It folds open (height and fade) once the tier bar card
 * on the page has scrolled off the top, and shut again when it is back in view. Just the bar and its discounts; a tier reached
 * grows taller with the orange tag icon and a large line, the pill row above it folds away so the message has the bar to itself, and
 * the page behind is dimmed (by the tier bar on the page).
 * New: nothing in every-website does this.
 */
export function StickyTierBar() {
  const active = useControl("variant") === "tier-bar-top";
  const held = FIXED_COUNTS[useControl("toastState")] !== undefined;
  const count = useBoxCount();
  const drawerOpen = useWebCartStore((s) => s.isOpen);
  const { green, percent, burstId } = useTierCelebration(count, held);
  const { shown, open: headingOpen } = useTierHeading(count, green, percent);
  // True once the card on the page has gone up past the top of the screen (not while it is still below the fold)
  const [scrolledPast, setScrolledPast] = useState<boolean>(false);

  useEffect(() => {
    const card = document.getElementById(TIER_CARD_ID);
    if (!active || !card) return;
    const watcher = new IntersectionObserver(([entry]) => setScrolledPast(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    watcher.observe(card);
    return () => watcher.disconnect();
  }, [active]);

  if (!active) return null;
  const open = scrolledPast && !drawerOpen;

  return (
    <div inert={!open} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
      <div className="min-h-0 overflow-hidden">
        <div role="status" data-box-target={open ? "bar" : undefined} className={`relative px-4 transition-[padding] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none md:px-8 ${green ? "pt-8 pb-8" : "pt-1 pb-2"}`} data-celebrating={green && open ? "" : undefined}>
          {burstId !== null ? <span key={burstId} aria-hidden className="animate-card-burst pointer-events-none absolute inset-0" /> : null}
          {/* Only the celebration: the line about what is left to the next tier is left out */}
          <FoldRow box open={headingOpen && shown.celebrating}>
            <div className="flex justify-center pt-3 pb-4"><CelebrationIcon tone="orange" /></div>
            <p className="text-balance pb-4 text-center text-2xl font-medium text-dark">{shown.text}</p>
          </FoldRow>
          <TierProgress count={count} compact rewards="discount" tone="white" />
        </div>
      </div>
    </div>
  );
}
