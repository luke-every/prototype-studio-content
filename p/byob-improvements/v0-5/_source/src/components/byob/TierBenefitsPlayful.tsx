"use client";

import { useEffect, useRef, useState } from "react";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { TIERS, toBarFill, toMarkerPosition } from "@/lib/byob-tiers";
import { CelebrationIcon } from "./BoxCard";
import { useBenefits } from "./useBenefits";

/**
 * The benefits card made to draw the eye: when it scrolls into view it pops in, the bar fills up from nothing to where the box is,
 * and the markers spring in one after the other with their discounts.
 * New: nothing in every-website does this.
 */
export function TierBenefitsPlayful() {
  const copy = COPY.benefits;
  const { count } = useBenefits();
  const ref = useRef<HTMLElement | null>(null);
  // True once the card has come into view (it stays true, so the entrance plays once)
  const [seen, setSeen] = useState<boolean>(false);
  useEffect(() => {
    const card = ref.current;
    if (!card) return;
    const watcher = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { threshold: 0.4 });
    watcher.observe(card);
    return () => watcher.disconnect();
  }, []);
  return (
    <section
      ref={ref}
      aria-label={copy.sheetTitle}
      className={`rounded-2xl border border-dark/10 bg-white px-6 py-5 transition-[opacity,translate,scale] duration-700 ease-[cubic-bezier(0.2,0.9,0.3,1.2)] motion-reduce:transition-none ${seen ? "translate-y-0 scale-100 opacity-100" : "translate-y-6 scale-95 opacity-0"}`}
    >
      <div className="flex items-center gap-3">
        <div className={seen ? "animate-ring-pop" : ""} style={{ animationDelay: "400ms" }}>
          <CelebrationIcon tone="orange" tilted={false} />
        </div>
        <div className="min-w-0">
          <h2 className="text-sm font-medium text-dark">{copy.playfulTitle}</h2>
          <p className="text-xs text-light-text">{copy.splitSub}</p>
        </div>
      </div>
      <div className="mt-6 px-1">
        <div className="relative h-3 rounded-full bg-dark/10">
          <div className="h-full rounded-full bg-signal-orange transition-[width] duration-[1400ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none" style={{ width: seen ? `${toBarFill(count) * 100}%` : "0%", transitionDelay: "300ms" }} />
          {TIERS.map((tier, index) => (
            <span
              key={tier.meals}
              className={`absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white transition-[scale,opacity,background-color] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${count >= tier.meals ? "bg-signal-orange" : "bg-light-grey-3"} ${seen ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
              style={{ left: `${toMarkerPosition(index) * 100}%`, transitionDelay: `${500 + index * 160}ms` }}
            />
          ))}
        </div>
        <div className="relative mt-3 h-10">
          {TIERS.map((tier, index) => (
            <div
              key={tier.meals}
              className={`absolute w-24 -translate-x-1/2 text-center transition-[opacity,translate] duration-500 ease-out motion-reduce:transition-none ${seen ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
              style={{ left: `${toMarkerPosition(index) * 100}%`, transitionDelay: `${600 + index * 160}ms` }}
            >
              <p className="text-sm font-medium whitespace-nowrap text-dark">{fillCopy(copy.mealsCount, { count: tier.meals })}</p>
              <p className="text-xs whitespace-nowrap text-light-text">{fillCopy(copy.tierRewardShort, { percent: tier.percent })}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
