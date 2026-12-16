"use client";

import { useEffect, useRef, useState } from "react";
import { flightDelay } from "./flyMealToBox";
import type { SlotMeal } from "./toSlotMeals";

/**
 * The box's meal count as the person sees it land: a rise waits for the added meal's picture to fly into the box before it shows,
 * a fall (or a fixed studio count, which has no flight) shows at once. For words that should arrive with the picture, not before it.
 * New: nothing in every-website does this.
 */
export function useLandedCount(count: number, held: boolean): number {
  const [landed, setLanded] = useState<number>(count);
  // A fall, or a fixed count, is shown at once
  if ((held || count < landed) && landed !== count) setLanded(count);
  useEffect(() => {
    if (held || count <= landed) return;
    const wait = window.setTimeout(() => setLanded(count), flightDelay());
    return () => window.clearTimeout(wait);
  }, [count, held, landed]);
  return held || count < landed ? count : landed;
}

/**
 * The box's meals as the stack of pictures shows them: when the box grows, the new picture waits for the flight into the box to land,
 * so the stack changes as it arrives. A fall, or a fixed studio count, shows at once.
 * New: nothing in every-website does this.
 */
export function useLandedMeals(meals: SlotMeal[], held: boolean): SlotMeal[] {
  const sig = `${meals.length}:${meals.map((meal) => meal.imageUrl).join("|")}`;
  const [landed, setLanded] = useState<{ sig: string; meals: SlotMeal[] }>({ sig, meals });
  const latest = useRef<SlotMeal[]>(meals);
  useEffect(() => {
    latest.current = meals;
  });
  const grows = meals.length > landed.meals.length;
  // Anything but growing is shown at once
  if (landed.sig !== sig && (held || !grows)) setLanded({ sig, meals });
  useEffect(() => {
    if (held || !grows) return;
    const wait = window.setTimeout(() => setLanded({ sig, meals: latest.current }), flightDelay());
    return () => window.clearTimeout(wait);
  }, [sig, held, grows]);
  return held || !grows ? meals : landed.meals;
}
