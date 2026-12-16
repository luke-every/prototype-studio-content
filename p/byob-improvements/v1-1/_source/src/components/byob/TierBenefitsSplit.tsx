"use client";

import { useEffect, useRef, useState } from "react";
import { TagIcon } from "@/components/icons";
import { COPY } from "@/lib/copy";
import { MealIcon } from "./MealIcon";
import { TierMilestoneRow } from "./TierMilestoneRow";
import { useBenefits } from "./useBenefits";

/**
 * One card in two parts, both in the same form: a small orange tile with an icon, a headline and a subhead. The first is what every
 * first order gets (a tag, "20% off your first order"). The second is the quantity discount (a bowl, "Quantity discount", "the more you
 * add, the more discount"), with the tiers under it as numbered milestones that spring in when the card scrolls into view. It only
 * displays: no line telling the person what to do next.
 * New: nothing in every-website does this. Extends TierMilestoneRow and the celebration tag icon.
 */
export function TierBenefitsSplit() {
  const copy = COPY.benefits;
  const { count, next } = useBenefits();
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
    <section ref={ref} aria-label={copy.sheetTitle} className="overflow-hidden rounded-2xl border border-dark/10 bg-white">
      <div className="flex items-center gap-3 px-6 py-4">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-signal-orange text-white">
          <TagIcon size={20} />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-medium text-dark">{copy.headlineBase}</p>
          <p className="text-xs text-light-text">{copy.welcomeTitle}</p>
        </div>
      </div>
      <div className="border-t border-dark/10 px-6 pt-4 pb-5">
        <div className="flex items-center gap-3">
          <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-xl bg-signal-orange text-white">
            <MealIcon size={20} />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-dark">{copy.splitHeadline}</p>
            <p className="text-xs text-light-text">{copy.splitSub}</p>
          </div>
        </div>
        {/* The milestones run the full width of the card, centred under the copy */}
        <div className="mt-5 -mx-2">
          <TierMilestoneRow count={count} next={next} seen={seen} />
        </div>
      </div>
    </section>
  );
}
