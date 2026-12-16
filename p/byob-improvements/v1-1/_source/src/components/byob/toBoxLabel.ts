import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";

/** What the heading says the box holds: "10 meals", or "10 meals, 1 addon" when it has add-ons. `meals` is the box's count, add-ons included. */
export function toBoxLabel(meals: number, addons: number): string {
  const copy = COPY.miniCart;
  const only = meals - addons;
  const mealsText = fillCopy(only === 1 ? copy.boxMeal : copy.boxMeals, { count: only });
  return addons > 0 ? `${mealsText}, ${fillCopy(addons === 1 ? copy.boxAddon : copy.boxAddons, { count: addons })}` : mealsText;
}
