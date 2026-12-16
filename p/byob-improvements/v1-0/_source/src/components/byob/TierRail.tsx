"use client";

import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { FIXED_COUNTS, TIERS } from "@/lib/byob-tiers";
import { useHeaderScrolls } from "@/lib/scrollsHeaderAway";
import { useControl } from "@/lib/studio-controls";
import { TierBenefitsTitled } from "./TierBenefitsTitled";
import { TierBarCard } from "./TierBarCard";
import { useBoxCount } from "./useBoxCount";
import { useTierCelebration } from "./useTierCelebration";

/**
 * The tier bar on the page at desktop width, with the mini cart's sticky behaviour and no mini cart: a quarter-width column beside
 * the meals that sticks under the category bar, holding the tier card (heading, bar, divider, free shipping), or the "Your benefits" card on that variant. The meal picture flies
 * into it when a meal is added. Hidden below desktop width, where the card sits in the page and floats at the bottom instead.
 * New: nothing in every-website does this. Follows the layout of MiniCartRail.
 */
export function TierRail() {
  const headerScrolls = useHeaderScrolls();
  const benefits = useControl("variant") === "tier-bar-v2";
  const held = FIXED_COUNTS[useControl("toastState")] !== undefined;
  const count = useBoxCount();
  const { green, burstId } = useTierCelebration(count, held);
  return (
    <aside aria-label={benefits ? COPY.benefits.sheetTitle : COPY.allProducts.tierTitle} className={`relative hidden self-start lg:sticky lg:z-56 ${benefits ? "" : "lg:mt-50"} lg:block ${headerScrolls ? "lg:top-[calc(6rem+var(--header-reveal,0px))]" : "lg:top-34"}`}>
      <div data-box-target="bar" className="relative">
        {/* The benefits card pulses by itself */}
        {burstId !== null && !benefits ? <span key={burstId} aria-hidden className="animate-card-burst pointer-events-none absolute inset-0 rounded-2xl" /> : null}
        {benefits ? <TierBenefitsTitled /> : <TierBarCard count={count} title={COPY.allProducts.tierTitle} footer={fillCopy(COPY.benefits.shippingLine, { count: TIERS[0].meals })} rewards="extra" padding="tight" tone={green ? "green" : "white"} />}
      </div>
    </aside>
  );
}
