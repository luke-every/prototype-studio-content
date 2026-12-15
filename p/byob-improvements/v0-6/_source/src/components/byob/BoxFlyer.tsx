"use client";

import { useEffect } from "react";
import { hasMiniCartRail } from "@/lib/scrollsHeaderAway";
import { useControl } from "@/lib/studio-controls";
import { catalogueImage } from "@/lib/fake-shop/cart";
import { onMealAdded } from "@/lib/mealAdded";
import { flyMealToBox, forgetTap, noteTap, recentTap } from "./flyMealToBox";

/**
 * Flies a meal's picture from where the person tapped into the mini cart (or, on the tier bar on the page variants, into the middle of the floating bar at the bottom, and on the sticky top one into the bar at the top), the moment they tap add, so the flight hides the wait for
 * the cart. Draws nothing itself. On the mini cart variants and the tier bar ones.
 * New: nothing in every-website does this.
 */
export function BoxFlyer() {
  const variant = useControl("variant");
  // The mini cart variants fly to the mini cart; the tier bar on the page variants fly to their floating bar, while it is showing
  const active = hasMiniCartRail(variant) || variant === "tier-bar" || variant === "tier-bar-v2" || variant === "tier-bar-top";

  useEffect(() => {
    // A press in the expanded mini cart's list of meals (marked data-no-fly) adds a portion right where the box is: nothing flies for it
    const onDown = (event: PointerEvent) => (event.target instanceof Element && event.target.closest("[data-no-fly]") ? forgetTap() : noteTap(event.clientX, event.clientY));
    window.addEventListener("pointerdown", onDown, true);
    return () => window.removeEventListener("pointerdown", onDown, true);
  }, []);

  useEffect(() => {
    if (!active) return;
    return onMealAdded((productId) => {
      const image = catalogueImage(productId);
      const from = recentTap();
      if (image && from) flyMealToBox(image, from);
    });
  }, [active]);

  return null;
}
