"use client";

import { useState, type ReactNode } from "react";
import { ChevronDownIcon, TagIcon } from "@/components/icons";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { TIERS } from "@/lib/byob-tiers";
import { MealIcon } from "./MealIcon";
import { TierPointsBar } from "./TierPointsBar";
import { useBenefits } from "./useBenefits";

/** One benefit: an orange tile with its icon, the name, a value at the right, and anything after that (the chevron). */
function Row({ icon, title, value, trailing }: { icon: ReactNode; title: string; value: string; trailing?: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-lg bg-signal-orange text-white">
        {icon}
      </span>
      <p className="min-w-0 flex-1 text-sm font-medium text-dark">{title}</p>
      <p className="shrink-0 text-sm font-medium text-dark">{value}</p>
      {trailing}
    </div>
  );
}

/**
 * The benefits under a "Your benefits" title, with the detail folded away. Shut, it is two rows: the welcome discount and the quantity
 * discount, each a tile, a name and a value. Tapping the quantity row opens the rest: the tiers as a quiet points bar and the free
 * shipping from the first tier, as one centred line. Display only.
 * New: nothing in every-website does this. Extends TierPointsBar.
 */
export function TierBenefitsTitled() {
  const copy = COPY.benefits;
  const { count } = useBenefits();
  const [open, setOpen] = useState<boolean>(false);
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-2xl font-medium text-dark">{copy.sheetTitle}</h2>
      <section aria-label={copy.sheetTitle} className="overflow-hidden rounded-2xl border border-dark/10 bg-white">
        <div className="p-4">
          <Row icon={<TagIcon size={16} />} title={copy.welcomeTitle} value={copy.welcomeValue} />
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="benefits-titled-details"
          aria-label={open ? copy.hide : copy.show}
          onClick={() => setOpen((now) => !now)}
          className="block w-full cursor-pointer border-t border-dark/10 p-4 text-left"
        >
          <Row
            icon={<MealIcon size={16} />}
            title={copy.splitHeadline}
            value={fillCopy(copy.splitValue, { percent: TIERS[TIERS.length - 1].percent })}
            trailing={<ChevronDownIcon size={12} className={`shrink-0 text-dark transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />}
          />
        </button>
        <div id="benefits-titled-details" inert={!open} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="min-h-0 overflow-hidden">
            <div className="flex flex-col gap-4 px-4 pt-2 pb-4">
              <TierPointsBar count={count} quiet />
              <p className="text-center text-sm text-dark">{fillCopy(copy.shippingLine, { count: TIERS[0].meals })}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
