import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";

type Props = {
  count: number;
  /** The meals of the tier the box has reached (0 before the first): where the bar starts. */
  from: number;
  /** The meals of the next tier: where the bar ends. One segment per meal between the two. */
  to: number;
};

/**
 * A slim bar along the top edge of the mini cart, one segment per meal on the way to the next tier (10 to start with, then 5 for
 * each tier after), so how many are in and how many are left can be counted at a glance. It starts again at each tier. The card clips it to its rounded corners.
 * New: nothing in every-website does this.
 */
export function MiniCartProgress({ count, from, to }: Props) {
  const total = to - from;
  const filled = count - from;
  return (
    <div
      role="progressbar"
      aria-label={fillCopy(COPY.miniCart.progressLabel, { total: to })}
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={filled}
      className="absolute inset-x-0 top-0 flex h-1.5 gap-0.5"
    >
      {Array.from({ length: total }, (_, index) => (
        <span key={index} className={`h-full flex-1 transition-colors duration-500 ease-out motion-reduce:transition-none ${index < filled ? "bg-signal-orange" : "bg-dark/10"}`} />
      ))}
    </div>
  );
}
