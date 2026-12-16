import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import type { Tier } from "@/lib/byob-tiers";

type Props = {
  show: boolean;
  count: number;
  /** The tier the box has reached (none before the first) and the next one: the progress bar runs between their meal counts. */
  current: Tier | undefined;
  next: Tier;
};

/**
 * The "N more to go!" bubble over the mini cart's progress bar: a dark tooltip with a pointer, centred on the segment for the
 * meal that triggers it. `count` is the box's count when it appeared, so the words and place hold while it fades out. Segments are equal, so its centre is (meals into this stretch - 0.5) / segments along the card. Sits
 * above the card, so draw it inside the card's `relative` wrapper.
 * New: nothing in every-website does this.
 */
export function MiniCartNudge({ show, count, current, next }: Props) {
  const from = current?.meals ?? 0;
  return (
    <div
      role="status"
      style={{ left: `${((count - from - 0.5) / (next.meals - from)) * 100}%` }}
      className={`pointer-events-none absolute bottom-full z-20 mb-2 -translate-x-1/2 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${show ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
    >
      <p className="relative whitespace-nowrap rounded-xl bg-dark px-3 py-2 text-sm font-medium text-white">
        {fillCopy(COPY.miniCart.nudge, { count: next.meals - count })}
        <span aria-hidden className="absolute left-1/2 top-full -mt-1 size-2 -translate-x-1/2 rotate-45 rounded-xs bg-dark" />
      </p>
    </div>
  );
}
