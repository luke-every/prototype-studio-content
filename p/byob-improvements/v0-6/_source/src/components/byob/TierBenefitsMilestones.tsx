"use client";

import { COPY } from "@/lib/copy";
import { TierMilestoneRow } from "./TierMilestoneRow";
import { toProgressLine } from "./toProgressLine";
import { useBenefits } from "./useBenefits";

/**
 * The tiers as milestones, not dots on a bar: a circle for each with its meal count in it, joined by a line that fills as the box
 * grows, and its discount under it. A tier reached is orange, the next one is ringed so the eye goes to it, the rest are muted.
 * One line above says what is left to the next.
 * New: nothing in every-website does this.
 */
export function TierBenefitsMilestones() {
  const copy = COPY.benefits;
  const { count, state, next } = useBenefits();
  return (
    <section aria-label={copy.sheetTitle} className="rounded-2xl border border-dark/10 bg-white px-4 py-5">
      <p className="px-2 pb-5 text-center text-sm font-medium text-dark">{toProgressLine(state)}</p>
      <TierMilestoneRow count={count} next={next} />
    </section>
  );
}
