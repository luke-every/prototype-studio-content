import Image from "next/image";
import type { SlotMeal } from "./toSlotMeals";

/** From the top card down: how each is turned and nudged, so the stack looks hand-placed. Written out so Tailwind sees every class. */
const LOOK = [
  "z-30 rotate-0",
  "z-20 rotate-[9deg] translate-x-0.5",
  "z-10 -rotate-[11deg] -translate-x-0.5",
];

type Props = {
  /** Every meal in the box, oldest first. Only the last three show. */
  meals: SlotMeal[];
};

/**
 * A tiny stack of the box's latest recipes as circles, offset like photos on a table. The newest is on top; a meal added drops a new card onto
 * the stack and the others settle back. Three show at a time.
 * New: nothing in every-website does this.
 */
export function MiniCartStack({ meals }: Props) {
  const start = Math.max(0, meals.length - 3);
  const shown = meals.slice(start);
  return (
    <div aria-hidden data-box-target="stack" className="relative size-12 shrink-0">
      {shown.length === 0 ? <span className="absolute inset-1 rounded-full border border-dashed border-dark/20" /> : null}
      {/* Keyed by place in the box, so a card stays put as it moves down the stack and only a new one animates in */}
      {shown.map((meal, i) => (
        <span
          key={start + i}
          className={`absolute inset-1 overflow-hidden rounded-full border-2 border-white bg-light-grey shadow-sm transition-[transform,opacity] duration-300 ease-out starting:-translate-y-3 starting:scale-75 starting:opacity-0 motion-reduce:transition-none ${LOOK[shown.length - 1 - i]}`}
        >
          {meal.imageUrl ? <Image src={meal.imageUrl} alt="" fill sizes="48px" className="object-cover" /> : null}
        </span>
      ))}
    </div>
  );
}
