"use client";

import { useState, type Ref } from "react";
import { useWebCartQuantity } from "@/hooks/useWebCartQuantity";
import { useWebCartStore } from "@/store/useWebCartStore";
import { COPY } from "@/lib/copy";
import { MiniCartRow } from "./MiniCartRow";
import { RemoveSheet } from "./RemoveSheet";
import type { SlotMeal } from "./toSlotMeals";

type Props = {
  count: number;
  /** The box's meals as slots: the studio's held states show one sample row from the first. */
  meals: SlotMeal[];
  held: boolean;
  listRef?: Ref<HTMLUListElement>;
  /** The list's own box: scrolling, a border, padding. */
  className?: string;
};

/**
 * The box's meals as rows, each with its portions (bin or minus, the count, plus), as the expanded mini cart draws them. Taking a
 * last portion out asks first, and a removal that drops a tier asks in the tier dialog. The expanded bar and the desktop rail's list layout both use it.
 * Extracted from MiniCartList.
 */
export function MiniCartMealList({ count, meals, held, listRef, className = "" }: Props) {
  const lines = useWebCartStore((s) => s.lines);
  const { cartMap, onQuantityChange, willDropTier } = useWebCartQuantity();
  const [removing, setRemoving] = useState<{ productId: string; title: string } | null>(null);

  // The cart's meals as rows, with the portions this page has just set (so a tap shows at once). A meal taken to 0 leaves the list.
  // TODO(lift): fake — the studio's fixed states have no cart, so they show one sample row with the box's count
  const rows = held
    ? [{ id: "sample", productId: null as string | null, title: meals[0]?.title ?? "", imageUrl: meals[0]?.imageUrl ?? null, quantity: count }].filter((row) => row.quantity > 0)
    : lines
        .filter((line) => line.productId)
        .map((line) => ({ id: line.id, productId: line.productId, title: line.title, imageUrl: line.imageUrl, quantity: cartMap.get(line.productId as string) ?? line.quantity }))
        .filter((row) => row.quantity > 0);

  return (
    <>
      <ul ref={listRef} aria-label={COPY.miniCart.listLabel} className={className}>
        {rows.map((row) => (
          <MiniCartRow
            key={row.id}
            title={row.title}
            imageUrl={row.imageUrl}
            quantity={row.quantity}
            onLess={
              row.productId
                ? () => {
                    const productId = row.productId as string;
                    // A removal that drops a tier asks in the tier dialog, so this one is skipped for it
                    if (row.quantity > 1 || willDropTier(productId, row.quantity - 1)) onQuantityChange(productId, row.quantity - 1);
                    else setRemoving({ productId, title: row.title });
                  }
                : undefined
            }
            onMore={row.productId ? () => onQuantityChange(row.productId as string, row.quantity + 1) : undefined}
          />
        ))}
      </ul>
      {removing ? (
        <RemoveSheet
          title={removing.title}
          onConfirm={() => {
            onQuantityChange(removing.productId, 0);
            setRemoving(null);
          }}
          onCancel={() => setRemoving(null)}
        />
      ) : null}
    </>
  );
}
