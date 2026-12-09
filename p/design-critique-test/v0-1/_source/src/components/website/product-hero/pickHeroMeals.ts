import type { BundleMeal } from "@/components/website/bundle-v3/types";

/** The first `count` different meals in a box, for the hero's menu tiles. A box lists a meal once per portion, so repeats are dropped. */
export function pickHeroMeals(meals: BundleMeal[], count: number): BundleMeal[] {
  return Array.from(new Map(meals.map((meal) => [meal.id, meal])).values()).slice(0, count);
}
