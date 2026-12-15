import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { TIERS, toBarFill, toMarkerPosition } from "@/lib/byob-tiers";

/** A position along the line, 0 to 1, as a CSS percentage. */
const along = (fraction: number) => `${fraction * 100}%`;
/** Half a pill: the first and last points are centred this far in, so their outer edges sit on the card's content edges. */
const HALF_PILL = "1.25rem";
/** Where a tier's point is, with the first at the left edge and the last at the right. */
const pointAt = (index: number) => `calc(${HALF_PILL} + (100% - 2 * ${HALF_PILL}) * ${index / (TIERS.length - 1)})`;

type Props = {
  count: number;
  /** One level down: a thinner line, smaller pills and plain grey labels, for a bar that sits under rows and should not compete with them. The line also runs on past the first and last pill, to the edges, and the labels are centred under their pills. */
  quiet?: boolean;
};

/**
 * The tiers as a progress bar with the meal count in each point (a pill: 10, 15, 20, 25) and the extra discount under it ("Extra 10%"). The
 * line runs from the first pill to the last and the outer edges sit on the content edges of whatever it is in. A tier reached is orange.
 * New: nothing in every-website does this. Extends TierProgressV2.
 */
export function TierPointsBar({ count, quiet = false }: Props) {
  const copy = COPY.benefits;
  // How far along the line, 0 to 1: from the first tier's meals to the last's
  const onLine = Math.min(1, Math.max(0, (count - TIERS[0].meals) / (TIERS[TIERS.length - 1].meals - TIERS[0].meals)));
  return (
    <div>
      <div className={`relative ${quiet ? "h-6" : "h-7"}`}>
        {/* Quiet: the line fills the width, with half a step beyond the first and last point. Otherwise it runs from the first point to the last */}
        <div className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-dark/10 ${quiet ? "inset-x-0 h-1" : "inset-x-5 h-2"}`}>
          <div className="h-full rounded-full bg-signal-orange transition-[width] duration-500 ease-out motion-reduce:transition-none" style={{ width: along(quiet ? toBarFill(count) : onLine) }} />
        </div>
        {TIERS.map((tier, index) => {
          const reached = count >= tier.meals;
          return (
            <span
              key={tier.meals}
              className={`absolute top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-xs ring-4 ring-white ${quiet ? "h-6 min-w-8 px-1" : "h-7 min-w-10 px-2 font-medium"} transition-colors duration-500 motion-reduce:transition-none ${reached ? "bg-signal-orange text-white" : "bg-light-brown text-dark"}`}
              style={{ left: quiet ? along(toMarkerPosition(index)) : pointAt(index) }}
            >
              {tier.meals}
            </span>
          );
        })}
      </div>
      {/* The discounts, under their points */}
      <div className={`relative h-4 ${quiet ? "mt-2" : "mt-4"}`}>
        {TIERS.map((tier, index) => {
          // The first label starts on the card's content edge and the last ends on it, so none reaches into the padding
          const place = quiet ? { left: along(toMarkerPosition(index)), translate: "-50%" } : index === 0 ? { left: 0 } : index === TIERS.length - 1 ? { right: 0 } : { left: pointAt(index), translate: "-50%" };
          return (
            <p key={tier.meals} className={`absolute text-xs whitespace-nowrap ${quiet ? "text-center" : index === 0 ? "text-left" : index === TIERS.length - 1 ? "text-right" : "text-center"} ${count >= tier.meals && !quiet ? "font-medium text-dark" : "text-light-text"}`} style={place}>
              {fillCopy(copy.tierRewardShort, { percent: tier.percent })}
            </p>
          );
        })}
      </div>
    </div>
  );
}
