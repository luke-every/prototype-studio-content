import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { TIERS, toBarFill, toMarkerPosition } from "@/lib/byob-tiers";

type Props = {
  count: number;
  /** Percent labels only, for a bar that is always on screen. */
  compact?: boolean;
  /** `light` sits on a light brown card, `white` on a white one, `dark` on a dark one. */
  tone?: "light" | "dark" | "green" | "white";
  /** `meals` anchors each marker on its meal count, with the reward (discount, and free shipping at the first tier) under it. */
  anchor?: "percent" | "meals";
  /** What goes under each marker: with `meals` anchors, `shipping` adds free shipping at the first tier; `discount` is "10% off", "15% off", and so on; `extra` is "Extra 10%", "Extra 15%", for where the first order's 20% is already there. */
  rewards?: "shipping" | "discount" | "extra";
  /** No side padding of its own, for a card that sets its own. */
  flush?: boolean;
};

/** A position along the bar, 0 to 1, as a CSS percentage. */
const along = (fraction: number) => `${fraction * 100}%`;

/**
 * The discount tiers as one bar, with the box's meals along it and each tier's discount (and meal count) under its marker.
 * New: nothing in every-website does this. Replaces the old per-meal savings bar (percent labels only), which never said
 * where the box was or how many meals a tier took.
 */
export function TierProgress({ count, compact = false, tone = "dark", anchor = "percent", rewards = "shipping", flush = false }: Props) {
  const dark = tone === "dark";
  const byMeals = anchor === "meals";
  const fill = toBarFill(count);
  return (
    <div className={compact || flush ? "" : "px-4"}>
      <div className={`relative h-2 rounded-full ${dark ? "bg-white/20" : "bg-dark/10"}`}>
        <div
          className="h-full rounded-full bg-signal-orange transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: along(fill) }}
        />
        {TIERS.map((tier, index) => {
          const reached = count >= tier.meals;
          return (
            <span
              key={tier.meals}
              className={`absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 transition-colors duration-500 motion-reduce:transition-none ${dark ? "ring-dark" : tone === "green" ? "ring-pastel-green" : tone === "white" ? "ring-white" : "ring-light-brown"} ${reached ? "bg-signal-orange" : "bg-light-grey-3"}`}
              style={{ left: along(toMarkerPosition(index)) }}
            />
          );
        })}
      </div>
      {/* The labels are absolute, so the row is as tall as its lines: two (meals, discount), or three where "10% + free shipping" wraps */}
      <div className={`relative mt-2 ${byMeals ? (rewards !== "shipping" ? "h-8" : "h-12") : compact ? "h-4" : "h-8"}`}>
        {TIERS.map((tier, index) => {
          const reached = count >= tier.meals;
          if (byMeals) {
            const reward = rewards === "extra" ? COPY.boxToast.tierRewardExtra : rewards === "discount" ? COPY.boxToast.tierRewardOff : index === 0 && tier.freeShipping ? COPY.boxToast.tierRewardShipping : COPY.boxToast.tierReward;
            return (
              <div key={tier.meals} className="absolute w-24 -translate-x-1/2 text-center" style={{ left: along(toMarkerPosition(index)) }}>
                <p className={`text-xs font-medium whitespace-nowrap ${dark ? "text-white" : "text-dark"}`}>{fillCopy(COPY.boxToast.tierMeals, { count: tier.meals })}</p>
                <p className={`text-xs ${dark ? "text-white/70" : "text-light-text"}`}>{fillCopy(reward, { percent: tier.percent })}</p>
              </div>
            );
          }
          return (
            <div key={tier.meals} className="absolute -translate-x-1/2 text-center" style={{ left: along(toMarkerPosition(index)) }}>
              <p className={`text-xs font-medium whitespace-nowrap ${reached ? (dark ? "text-white" : "text-dark") : dark ? "text-light-grey-3" : "text-light-text"}`}>{rewards === "extra" ? fillCopy(COPY.boxToast.tierRewardExtra, { percent: tier.percent }) : rewards === "discount" ? fillCopy(COPY.boxToast.tierRewardOff, { percent: tier.percent }) : `${tier.percent}%`}</p>
              {compact ? null : <p className={`text-xs whitespace-nowrap ${dark ? "text-light-grey-3" : "text-light-text"}`}>{fillCopy(COPY.boxToast.tierMeals, { count: tier.meals })}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
