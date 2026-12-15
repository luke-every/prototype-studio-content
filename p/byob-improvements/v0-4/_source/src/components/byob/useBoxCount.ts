"use client";

import { useEffect } from "react";
import { useWebCartStore } from "@/store/useWebCartStore";
import { FIXED_COUNTS } from "@/lib/byob-tiers";
import { useControl } from "@/lib/studio-controls";

/** The meals in the box: the cart's, or a fixed number while the studio holds a state. */
export function useBoxCount(): number {
  const state = useControl("toastState");
  const fixed = FIXED_COUNTS[state];
  const live = useWebCartStore((s) => s.lines.reduce((sum, line) => sum + line.quantity, 0));
  const clearCart = useWebCartStore((s) => s.clearCart);
  // TODO(lift): fake — choosing "0 meals" in the studio empties the real cart too, so the page's steppers and the box agree
  useEffect(() => {
    if (state === "empty" && live > 0) clearCart();
  }, [state, live, clearCart]);
  return fixed ?? live;
}
