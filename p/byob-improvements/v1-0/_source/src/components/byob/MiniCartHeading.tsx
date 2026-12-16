"use client";

import { useState, type ReactNode } from "react";
import { ChevronDownIcon } from "@/components/icons";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import type { Tier } from "@/lib/byob-tiers";
import { toBoxLabel } from "./toBoxLabel";

type Props = {
  count: number;
  /** How many of the count are add-ons: the bar says "10 meals, 1 addon". The rail (stacked) keeps the bare number. */
  addons?: number;
  current: Tier | undefined;
  next: Tier | undefined;
  /** Left out for a heading whose button is somewhere else, such as the rail's at the bottom of its card. */
  onView?: () => void;
  /** The rail has room for the button on its own row. */
  stacked?: boolean;
  /** Something to the left of the title, such as the stack of recipe pictures. */
  leading?: ReactNode;
  /** Replaces "View box" when the button does something else, such as folding a list away. */
  buttonLabel?: string;
  /** For a button that opens and closes a region. */
  expanded?: boolean;
  controls?: string;
};

/**
 * The top of the mini cart: the title with the number of meals in the box beside it (in the desktop rail, far right, in the style of the counts beside the category titles), the discount the box has now under it (a standing
 * statement, not the unlock message) and, far right, a chevron that opens and closes the box. What is left to the
 * next tier is the message above the card's job. The meal count and the saving share one size, and the picture stack folds away while the box is open.
 * New: nothing in every-website does this.
 */
export function MiniCartHeading({ count, addons = 0, current, next, onView, stacked = false, leading, buttonLabel, expanded, controls }: Props) {
  const copy = COPY.miniCart;
  // What the box has (green), under the title once a tier is reached
  const saving = current ? fillCopy(next ? copy.savingNext : copy.savingMax, { percent: current.percent }) : "";
  // Keeps its words while it folds away
  const [kept, setKept] = useState<string>(saving);
  if (saving && saving !== kept) setKept(saving);
  const button = onView ? (
    <button
      type="button"
      aria-label={buttonLabel ?? copy.viewBox}
      aria-expanded={expanded}
      aria-controls={controls}
      onClick={onView}
      className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-dark transition-colors hover:bg-dark/6"
    >
      <ChevronDownIcon size={12} className={`transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${expanded ? "rotate-180" : ""}`} />
    </button>
  ) : null;
  return (
    <div>
    <div className={`flex ${leading ? "items-center" : "items-start"} justify-between gap-3`}>
      <div className={`flex min-w-0 items-center gap-2 ${stacked ? "flex-1" : ""}`}>
        {/* Folds away sideways while the box is open, on the box's own move (the -mr takes back the gap beside it) */}
        {leading ? (
          <div aria-hidden={expanded} className={`shrink-0 overflow-hidden transition-[width,margin,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${expanded ? "-mr-2 w-0 opacity-0" : "w-12 opacity-100"}`}>{leading}</div>
        ) : null}
        <div className={`min-w-0 ${stacked ? "flex-1" : ""}`}>
          {/* 16 on the mobile bar, 24 in the desktop rail, where the count sits far right at 22, like the category counts */}
          <div className={`flex items-baseline gap-2 ${stacked ? "justify-between" : ""}`}>
            <h2 className={`${stacked ? "text-2xl" : expanded ? "text-xl" : "text-base"} font-medium text-dark transition-[font-size] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none`}>{copy.title}</h2>
            <p className={stacked ? "text-[22px] font-regular text-light-text" : "text-sm text-dark/70"}>{stacked ? fillCopy(copy.boxCount, { count }) : toBoxLabel(count, addons)}</p>
          </div>
          {/* Folds open under the title when a tier is reached */}
          <div aria-hidden={!saving} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${saving ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <p className="-mt-0.5 min-h-0 overflow-hidden text-sm text-savings-green">{kept}</p>
          </div>
        </div>
      </div>
      {button}
    </div>
    </div>
  );
}
