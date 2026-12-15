import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { TIERS, type Tier } from "@/lib/byob-tiers";

type Props = {
  count: number;
  /** The next tier, ringed so the eye goes to it (null at the top). */
  next: Tier | null;
  /** `false` holds the row back: the circles are out of sight and the lines empty, until it turns true and they spring in one after another. Left out, the row just shows. */
  seen?: boolean;
  /** Smaller labels, for a row that sits in a narrow column. */
  compact?: boolean;
  /** Shows the tiers as they are, not where the box is: every circle the same, no orange, no ring, nothing filled. */
  neutral?: boolean;
};

/**
 * The tiers as numbered milestones: a circle for each with its meal count in it, joined by a line that fills as the box grows, and its
 * discount under it. A tier reached is orange, the next one is ringed, the rest are muted. Shared by the milestone cards.
 * New: nothing in every-website does this.
 */
export function TierMilestoneRow({ count, next, seen = true, compact = false, neutral = false }: Props) {
  const copy = COPY.benefits;
  return (
    <div className="relative">
      {/* The line between the circles, each stretch filling by how far the box has come along it */}
      {TIERS.slice(0, -1).map((tier, index) => {
        const along = neutral ? 0 : Math.min(1, Math.max(0, (count - tier.meals) / (TIERS[index + 1].meals - tier.meals)));
        return (
          <div key={tier.meals} aria-hidden className="absolute top-4 h-0.5 -translate-y-1/2 bg-dark/10" style={{ left: `${12.5 + 25 * index}%`, width: "25%" }}>
            <div className="h-full bg-signal-orange transition-[width] duration-700 ease-out motion-reduce:transition-none" style={{ width: seen ? `${along * 100}%` : "0%", transitionDelay: `${400 + index * 160}ms` }} />
          </div>
        );
      })}
      <ol className="relative grid grid-cols-4">
        {TIERS.map((tier, index) => {
          const reached = !neutral && count >= tier.meals;
          const isNext = !neutral && next?.meals === tier.meals;
          return (
            <li key={tier.meals} className="flex flex-col items-center gap-2 text-center">
              <span
                className={`grid size-8 place-items-center rounded-full text-sm font-medium transition-[background-color,box-shadow,scale,opacity] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none ${
                  reached ? "bg-signal-orange text-white" : isNext ? "bg-white text-dark ring-2 ring-signal-orange ring-offset-2 ring-offset-white" : neutral ? "bg-light-brown text-dark" : "bg-light-brown text-dark/50"
                } ${seen ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                style={{ transitionDelay: seen ? `${index * 160}ms` : "0ms" }}
              >
                {tier.meals}
              </span>
              <span className="sr-only">{fillCopy(copy.mealsCount, { count: tier.meals })}</span>
              <span
                className={`${compact ? "text-xs" : "text-sm"} whitespace-nowrap transition-opacity duration-500 motion-reduce:transition-none ${reached || isNext || neutral ? "font-medium text-dark" : "text-light-text"} ${seen ? "opacity-100" : "opacity-0"}`}
                style={{ transitionDelay: seen ? `${300 + index * 160}ms` : "0ms" }}
              >
                {fillCopy(copy.tierRewardShort, { percent: tier.percent })}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
