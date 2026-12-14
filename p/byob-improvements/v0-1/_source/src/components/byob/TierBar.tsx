"use client";

import { useEffect, useRef, useState } from "react";
import { useWebCartStore } from "@/store/useWebCartStore";
import { COPY } from "@/lib/copy";
import { FIXED_COUNTS } from "@/lib/byob-tiers";
import { useControl } from "@/lib/studio-controls";
import { TierBarCard } from "./TierBarCard";
import { TierProgress } from "./TierProgress";
import { useBoxCount } from "./useBoxCount";
import { useTierCelebration } from "./useTierCelebration";

/**
 * The tier bar on the page: on the "Tier bar on the page" variant it sits between the search and categories and the first
 * category; `always` draws the plain bar anywhere else, as in the expanded mini cart.
 * New: nothing in every-website does this.
 */
export function TierBar({ always = false }: { always?: boolean }) {
  return always ? <PlainTierBar /> : <PageTierBar />;
}

/** The plain bar, as the expanded mini cart draws it. */
function PlainTierBar() {
  return <TierBarCard count={useBoxCount()} />;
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
  const { green, burstId } = useTierCelebration(count, held);
  const cardRef = useRef<HTMLDivElement | null>(null);
  // True once the bar has gone up past the top of the screen (not while it is still below the fold)
  const [scrolledPast, setScrolledPast] = useState<boolean>(false);
  const active = variant === "tier-bar";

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
      <div ref={cardRef} className="relative">
        {burstId !== null ? <span key={burstId} aria-hidden className="animate-card-burst pointer-events-none absolute inset-0 rounded-2xl" /> : null}
        <TierBarCard count={count} title={COPY.allProducts.tierTitle} rewards="discount" padding="tight" tone={green ? "green" : "light"} />
      </div>
      <div className={`pointer-events-none fixed inset-x-0 bottom-2 z-40 flex justify-center px-2 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${showMini ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}>
        <div
          role="status"
          inert={!showMini}
          className={`pointer-events-auto w-full max-w-80 rounded-2xl px-6 pt-3 pb-2 shadow-xl transition-colors duration-300 motion-reduce:transition-none ${green ? "bg-pastel-green" : "bg-light-brown"}`}
        >
          <TierProgress count={count} compact rewards="discount" tone={green ? "green" : "light"} />
        </div>
      </div>
    </>
  );
}
