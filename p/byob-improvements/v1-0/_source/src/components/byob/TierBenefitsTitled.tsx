"use client";

import { useState, type ReactNode } from "react";
import { ChevronDownIcon, DeliveryTruckIcon, TagIcon } from "@/components/icons";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { FIXED_COUNTS, TIERS } from "@/lib/byob-tiers";
import { useControl } from "@/lib/studio-controls";
import { CelebrationIcon } from "./BoxCard";
import { FoldRow } from "./MiniCartCelebration";
import { MealIcon } from "./MealIcon";
import { useTierCelebration } from "./useTierCelebration";
import { useTierHeading } from "./useTierHeading";
import { TierPointsBar } from "./TierPointsBar";
import { useBenefits } from "./useBenefits";

/** One benefit: a coloured tile with its icon, the name, a value at the right, and anything after that (the chevron). */
function Row({ icon, title, value, trailing, tile, valueClassName = "text-dark" }: { icon: ReactNode; title: string; value: string; trailing?: ReactNode; tile: string; valueClassName?: string }) {
  return (
    <div className="flex items-center gap-3">
      <span aria-hidden className={`grid size-8 shrink-0 place-items-center rounded-lg ${tile} text-white`}>
        {icon}
      </span>
      <p className="min-w-0 flex-1 text-sm font-medium text-dark">{title}</p>
      <p className={`shrink-0 text-sm font-medium ${valueClassName}`}>{value}</p>
      {trailing}
    </div>
  );
}

/**
 * The benefits under a "Your benefits" title, with the detail folded away. Shut, it is three rows, each a tile, a name and a value: the welcome discount, the free shipping row (from the first tier) and the quantity
 * discount. Tapping the quantity row opens the rest: the tiers as a quiet points bar. Display only.
 * New: nothing in every-website does this. Extends TierPointsBar.
 */
export function TierBenefitsTitled() {
  const copy = COPY.benefits;
  const { count, current } = useBenefits();
  const [open, setOpen] = useState<boolean>(false);
  const held = FIXED_COUNTS[useControl("toastState")] !== undefined;
  const { green, percent, burstId } = useTierCelebration(count, held);
  const { shown, open: headingOpen } = useTierHeading(count, green, percent);
  // The celebration takes the card, as the floating bar's does: dark brown, the orange tag and a large white line, with the rows folded away meanwhile
  const celebrating = green && headingOpen && shown.celebrating;
  const shippingUnlocked = count >= TIERS[0].meals;
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-2xl font-regular text-dark">{copy.sheetTitle}</h2>
      <div className="relative">
      {/* The pulse of the card, in brown to suit the dark card */}
      {burstId !== null ? <span key={burstId} aria-hidden className="animate-card-burst-dark pointer-events-none absolute inset-0 rounded-2xl" /> : null}
      <section aria-label={copy.sheetTitle} className={`overflow-hidden rounded-2xl border border-dark/10 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${celebrating ? "bg-dark" : "bg-white"}`}>
        <FoldRow box open={celebrating}>
          <div className="flex justify-center pt-8 pb-4"><CelebrationIcon tone="orange" /></div>
          <p className="text-balance px-4 pb-8 text-center text-2xl font-medium text-white">{shown.text}</p>
        </FoldRow>
        <FoldRow box open={!celebrating}>
        <div className="p-4">
          <Row tile="bg-dark" icon={<TagIcon size={16} />} title={copy.welcomeTitle} value={copy.welcomeValue} />
        </div>
        <div className="border-t border-dark/10 p-4">
          <Row
            tile="bg-savings-green"
            icon={<DeliveryTruckIcon size={16} />}
            title={copy.shippingTitle}
            value={shippingUnlocked ? copy.shippingUnlocked : fillCopy(copy.shippingValue, { count: TIERS[0].meals })}
            valueClassName={shippingUnlocked ? "text-savings-green" : undefined}
          />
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
            tile="bg-signal-orange"
            icon={<MealIcon size={16} />}
            title={copy.splitHeadline}
            // The extra discount the box has now; before the first tier, what it can reach
            value={current ? fillCopy(copy.quantityValue, { percent: current.percent }) : fillCopy(copy.splitValue, { percent: TIERS[TIERS.length - 1].percent })}
            trailing={<ChevronDownIcon size={12} className={`shrink-0 text-dark transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "rotate-180" : ""}`} />}
          />
        </button>
        {/* Within three meals of a tier: what is left to it, centred under the quantity row (desktop card only; the floating bar says it on small screens) */}
        <FoldRow open={headingOpen && !shown.celebrating} className="max-lg:hidden">
          <p role="status" className="px-4 pb-4 text-center text-sm text-dark">{shown.text}</p>
        </FoldRow>
        <div id="benefits-titled-details" inert={!open} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
          <div className="min-h-0 overflow-hidden">
            <div className="px-4 pt-2 pb-4">
              <TierPointsBar count={count} quiet />
            </div>
          </div>
        </div>
        </FoldRow>
      </section>
      </div>
    </div>
  );
}
