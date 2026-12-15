"use client";

import { useEffect, useRef, useState } from "react";
import { useWebCartStore } from "@/store/useWebCartStore";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { FIXED_COUNTS, TIERS } from "@/lib/byob-tiers";
import { useControl } from "@/lib/studio-controls";
import { FoldRow } from "./MiniCartCelebration";
import { TIER_CARD_ID } from "./StickyTierBar";
import { TierBarCard } from "./TierBarCard";
import { TierProgress } from "./TierProgress";
import { useBoxCount } from "./useBoxCount";
import { CelebrationIcon } from "./BoxCard";
import { useTierCelebration } from "./useTierCelebration";
import { useTierHeading } from "./useTierHeading";

/**
 * The tier bar on the page: on the "Tier bar on the page" variant it sits between the search and categories and the first
 * category; `always` draws the same card without its headline anywhere else, as in the expanded mini cart.
 * New: nothing in every-website does this.
 */
export function TierBar({ always = false, near }: { always?: boolean; near?: { text: string; open: boolean } }) {
  return always ? <PlainTierBar near={near} /> : <PageTierBar />;
}

/** The page card without its headline, as the expanded mini cart draws it: every marker says its discount, and within three meals of a tier (`near`) a line folds open over the bar saying what is left. It stays white when a tier is reached: the celebration is the mini cart's. */
function PlainTierBar({ near }: { near?: { text: string; open: boolean } }) {
  const count = useBoxCount();
  return (
    <div className="relative">
      <TierBarCard count={count} title={near?.text} showTitle={near?.open} rewards="discount" padding="tight" tone="white" />
    </div>
  );
}

/**
 * The sticky card's bar, in the page: every marker says its discount, and the card goes green with a pulse on reaching a tier. Its
 * heading is one fixed line saying how the discounts work, since the person scrolls past it and a changing one would go unseen. Once it has scrolled off the top, a condensed copy (just the bar, its dots
 * and the discounts under them) floats at the bottom of the screen so the box is still in view.
 */
function PageTierBar() {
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
  const top = variant === "tier-bar-top";
  const active = variant === "tier-bar" || top;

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
      <div ref={cardRef} id={TIER_CARD_ID} className={`relative ${variant === "tier-bar" ? "lg:hidden" : ""}`}>
        {burstId !== null ? <span key={burstId} aria-hidden className="animate-card-burst pointer-events-none absolute inset-0 rounded-2xl" /> : null}
        <TierBarCard count={count} title={COPY.allProducts.tierTitle} footer={fillCopy(COPY.benefits.shippingLine, { count: TIERS[0].meals })} rewards="extra" padding="tight" tone={green ? "green" : "white"} />
      </div>
      {/* While a tier is celebrated in the sticky bar at the top, the page behind is dimmed, one layer under that bar (and above the page). It lets taps through */}
      {top ? <div aria-hidden className={`pointer-events-none fixed inset-0 z-9 bg-dark/50 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${green && showMini ? "opacity-100" : "opacity-0"}`} /> : null}
      {/* The floating copy is the bottom variant's. The top variant's lives in the sticky category bar (StickyTierBar) */}
      {top ? null : (
        <>
          {/* Behind a tier reached, like the mini cart's: above the page and its header, below the card */}
          <div aria-hidden className={`fixed inset-0 z-55 bg-dark/50 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${green && showMini ? "opacity-100" : "pointer-events-none opacity-0"}`} />
          <div className={`pointer-events-none fixed inset-x-0 bottom-2 z-56 flex justify-center px-2 ${variant === "tier-bar" ? "lg:hidden" : ""} transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${showMini ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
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
              <TierProgress count={count} compact rewards="extra" tone={green ? "dark" : "white"} />
            </div>
          </div>
        </>
      )}
    </>
  );
}
