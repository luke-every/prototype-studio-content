"use client";

import { useEffect, useRef, useState } from "react";
import { useWebCartStore } from "@/store/useWebCartStore";
import { FIXED_COUNTS } from "@/lib/byob-tiers";
import { useControl } from "@/lib/studio-controls";
import { FoldRow } from "./MiniCartCelebration";
import { TIER_CARD_ID } from "./StickyTierBar";
import { TierBenefitsTitled } from "./TierBenefitsTitled";
import { TierProgressV2 } from "./TierProgressV2";
import { useBoxCount } from "./useBoxCount";
import { CelebrationIcon } from "./BoxCard";
import { useTierCelebration } from "./useTierCelebration";
import { useTierHeading } from "./useTierHeading";

/**
 * Copy of the "Tier bar on the page" variant (PageTierBar), with its own progress bar (TierProgressV2) and the playful benefits card in place of the
 * tier card, to try a new progress card design without touching the original.
 * The sticky card's bar, in the page: every marker says its discount, and the card goes green with a pulse on reaching a tier. Its
 * heading is one fixed line saying how the discounts work, since the person scrolls past it and a changing one would go unseen. Once it has scrolled off the top, a condensed copy (just the bar, its dots
 * and the discounts under them) floats at the bottom of the screen so the box is still in view.
 */
export function TierBarV2() {
  const variant = useControl("variant");
  const held = FIXED_COUNTS[useControl("toastState")] !== undefined;
  const count = useBoxCount();
  const drawerOpen = useWebCartStore((s) => s.isOpen);
  const { green, percent, burstId } = useTierCelebration(count, held);
  const { shown, open } = useTierHeading(count, green, percent);
  const cardRef = useRef<HTMLDivElement | null>(null);
  // True once the bar has gone up past the top of the screen (not while it is still below the fold)
  const [scrolledPast, setScrolledPast] = useState<boolean>(false);
  // `tier-bar-top` is the same bar with its condensed copy inside the sticky category bar at the top of the screen (StickyTierBar), not floating at the bottom
  const top = false;
  const active = variant === "tier-bar-v2";

  useEffect(() => {
    const card = cardRef.current;
    if (!active || !card) return;
    const watcher = new IntersectionObserver(([entry]) => setScrolledPast(!entry.isIntersecting && entry.boundingClientRect.top < 0));
    watcher.observe(card);
    return () => watcher.disconnect();
  }, [active]);

  if (!active) return null;
  const showMini = scrolledPast && !drawerOpen;

  return (
    <>
      {/* The titled benefits card and the playful one under it are the cards on the page: once both scroll off the top, the floating bar takes over */}
      <div ref={cardRef} id={TIER_CARD_ID} className="relative">
        {burstId !== null ? <span key={burstId} aria-hidden className="animate-card-burst pointer-events-none absolute inset-0 rounded-2xl" /> : null}
        <TierBenefitsTitled />
        {/* Hidden for now: the playful card, to bring back under the titled one */}
        {/* <div className="mt-6"><TierBenefitsPlayful /></div> */}
      </div>
      {/* While a tier is celebrated in the sticky bar at the top, the page behind is dimmed, one layer under that bar (and above the page). It lets taps through */}
      {top ? <div aria-hidden className={`pointer-events-none fixed inset-0 z-9 bg-dark/50 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${green && showMini ? "opacity-100" : "opacity-0"}`} /> : null}
      {/* The floating copy is the bottom variant's. The top variant's lives in the sticky category bar (StickyTierBar) */}
      {top ? null : (
        <>
          {/* Behind a tier reached, like the mini cart's: above the page and its header, below the card */}
          <div aria-hidden className={`fixed inset-0 z-55 bg-dark/50 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${green && showMini ? "opacity-100" : "pointer-events-none opacity-0"}`} />
          <div className={`pointer-events-none fixed inset-x-0 bottom-2 z-56 flex justify-center px-2 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${showMini ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
            {/* A tier reached takes the mini cart's unlock look: dark brown, the orange tag, a large white line, the bar in white, and the card grows with the same 500ms move */}
            <div
              role="status"
              data-box-target={showMini ? "bar" : undefined}
              inert={!showMini}
              className={`pointer-events-auto relative w-full max-w-96 rounded-2xl border border-dark/10 px-6 shadow-xl transition-[background-color,padding] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${green ? "bg-dark pt-8 pb-8" : "bg-white pt-3 pb-2"}`}
            >
              {/* The pulse of the card on the page, in brown to suit the dark card */}
              {burstId !== null ? <span key={burstId} aria-hidden className="animate-card-burst-dark pointer-events-none absolute inset-0 rounded-2xl" /> : null}
              {/* What is left to the next tier, when close; folds away otherwise and while a tier is celebrated */}
              <div inert={!open || shown.celebrating} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${open && !shown.celebrating ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <div className="min-h-0 overflow-hidden">
                  <p className="pb-3 text-center text-sm font-medium text-dark">{shown.text}</p>
                </div>
              </div>
              <FoldRow box open={open && shown.celebrating}>
                <div className="flex justify-center pt-1 pb-4"><CelebrationIcon tone="orange" /></div>
                <p className="text-balance pb-4 text-center text-2xl font-medium text-white">{shown.text}</p>
              </FoldRow>
              <TierProgressV2 count={count} compact rewards="discount" tone={green ? "dark" : "white"} />
            </div>
          </div>
        </>
      )}
    </>
  );
}
