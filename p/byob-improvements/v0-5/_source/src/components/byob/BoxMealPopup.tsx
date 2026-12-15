"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";
import { MealDetailModal } from "@/components/shared/modals/MealDetailModal";
import { useWebCartQuantity } from "@/hooks/useWebCartQuantity";
import { useWebCartStore } from "@/store/useWebCartStore";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { closeBoxMeal, useBoxMeal } from "@/lib/box-meal";
import { DEFAULT_LOCALE, isLocale } from "@/lib/locale";
import { RemoveSheet } from "./RemoveSheet";

const ROUND = "flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full text-dark transition-colors hover:bg-dark/6";

/**
 * The meal modal for a meal tapped in the mini cart: production's modal as it is, with a bar pinned at its foot to change the
 * portions or take the meal out of the box. Taking it out asks first, in a sheet pushed over the modal.
 * Port of the quiz results' MealActions bar (the bin or minus, the count, plus), without its swap button.
 */
export function BoxMealPopup() {
  const { meal, open } = useBoxMeal();
  const params = useParams<{ locale?: string }>();
  const locale = isLocale(params.locale ?? "") ? (params.locale as string) : DEFAULT_LOCALE;
  const lines = useWebCartStore((s) => s.lines);
  const { cartMap, onQuantityChange, willDropTier } = useWebCartQuantity();
  const [confirming, setConfirming] = useState<boolean>(false);

  const quantity = meal ? (cartMap.get(meal.productId) ?? lines.find((line) => line.productId === meal.productId)?.quantity ?? 0) : 0;

  function remove() {
    if (!meal) return;
    onQuantityChange(meal.productId, 0);
    setConfirming(false);
    closeBoxMeal();
  }

  return (
    <>
      <MealDetailModal
        productId={meal?.productId ?? null}
        slug={open ? (meal?.handle ?? null) : null}
        locale={locale}
        onClose={closeBoxMeal}
        opts={{ hideQuantityButton: true, heroImage: meal?.imageUrl ?? undefined }}
        footer={
          meal ? (
            <div className="flex items-center justify-between rounded-full bg-light-brown">
              <button
                type="button"
                aria-label={quantity > 1 ? COPY.boxMeal.fewer : COPY.boxMeal.remove}
                onClick={() => (quantity > 1 || willDropTier(meal.productId, quantity - 1) ? onQuantityChange(meal.productId, quantity - 1) : setConfirming(true))}
                className={ROUND}
              >
                {quantity > 1 ? <MinusIcon /> : <TrashIcon />}
              </button>
              <span className="text-base text-dark" aria-live="polite" aria-label={fillCopy(COPY.boxMeal.portions, { count: quantity })}>
                {quantity}
              </span>
              <button type="button" aria-label={COPY.boxMeal.more} onClick={() => onQuantityChange(meal.productId, quantity + 1)} className={ROUND}>
                <PlusIcon size={12} />
              </button>
            </div>
          ) : null
        }
      />
      {confirming && meal ? <RemoveSheet title={meal.title} onConfirm={remove} onCancel={() => setConfirming(false)} /> : null}
    </>
  );
}
