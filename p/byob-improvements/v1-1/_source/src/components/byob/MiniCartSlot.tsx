import Image from "next/image";
import { TrashIcon } from "@/components/icons";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { openBoxMeal } from "@/lib/box-meal";
import { TIERS, type Tier } from "@/lib/byob-tiers";
import type { SlotMeal } from "./toSlotMeals";

/** Free shipping unlocks here, so only this tier's slot says it. */
const FREE_SHIPPING_TIER = TIERS.find((tier) => tier.freeShipping);

type Props = {
  /** Place in the box, from 1. */
  number: number;
  filled: boolean;
  /** The meal in this slot, when filled. */
  meal: SlotMeal | undefined;
  /** The tier that lands on this slot, if any. */
  tier: Tier | undefined;
  /** Sets the slot's size; the bar and the rail differ. */
  className: string;
  isNext?: boolean;
  /** Room for words: an empty slot shows its number, faint, and a tier slot its discount, plus free shipping on the tier that unlocks it (desktop's rail). */
  detailed?: boolean;
  /** Shows a delete button over the picture on hover (desktop's rail). */
  onRemove?: () => void;
  /** The last slot of a row that runs on: a white gradient, clear to solid, runs across it so it fades out to the right. */
  fade?: boolean;
};

/**
 * One meal of the box: the recipe picture when filled, a dashed square when waiting. The slot a tier lands on says its discount
 * while empty and wears a green ring once filled. Pops in when it fills. A filled slot opens the meal's modal.
 * New: nothing in every-website does this.
 */
export function MiniCartSlot({ number, filled, meal, tier, className, isNext = false, detailed = false, onRemove, fade = false }: Props) {
  const picture = filled && meal?.imageUrl ? <Image src={meal.imageUrl} alt="" fill sizes="96px" className="object-cover" /> : null;
  const productId = meal?.productId;
  const handle = meal?.handle;
  return (
    <li
      data-next={isNext ? "" : undefined}
      aria-label={filled ? undefined : fillCopy(COPY.miniCart.emptySlot, { number })}
      className={`group relative aspect-square rounded-xl transition-[scale,opacity] duration-300 ease-out starting:scale-75 starting:opacity-0 motion-reduce:transition-none ${className} ${
        filled
          ? `overflow-hidden bg-light-grey ${tier ? "ring-2 ring-ui-green ring-offset-2" : ""}`
          : "text-xs flex items-center justify-center border border-dashed border-dark/20 text-dark/50"
      }`}
    >
      {filled && productId && handle ? (
        <button
          type="button"
          aria-label={meal.title}
          onClick={() => openBoxMeal({ productId, handle, title: meal.title, imageUrl: meal.imageUrl })}
          className="absolute inset-0 cursor-pointer"
        >
          {picture}
        </button>
      ) : (
        picture
      )}
      {onRemove && meal ? (
        <>
          {/* Black at half strength along the bottom, fading to nothing going up */}
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 to-transparent opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100 motion-reduce:transition-none" />
          <button
            type="button"
            aria-label={`${COPY.boxMeal.remove}: ${meal.title}`}
            onClick={onRemove}
            className="absolute inset-x-0 bottom-2 mx-auto flex size-8 cursor-pointer items-center justify-center rounded-full bg-white text-dark opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100 motion-reduce:transition-none"
          >
            <TrashIcon />
          </button>
        </>
      ) : null}
      {!filled && detailed ? (
        <span className="flex flex-col items-center px-1 text-center">
          <span className="text-dark/30">{number}</span>
          {tier ? <span className="font-medium text-dark">{fillCopy(COPY.miniCart.tierOff, { percent: tier.percent })}</span> : null}
          {tier && tier === FREE_SHIPPING_TIER ? <span>{COPY.miniCart.tierShipping}</span> : null}
        </span>
      ) : !filled && tier ? (
        `${tier.percent}%`
      ) : null}
      {/* Past the slot's border (an empty slot does not clip), so the dashed outline fades with the rest */}
      {fade ? <span aria-hidden className="pointer-events-none absolute -inset-px z-10 rounded-xl bg-linear-to-r from-white/0 to-white" /> : null}
    </li>
  );
}
