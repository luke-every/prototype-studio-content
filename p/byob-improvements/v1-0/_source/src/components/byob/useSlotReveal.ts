"use client";

import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

/** How long the row's smooth scroll takes to settle before the new meal fills its slot. */
const SCROLL_MS = 400;

/**
 * Keeps the meal being added in sight in the mini cart's row of slots. When a meal is added and its slot is already in view,
 * it fills at once and the row stays put. When it is out of view, the row scrolls to it first and the slot fills once the
 * scroll has settled, so the adding can be seen. Returns how many slots to draw as filled. Taking meals out, and a box the studio
 * holds at a fixed size, fill at once; the row scrolls to its end when it first appears and when a held size changes.
 */
export function useSlotReveal(list: RefObject<HTMLOListElement | null>, count: number, active: boolean, held: boolean): number {
  // The count to keep showing while the row scrolls; null when there is nothing to wait for
  const [hold, setHold] = useState<number | null>(null);
  const previous = useRef<number>(count);

  useEffect(() => {
    if (active) list.current?.scrollTo({ left: list.current.scrollWidth });
  }, [active, list]);

  // Before paint, so a slot that has to wait is never seen filling first
  useLayoutEffect(() => {
    const was = previous.current;
    previous.current = count;
    const row = list.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!row) return;
    if (held) {
      row.scrollTo({ left: row.scrollWidth, behavior: reduce ? "auto" : "smooth" });
      return;
    }
    if (count <= was) return;
    // The new meal's slot is the one at its place in the box
    const slot = row.children[count - 1] as HTMLElement | undefined;
    if (!slot) return;
    const inView = slot.offsetLeft >= row.scrollLeft && slot.offsetLeft + slot.offsetWidth <= row.scrollLeft + row.clientWidth;
    if (inView) return;
    setHold(was);
    row.scrollTo({ left: slot.offsetLeft - (row.clientWidth - slot.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
    const timer = window.setTimeout(() => setHold(null), reduce ? 0 : SCROLL_MS);
    return () => window.clearTimeout(timer);
  }, [count, held, list]);

  // A hold only means something while the count is above it
  return hold !== null && hold < count ? hold : count;
}
