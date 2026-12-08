"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Button } from "@/components/shared/Button";
import { COPY } from "@/lib/copy";
import { Drawer } from "@/components/shared/Drawer";
import { ImageFallback } from "@/components/shared/ImageFallback";
import {
  ChevronLeftIcon,
  CloseIcon,
  ShieldCheckIcon,
  SwapIcon,
} from "@/components/icons";
import { euro, mealPrice, QUANTITY, quantityRate } from "@/lib/box-price";
import { statText } from "@/lib/meal-stats";
import { PRESS } from "@/lib/press-classes";
import type { Meal } from "@/lib/recommendation";
import { MEALS } from "@/lib/recommendation-data";
import { allergensIn, listOf } from "./copy";
import { QtyStepper } from "./QtyStepper";
import { RecipeDetail } from "./RecipeDetail";
import { orList } from "./highlights";
import { MealBadges } from "./MealBadges";
import { TierProgress } from "./TierProgress";
import type { MenuItem, Products } from "./types";
import type { Box, BoxLine } from "./useBox";

/** Swapping one meal for another, or adding one to the box */
export type PickerMode = { kind: "swap"; line: BoxLine } | { kind: "add" };

type Props = {
  open: boolean;
  /** Kept while the sheet closes, so its content doesn't vanish on the way down */
  mode: PickerMode | null;
  box: Box;
  products: Products | null;
  /** What they told us about their food, as keywords, under "Recommended for you" */
  taste: string;
  /** What they avoid, in plain words: said on each recipe, and why the choice can run out */
  allergens: string[];
  /** The Storyblok slug for a meal, or "" */
  slugOf: (meal: Meal) => string;
  onPick: (meal: Meal) => void;
  /** Changes how many of a meal already in the box; 0 takes it out */
  onQty: (meal: Meal, qty: number) => void;
  onClose: () => void;
};

/** The engine's next best, shown big; everything else below */
const TOP = 4;

const ROUND_BUTTON = `absolute top-3.5 z-[3] flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/92 text-near-black shadow-[0_1px_3px] shadow-near-black/14 ${PRESS}`;
const SECTION =
  "mx-6 mb-0 font-book text-2xl leading-[26px] tracking-[-0.48px] text-dark";

/**
 * Choosing a meal: the four best matches for this customer that aren't in the box, as cards to swipe
 * through, then every meal they can eat. Any meal opens to its recipe, with the same button at the foot.
 */
export function MealPicker({
  open,
  mode,
  box,
  products,
  taste,
  allergens,
  slugOf,
  onPick,
  onQty,
  onClose,
}: Props) {
  const [page, setPage] = useState<Meal | null>(null);
  const [pageOn, setPageOn] = useState<boolean>(false);
  const [modeSeen, setModeSeen] = useState<PickerMode | null>(mode);
  const clearTimer = useRef<number | null>(null);
  /* each opening starts on the list */
  if (mode !== modeSeen) {
    setModeSeen(mode);
    setPage(null);
    setPageOn(false);
  }

  const openPage = (meal: Meal) => {
    if (clearTimer.current !== null) window.clearTimeout(clearTimer.current);
    setPage(meal);
    setPageOn(true);
  };
  const goBack = () => {
    setPageOn(false);
    clearTimer.current = window.setTimeout(() => setPage(null), 460);
  };

  const swapping = mode?.kind === "swap" ? mode.line.meal : null;
  /* meals they've already swapped out go to the back: they said no to those once */
  const pool = box.recommendation.pool.filter(
    (meal) => meal.sku !== swapping?.sku,
  );
  const choosable = [
    ...pool.filter((meal) => !box.rejected.includes(meal.sku)),
    ...pool.filter((meal) => box.rejected.includes(meal.sku)),
  ];
  /*
   * Meals they don't have yet, best fit first: four recommended, the rest below. Meals already in the box
   * come last, as another portion. Allergens never reach the pool, so none of these contain them
   */
  const fresh = choosable.filter((meal) => box.qtyOf(meal) === 0);
  const top = fresh.slice(0, TOP);
  const more = fresh.slice(TOP);
  const owned = choosable.filter((meal) => box.qtyOf(meal) > 0);
  /* the meals left out for their allergens stay here to choose: only some of the people eating may avoid them */
  const withAllergens = allergens.length
    ? MEALS.filter(
        (meal) =>
          meal.sku !== swapping?.sku && allergensIn(meal, allergens).length > 0,
      )
    : [];
  /* with nothing safe left to add, they come before the meals already in the box */
  const exhausted = top.length === 0 && more.length === 0;

  /* how close the next quantity discount is: products count, meals and add-ons alike */
  const items = box.units + box.added.length;
  const next = [...QUANTITY].reverse().find(([from]) => from > items);
  // TODO(lift): replace with translation keys
  const reach = next
    ? `Add ${next[0] - items} more for ${Math.round(next[1] * 100)}% off`
    : `You're on our top discount: ${Math.round(quantityRate(items) * 100)}% off`;

  // TODO(lift): replace with translation keys
  const action = mode?.kind === "swap" ? "Swap" : "Add";
  const portion = "Add a portion";
  /* what the meal would cost in the box: a swap keeps its size, an add makes it one bigger */
  const priceOf = (meal: Meal) =>
    euro(mealPrice(meal, swapping ? items : items + 1));
  const price = (meal: Meal) => (
    <span className="text-sm leading-[18px] tracking-[-0.28px] text-dark">
      {priceOf(meal)}
    </span>
  );
  /* a swap says only "Swap", and what it adds to or takes off the price, when it does: "Swap + 1,99 €" */
  const swapExtra = (meal: Meal) => {
    const diff = swapping
      ? Math.round(
          (mealPrice(meal, items) - mealPrice(swapping, items)) * 100,
        ) / 100
      : 0;
    return diff === 0
      ? null
      : `${diff > 0 ? "+" : "−"} ${Math.abs(diff).toFixed(2).replace(".", ",")} €`;
  };
  const swapLabel = (meal: Meal) => (
    <>
      <SwapIcon size={14} />
      {COPY.results.mealPicker.swap}
      {swapExtra(meal) && (
        <span className="text-xs leading-4 font-normal opacity-60">
          {swapExtra(meal)}
        </span>
      )}
    </>
  );
  /* the pick button on a card, the list and the recipe: light warm grey, no border */
  const PICK = `flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-[30px] border-0 bg-light-brown px-4 text-sm leading-[18px] font-medium tracking-[-0.28px] text-dark ${PRESS} active:scale-[.96]`;

  const imageOf = (meal: Meal): string => products?.[slugOf(meal)]?.image ?? "";
  const photo = (meal: Meal, sizes: string) =>
    imageOf(meal) ? (
      <Image
        src={imageOf(meal)}
        alt=""
        fill
        sizes={sizes}
        className="object-cover"
      />
    ) : (
      <ImageFallback />
    );
  const stats = (meal: Meal) =>
    box.stats.map((stat) => statText(meal, stat)).join(" · ");
  // TODO(lift): replace with translation key
  /* the name, as on the cards in the box */
  const title = (meal: Meal, big: boolean) => (
    <span
      className={`block text-near-black ${big ? "mt-3 text-lg leading-6 tracking-[-0.36px]" : "mt-2 text-base leading-[22px] tracking-[-0.32px]"}`}
    >
      {meal.name}
    </span>
  );
  const inBox = (meal: Meal) =>
    box.qtyOf(meal) > 0 && (
      <span className="absolute top-2 left-2 rounded-full bg-dark px-2 py-0.5 text-xs leading-4 font-medium tracking-[-0.24px] text-white">
        {/* TODO(lift): replace with translation key */}
        {COPY.results.mealPicker.inYourBox}
        {box.qtyOf(meal) > 1 ? ` ×${box.qtyOf(meal)}` : ""}
      </span>
    );
  const gridCard = (meal: Meal, label: string, note?: string) => (
    <li key={meal.sku} className="flex min-w-0 flex-col">
      <button
        type="button"
        onClick={() => openPage(meal)}
        aria-label={`${meal.name} — recipe details`}
        className={`block w-full cursor-pointer p-0 text-left ${PRESS} active:scale-[.97]`}
      >
        <span className="relative block aspect-square overflow-hidden rounded-2xl bg-light-grey">
          {photo(meal, "165px")}
          {inBox(meal)}
          <MealBadges meal={meal} />
        </span>
        {title(meal, false)}
        <span className="mt-0.5 block text-xs leading-4 tracking-[-0.24px] text-light-text">
          {stats(meal)}
        </span>
        {note && (
          <span className="mt-0.5 block text-xs leading-4 font-medium tracking-[-0.24px] text-dark">
            {note}
          </span>
        )}
      </button>
      <span className="mt-auto flex items-center justify-between gap-2 pt-2.5">
        {/* one already in the box is a count to change, as in its own sheet; swapping to it is still a button */}
        {!swapping && box.qtyOf(meal) > 0 ? (
          <>
            <QtyStepper
              qty={box.qtyOf(meal)}
              onLess={() => onQty(meal, box.qtyOf(meal) - 1)}
              onMore={() => onQty(meal, box.qtyOf(meal) + 1)}
            />
            {price(meal)}
          </>
        ) : (
          <button
            type="button"
            onClick={() => onPick(meal)}
            aria-label={`${swapping ? action : label} ${meal.name}`}
            className={PICK}
          >
            {swapping ? swapLabel(meal) : `${label} · ${priceOf(meal)}`}
          </button>
        )}
      </span>
    </li>
  );
  /* with allergens left in, each card says which they have */
  const allergenSection = withAllergens.length > 0 && (
    <>
      <h3 className={`${SECTION} mt-10 flex items-baseline justify-between`}>
        {/* TODO(lift): replace with translation keys */}
        Meals with {orList(allergens)}
        <span className="font-sans text-sm leading-[18px] tracking-[-0.28px] text-light-text">
          {withAllergens.length}
        </span>
      </h3>
      <p className="mx-6 mt-1 mb-0 text-sm leading-[18px] tracking-[-0.28px] text-light-text">
        Left out of your recommendations. Add one if only some of you avoid{" "}
        {orList(allergens)}.
      </p>
      <ul className="mx-6 mt-4 grid list-none grid-cols-2 gap-x-3 gap-y-5 p-0">
        {withAllergens.map((meal) =>
          gridCard(
            meal,
            box.qtyOf(meal) > 0 ? portion : action,
            `Contains ${listOf(allergensIn(meal, allergens))}`,
          ),
        )}
      </ul>
    </>
  );
  const pageItem: MenuItem | null = page
    ? { name: page.name, image: imageOf(page), slug: slugOf(page), qty: 1 }
    : null;

  return (
    <Drawer
      open={open}
      title={swapping ? `Swap ${swapping.name}` : COPY.results.mealPicker.addSheetTitle}
      onClose={onClose}
      onEscape={() => (pageOn ? goBack() : onClose())}
    >
      {!pageOn && (
        <span className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-sm bg-light-grey-2" />
      )}
      <button
        type="button"
        onClick={goBack}
        aria-label={COPY.results.mealPicker.back}
        className={`${ROUND_BUTTON} left-4 [transition:opacity_250ms_var(--ease-ui),scale_300ms_var(--ease-spring)] ${
          pageOn
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-[.8] opacity-0"
        }`}
      >
        <ChevronLeftIcon size={7} stroke="currentColor" />
      </button>
      <button
        type="button"
        onClick={onClose}
        aria-label={COPY.results.mealPicker.close}
        className={`${ROUND_BUTTON} right-4 active:scale-90`}
      >
        <CloseIcon size={22} />
      </button>

      {/* TODO(lift): Drawer has no size that holds the recipe sheet's 90%; a basis taller than any screen shrinks to it */}
      <div className="relative min-h-0 flex-[1_1_9999px] overflow-hidden">
        <div
          className={`absolute inset-0 flex flex-col bg-white [transition:translate_420ms_var(--ease-swing),opacity_420ms_var(--ease-ui)] ${
            pageOn
              ? "-translate-x-[26%] opacity-45"
              : "translate-x-0 opacity-100"
          }`}
        >
          <div
            className={`scrollbar-hide min-h-0 flex-1 overflow-y-auto overscroll-contain pb-10 ${swapping ? "" : "pt-3.5"}`}
          >
            {/* TODO(lift): replace with translation keys */}
            {swapping ? (
              <h2 className="sticky top-0 z-[2] m-0 flex items-center gap-3 border-b border-light-grey bg-white px-6 pt-3.5 pr-16 pb-3">
                <span className="relative block size-10 shrink-0 overflow-hidden rounded-lg bg-light-grey">
                  {photo(swapping, "40px")}
                </span>
                <span className="flex min-w-0 flex-col font-sans font-normal">
                  <span className="text-xs leading-4 tracking-[-0.24px] text-light-text">
                    {COPY.results.mealPicker.swapping}
                  </span>
                  <span className="truncate text-sm leading-[18px] tracking-[-0.28px] text-dark">
                    {swapping.name}
                    <span className="text-light-text">
                      {" "}
                      · {priceOf(swapping)}
                    </span>
                  </span>
                </span>
              </h2>
            ) : (
              <>
                <h2 className="mx-6 my-0 pr-10 font-book text-[28px] leading-[30px] tracking-[-0.56px] text-dark">
                  {COPY.results.mealPicker.addTitle}
                </h2>
                {/* the same bar as taking a meal out, showing where the box is; it says how far the next discount is only when that is two meals or fewer, and replays on each opening */}
                <div className="mx-6 mt-5">
                  <TierProgress
                    key={String(open)}
                    items={items}
                    label={next && next[0] - items <= 2 ? reach : undefined}
                  />
                </div>
              </>
            )}

            {top.length > 0 ? (
              <>
                <h3 className={`${SECTION} mt-7`}>{COPY.results.mealPicker.recommendedTitle}</h3>
                <p className="mx-6 mt-1 mb-0 text-sm leading-[18px] tracking-[-0.28px] text-light-text">
                  {taste}
                </p>
                <ul className="scrollbar-hide m-0 mt-4 flex list-none snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-1">
                  {top.map((meal) => (
                    <li
                      key={meal.sku}
                      className="flex w-[78%] shrink-0 snap-start flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => openPage(meal)}
                        aria-label={`${meal.name} — recipe details`}
                        className={`block cursor-pointer p-0 text-left ${PRESS} active:scale-[.98]`}
                      >
                        <span className="relative block aspect-4/5 overflow-hidden rounded-2xl bg-light-grey">
                          {photo(meal, "300px")}
                          <MealBadges meal={meal} />
                        </span>
                        {title(meal, true)}
                        <span className="mt-0.5 block text-xs leading-4 tracking-[-0.24px] text-light-text">
                          {stats(meal)}
                        </span>
                      </button>
                      <span className="mt-auto flex items-center justify-between gap-2 pt-2.5">
                        <button
                          type="button"
                          onClick={() => onPick(meal)}
                          aria-label={`${action} ${meal.name}`}
                          className={PICK}
                        >
                          {swapping
                            ? swapLabel(meal)
                            : `${action} · ${priceOf(meal)}`}
                        </button>
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              /* nothing they don't have already fits: say so plainly, and what they can do instead */
              <div className="mx-6 mt-6 flex flex-col items-center rounded-2xl bg-light-brown px-6 py-6 text-center">
                <ShieldCheckIcon size={28} className="text-dark" />
                {/* TODO(lift): replace with translation keys */}
                <p className="mt-3 mb-0 text-base leading-[22px] font-medium tracking-[-0.32px] text-dark">
                  {allergens.length
                    ? `Every meal without ${orList(allergens)} is already in your box`
                    : COPY.results.mealPicker.emptyTitle}
                </p>
                <p className="mt-1.5 mb-0 text-sm leading-[18px] tracking-[-0.28px] text-light-text">
                  {owned.length
                    ? allergens.length
                      ? withAllergens.length
                        ? COPY.results.mealPicker.emptyNoteWithAllergens
                        : COPY.results.mealPicker.emptyNoteNoMore
                      : COPY.results.mealPicker.emptyNotePortion
                    : COPY.results.mealPicker.emptyNoteNothing}
                </p>
              </div>
            )}

            {more.length > 0 && (
              <>
                <h3
                  className={`${SECTION} mt-10 flex items-baseline justify-between`}
                >
                  {/* TODO(lift): replace with translation key */}
                  {COPY.results.mealPicker.moreTitle}
                  <span className="font-sans text-sm leading-[18px] tracking-[-0.28px] text-light-text">
                    {more.length}
                  </span>
                </h3>
                <ul className="mx-6 mt-4 grid list-none grid-cols-2 gap-x-3 gap-y-5 p-0">
                  {more.map((meal) => gridCard(meal, action))}
                </ul>
              </>
            )}

            {exhausted && allergenSection}

            {owned.length > 0 && (
              <>
                <h3
                  className={`${SECTION} mt-10 flex items-baseline justify-between`}
                >
                  {/* TODO(lift): replace with translation key */}
                  {COPY.results.mealPicker.ownedTitle}
                  <span className="font-sans text-sm leading-[18px] tracking-[-0.28px] text-light-text">
                    {owned.length}
                  </span>
                </h3>
                <p className="mx-6 mt-1 mb-0 text-sm leading-[18px] tracking-[-0.28px] text-light-text">
                  {/* TODO(lift): replace with translation key */}
                  {swapping
                    ? COPY.results.mealPicker.ownedNoteSwap
                    : COPY.results.mealPicker.ownedNoteAdd}
                </p>
                <ul className="mx-6 mt-4 grid list-none grid-cols-2 gap-x-3 gap-y-5 p-0">
                  {owned.map((meal) => gridCard(meal, portion))}
                </ul>
              </>
            )}

            {!exhausted && allergenSection}
          </div>
        </div>

        <div
          className={`absolute inset-0 flex flex-col bg-white [transition:translate_420ms_var(--ease-swing),opacity_420ms_var(--ease-ui)] ${
            pageOn ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="scrollbar-hide flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain">
            {pageItem && (
              <RecipeDetail
                item={pageItem}
                products={products}
                allergens={allergens}
                containing={page ? allergensIn(page, allergens) : []}
                fallback={box.recommendation.fallback}
              />
            )}
          </div>
          {page && (
            <div className="border-t border-light-grey px-6 pt-3 pb-5">
              <Button
                type="button"
                variant="dark"
                onClick={() => onPick(page)}
                sizeClassName="h-12 w-full px-6"
                className={`justify-center rounded-[30px] text-xs leading-4 font-medium tracking-[1.8px] uppercase ${PRESS} active:scale-[.975]`}
              >
                {/* TODO(lift): replace with translation key */}
                {swapping
                  ? swapLabel(page)
                  : `${box.qtyOf(page) > 0 ? portion : "Add to box"} · ${priceOf(page)}`}
              </Button>
            </div>
          )}
        </div>
      </div>
    </Drawer>
  );
}
