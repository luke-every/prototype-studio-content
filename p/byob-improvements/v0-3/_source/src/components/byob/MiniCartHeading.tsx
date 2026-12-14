import type { ReactNode } from "react";
import { Button } from "@/components/shared/Button";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import type { Tier } from "@/lib/byob-tiers";

type Props = {
  count: number;
  current: Tier | undefined;
  next: Tier | undefined;
  toNext: number;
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
 * The top of the mini cart: a small title with how many meals are in the box, the discount the box has now (a standing
 * statement, not the unlock message), and what is left to the next one.
 * New: nothing in every-website does this.
 */
export function MiniCartHeading({ count, current, next, toNext, onView, stacked = false, leading, buttonLabel, expanded, controls }: Props) {
  const copy = COPY.miniCart;
  // Before the first tier the whole line is the push. After it, what the box has (green) then the push to the next tier (dark); on the last tier, just what it has.
  const saving = current
    ? fillCopy(next ? copy.savingNext : copy.savingMax, { percent: current.percent })
    : next
      ? fillCopy(copy.start, { count: toNext, percent: next.percent })
      : "";
  const push = current && next ? fillCopy(copy.pushNext, { count: toNext, nextPercent: next.percent }) : "";
  const button = onView ? (
    <Button variant="grey" className="shrink-0 text-sm font-medium whitespace-nowrap" onClick={onView} aria-expanded={expanded} aria-controls={controls}>
      {buttonLabel ?? copy.viewBox}
    </Button>
  ) : null;
  return (
    <div>
    <div className={`flex ${leading ? "items-center" : "items-start"} justify-between gap-3`}>
      <div className="flex min-w-0 items-center gap-2">
        {/* Folds away sideways when the box is open (the -mr takes back the gap beside it) */}
        {leading ? (
          <div aria-hidden={expanded} className={`shrink-0 overflow-hidden transition-[width,margin,opacity] duration-300 ease-out motion-reduce:transition-none ${expanded ? "-mr-2 w-0 opacity-0" : "w-12 opacity-100"}`}>{leading}</div>
        ) : null}
      <div className="min-w-0">
        {/* 16 on the mobile bar, 18 in the desktop rail */}
        <div className="flex items-baseline gap-2">
          <h2 className={`${stacked || expanded ? "text-2xl font-medium" : "text-base font-medium"} text-dark transition-[font-size] duration-300 motion-reduce:transition-none`}>{copy.title}</h2>
          <span className={`${expanded ? "text-base" : "text-sm"} text-dark/70 transition-[font-size] duration-300 motion-reduce:transition-none`}>{fillCopy(copy.boxCount, { count })}</span>
        </div>
        {/* The standing saving line folds away when the box is open: the tier bar below says it */}
        <div inert={expanded} className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${expanded ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"}`}>
          <p className="-mt-0.5 min-h-0 overflow-hidden pr-4 text-xs font-medium text-dark">
            <span className={current ? "text-savings-green" : ""}>{saving}</span>
            {push ? ` · ${push}` : ""}
          </p>
        </div>
      </div>
      </div>
      {button}
    </div>
    </div>
  );
}
