import type { ReactNode } from "react";
import { TierProgress } from "./TierProgress";

type Props = {
  count: number;
  /** The statement above the bar, centred: what the box has earned or what it needs next. Left out, it is just the bar. */
  title?: string;
  /** A note under the bar, after a hairline divider, centred: what the box gets besides the discounts. */
  footer?: string;
  /** A big icon centred above the statement, for a celebration. It folds away with it. */
  icon?: ReactNode;
  /** Whether the statement is up. When it goes, its row folds to nothing and the card gets shorter; when it comes, the card grows. */
  showTitle?: boolean;
  /** What goes under each marker: free shipping with the first discount, or each discount on its own as "10% off". */
  rewards?: "shipping" | "discount" | "extra";
  /** `tight` is 12px top and bottom and 24px at the sides, for a card that floats; the default is 16px top and bottom, with the bar padded 16px at the sides. */
  padding?: "default" | "tight";
  /** `white` is a white card with a hairline border; `dark` is for a dark surface: no fill and no border, white text; `green` is for a tier just reached: the card turns the savings green and gives a small pop. */
  tone?: "light" | "green" | "white" | "dark";
  /** For where it floats or sits: a border, a shadow, a width. */
  className?: string;
};

/**
 * The one tier bar design: the box's meals along 10, 15, 20 and 25 in a light brown card, each marker named by its meal count
 * with its reward under it. The page, the sticky card, the toast and the expanded mini cart all draw this, so the bar looks the
 * same wherever it appears.
 * New: nothing in every-website does this.
 */
export function TierBarCard({ count, title, footer, showTitle = true, icon, rewards = "shipping", padding = "default", tone = "light", className = "" }: Props) {
  const tight = padding === "tight";
  const green = tone === "green";
  return (
    <div className={`rounded-2xl transition-colors duration-300 motion-reduce:transition-none ${green ? "animate-card-pop bg-pastel-green" : tone === "white" ? "border border-dark/10 bg-white" : tone === "dark" ? "" : "bg-light-brown"} ${tight ? (footer ? "px-6 pt-4 pb-3" : "px-6 py-3") : "py-4"} ${className}`}>
      {title !== undefined ? (
        // Collapses by animating the row from 1fr to 0fr, with inert while closed
        <div
          inert={!showTitle}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${showTitle ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="min-h-0 overflow-hidden">
            {icon ? <div className="flex justify-center pt-1 pb-3">{icon}</div> : null}
            <p className={`${tight ? "px-4 pb-3" : "px-4 pb-4"} text-balance text-center ${icon ? "text-base" : "text-sm"} font-medium text-dark`}>{title}</p>
          </div>
        </div>
      ) : null}
      <TierProgress count={count} tone={tone} anchor="meals" rewards={rewards} flush={tight} />
      {footer ? <p className={`mt-3 border-t border-dark/10 pt-3 text-center text-sm text-dark ${tight ? "" : "mx-4"}`}>{footer}</p> : null}
    </div>
  );
}
