"use client";

import { COPY } from "@/lib/copy";
import { TierPointsBar } from "./TierPointsBar";
import { useBenefits } from "./useBenefits";

/**
 * A title and subhead (the quantity discount, and what it means) over the progress bar, with each tier's meal count in its point: the markers are pills with 10, 15, 20 and 25 in them, so the bar
 * and its labels are one thing, and the extra discount is a small line under each ("Extra 10%"). A tier reached is orange with white text.
 * New: nothing in every-website does this. Extends TierProgressV2.
 */
export function TierBenefitsBarPercent() {
  const copy = COPY.benefits;
  const { count } = useBenefits();
  return (
    <section aria-label={copy.sheetTitle} className="rounded-2xl border border-dark/10 bg-white p-4">
      <div>
        <p className="text-sm font-medium text-dark">{copy.splitHeadline}</p>
        <p className="text-xs text-light-text">{copy.splitSub}</p>
      </div>
      <div className="mt-3">
        <TierPointsBar count={count} />
      </div>
    </section>
  );
}
