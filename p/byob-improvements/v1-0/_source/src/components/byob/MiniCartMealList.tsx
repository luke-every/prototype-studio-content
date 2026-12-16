"use client";

import { useEffect, useRef, useState, type Ref } from "react";
import { useWebCartQuantity } from "@/hooks/useWebCartQuantity";
import { useWebCartStore } from "@/store/useWebCartStore";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { MIN_MEALS, TIERS } from "@/lib/byob-tiers";
import { flightDelay } from "./flyMealToBox";
import { MiniCartRow } from "./MiniCartRow";
import type { SlotMeal } from "./toSlotMeals";

type Props = {
  count: number;
  /** The box's meals as slots: the studio's held states show one sample row from the first. */
  meals: SlotMeal[];
  held: boolean;
  listRef?: Ref<HTMLUListElement>;
  /** The list's own box: scrolling, a border, padding. */
  className?: string;
  /** A meal just added unfolds into the list, after the picture's flight lands. */
  animateIn?: boolean;
};

/**
 * The box's meals as rows, each with its portions (bin or minus, the count, plus), as the expanded mini cart draws them. Taking a last portion out asks in the row itself (Cancel and Remove take it over); a removal that drops a tier asks in the tier dialog instead, and other portions go straight through. The expanded bar and the desktop rail's list layout both use it.
 * Extracted from MiniCartList.
 */
export function MiniCartMealList({ count, meals, held, listRef, className = "", animateIn = false }: Props) {
  const lines = useWebCartStore((s) => s.lines);
  const { cartMap, onQuantityChange, willDropTier } = useWebCartQuantity();
  // The discount the box has now, taken off each meal's regular price
  const percent = [...TIERS].reverse().find((tier) => tier.meals <= count)?.percent ?? 0;
  // The row asking whether to take its meal out, answered in the row itself
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  // The cart's meals as rows, with the portions this page has just set (so a tap shows at once). A meal taken to 0 leaves the list.
  // TODO(lift): fake — the studio's fixed states have no cart, so they show one sample row with the box's count
  const rows = held
    ? [{ id: "sample", productId: null as string | null, title: meals[0]?.title ?? "", imageUrl: meals[0]?.imageUrl ?? null, quantity: count, unitPrice: 9.49 as number | null }].filter((row) => row.quantity > 0)
    : lines
        .filter((line) => line.productId)
        .map((line) => ({
          id: line.id,
          productId: line.productId,
          title: line.title,
          imageUrl: line.imageUrl,
          quantity: cartMap.get(line.productId as string) ?? line.quantity,
          // The regular price of one portion: Shopify's compare-at when the meal has one, else its unit price
          unitPrice: (Number(line.compareAtAmount ?? line.unitPrice) || null) as number | null,
        }))
        .filter((row) => row.quantity > 0);

  // A meal new to the list unfolds in after the picture's flight (desktop rail only). `seen` is every id drawn so far; `entering` holds the new ones, with how long each waits
  const [seen, setSeen] = useState<Set<string>>(() => new Set(rows.map((row) => row.id)));
  const [entering, setEntering] = useState<Map<string, number>>(new Map());
  if (rows.some((row) => !seen.has(row.id))) {
    if (animateIn && !held) setEntering(new Map([...entering, ...rows.filter((row) => !seen.has(row.id)).map((row): [string, number] => [row.id, flightDelay()])]));
    setSeen(new Set([...seen, ...rows.map((row) => row.id)]));
  }
  useEffect(() => {
    if (!entering.size) return;
    const done = window.setTimeout(() => setEntering(new Map()), 1500);
    return () => window.clearTimeout(done);
  }, [entering]);

  // A meal that has gone from the box stays a moment longer, folding shut, so the rows below move up instead of jumping
  const [before, setBefore] = useState<typeof rows>(rows);
  const [leaving, setLeaving] = useState<{ row: (typeof rows)[number]; index: number }[]>([]);
  if (before.map((row) => row.id).join() !== rows.map((row) => row.id).join()) {
    const gone = before.flatMap((row, index) => (rows.some((one) => one.id === row.id) ? [] : [{ row, index }]));
    setBefore(rows);
    if (gone.length) setLeaving((now) => [...now, ...gone]);
  }
  useEffect(() => {
    if (!leaving.length) return;
    const wait = window.setTimeout(() => {
      setLeaving([]);
      setConfirmingId(null);
    }, 350);
    return () => window.clearTimeout(wait);
  }, [leaving]);
  // Ids must be unique: a line the cart lists twice for a moment while it syncs, or a folding row whose meal has come back (added again before it finished), is drawn once
  const drawn = new Set<string>();
  const shownRows = rows.filter((row) => !drawn.has(row.id) && drawn.add(row.id)).map((row) => ({ ...row, leaving: false }));
  for (const { row, index } of leaving) {
    if (drawn.has(row.id)) continue;
    drawn.add(row.id);
    shownRows.splice(Math.min(index, shownRows.length), 0, { ...row, leaving: true });
  }

  // A meal that is new to the box scrolls the list to its end, so it is seen appearing (the list scrolls in the desktop rail and the open bar)
  const endRef = useRef<HTMLSpanElement | null>(null);
  const knownIds = useRef<Set<string>>(new Set(rows.map((row) => row.id)));
  const rowIds = rows.map((row) => row.id).join();
  useEffect(() => {
    const isNew = rows.some((row) => !knownIds.current.has(row.id));
    knownIds.current = new Set(rows.map((row) => row.id));
    if (!isNew) return;
    const toEnd = () => {
      const list = endRef.current?.previousElementSibling;
      list?.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
    };
    // Once the picture has landed (the row starts to unfold then), and again when the row has finished unfolding and the list is its full height
    const wait = animateIn ? flightDelay() : 0;
    const first = window.setTimeout(toEnd, wait);
    const later = window.setTimeout(toEnd, wait + 550);
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(later);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs when the set of meals changes
  }, [rowIds]);

  return (
    <>
      <ul ref={listRef} data-no-fly aria-label={COPY.miniCart.listLabel} className={className}>
        {shownRows.map((row) => (
          <MiniCartRow
            key={row.id}
            title={row.title}
            imageUrl={row.imageUrl}
            regularPrice={row.unitPrice}
            percent={percent}
            quantity={row.quantity}
            // The last portion asks in the row, unless taking it out drops a tier: that asks in the tier dialog (onQuantityChange). Other portions go straight through
            onLess={
              row.productId
                ? () => {
                    const productId = row.productId as string;
                    if (row.quantity > 1 || willDropTier(productId, row.quantity - 1)) onQuantityChange(productId, row.quantity - 1);
                    else setConfirmingId(row.id);
                  }
                : undefined
            }
            leaving={row.leaving}
            enterDelay={entering.get(row.id)}
            confirming={confirmingId === row.id}
            onCancel={() => setConfirmingId(null)}
            // The row keeps its buttons while it folds away (cleared with the folded rows), so its picture and name do not flash back
            onConfirm={() => {
              if (row.productId) onQuantityChange(row.productId, 0);
            }}
            onMore={row.productId ? () => onQuantityChange(row.productId as string, row.quantity + 1) : undefined}
          />
        ))}
        {/* Under the minimum: an empty box says it in the middle of the list; a box with meals ends with a dashed row saying how many are left */}
        {count < MIN_MEALS ? (
          <li className={shownRows.length ? "py-3" : "flex min-h-18 items-center justify-center py-3"}>
            <p className={`caption-regular text-dark/50 ${shownRows.length ? "rounded-xl border border-dashed border-dark/20 px-3 py-3 text-center" : "text-center"}`}>
              {/* TODO(lift): replace with translation key */}
              {shownRows.length ? fillCopy(COPY.miniCart.minMore, { count: MIN_MEALS - count, min: MIN_MEALS }) : fillCopy(COPY.miniCart.minEmpty, { min: MIN_MEALS })}
            </p>
          </li>
        ) : null}
      </ul>
      {/* Marks the end of the list for the scroll above (it sits right after the list) */}
      <span ref={endRef} hidden />
    </>
  );
}
