"use client";

import { useState } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { TIERS } from "@/lib/byob-tiers";
import { TierMilestoneRow } from "./TierMilestoneRow";

/** One discount, said as how it works: a dot, its name and, under it, what it gives. */
function Line({ dot, title, sub }: { dot: string; title: string; sub: string }) {
  return (
    <div className="flex items-start gap-3">
      <span aria-hidden className={`mt-1.5 size-3 shrink-0 rounded-full ${dot}`} />
      <div className="min-w-0">
        <p className="text-sm font-medium text-dark">{title}</p>
        <p className="text-xs text-light-text">{sub}</p>
      </div>
    </div>
  );
}

/**
 * The benefits card with progressive disclosure across both discounts, about how they work and not where the box stands. Shut, it
 * is the two discounts in a line each: the welcome discount (20% off your first order) and the quantity discount (up to 25% extra, the
 * more meals you add). Open, it adds the tiers as they are (10, 15, 20, 25 meals and what each gives, none marked as reached). Display only.
 * New: nothing in every-website does this. Extends TierBenefitsDisclosure.
 */
export function TierBenefitsDisclosureBoth() {
  const copy = COPY.benefits;
  const [open, setOpen] = useState<boolean>(false);
  return (
    <section aria-label={copy.sheetTitle} className="rounded-2xl border border-dark/10 bg-white">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="benefits-both-details"
        aria-label={open ? copy.hide : copy.show}
        onClick={() => setOpen((now) => !now)}
        className="flex w-full cursor-pointer items-start gap-3 px-6 py-4 text-left"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <Line dot="bg-savings-green" title={copy.welcomeTitle} sub={copy.welcomeSub} />
          <Line dot="bg-signal-orange" title={copy.quantityTitle} sub={fillCopy(copy.bothQuantitySub, { percent: TIERS[TIERS.length - 1].percent })} />
        </div>
        <ChevronDownIcon size={12} className={`mt-1.5 shrink-0 text-dark transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />
      </button>
      <div id="benefits-both-details" inert={!open} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="border-t border-dark/10 px-4 pt-5 pb-5">
            <TierMilestoneRow count={0} next={null} neutral />
          </div>
        </div>
      </div>
    </section>
  );
}
