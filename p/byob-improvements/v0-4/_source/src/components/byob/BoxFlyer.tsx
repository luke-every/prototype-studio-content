"use client";

import { useEffect, useRef } from "react";
import { useWebCartStore } from "@/store/useWebCartStore";
import { hasMiniCartRail } from "@/lib/scrollsHeaderAway";
import { useControl } from "@/lib/studio-controls";
import { flyMealToBox, forgetTap, noteTap, recentTap } from "./flyMealToBox";

/**
 * Watches the cart and, when a meal's quantity goes up, flies its picture from where the person last tapped into the mini cart.
 * Draws nothing itself. On the mini cart variants only.
 * New: nothing in every-website does this.
 */
export function BoxFlyer() {
  const active = hasMiniCartRail(useControl("variant"));
  const lines = useWebCartStore((s) => s.lines);
  const before = useRef<Map<string | null, number> | null>(null);

  useEffect(() => {
    // A press in the expanded mini cart's list of meals (marked data-no-fly) adds a portion right where the box is: nothing flies for it
    const onDown = (event: PointerEvent) => (event.target instanceof Element && event.target.closest("[data-no-fly]") ? forgetTap() : noteTap(event.clientX, event.clientY));
    window.addEventListener("pointerdown", onDown, true);
    return () => window.removeEventListener("pointerdown", onDown, true);
  }, []);

  useEffect(() => {
    const was = before.current;
    before.current = new Map(lines.map((line) => [line.productId, line.quantity]));
    // The first run only takes the cart as it is, so a cart restored on load does not fly
    if (!was || !active) return;
    const image = lines.find((line) => line.quantity > (was.get(line.productId) ?? 0))?.imageUrl;
    const from = recentTap();
    if (!image || !from) return;
    flyMealToBox(image, from);
  }, [lines, active]);

  return null;
}
