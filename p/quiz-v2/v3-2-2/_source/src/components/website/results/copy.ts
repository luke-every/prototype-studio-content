import { COPY } from "@/lib/copy";
import type { Answers } from "../quiz/types";

/*
 * Small pieces of results-page copy. The hero headline's phrases live in framing.ts.
 */

// TODO(lift): replace with translation keys — each phrase pattern needs its own key, not one concatenated string

/** "a, b and c" */
export function listOf(items: string[]): string {
  return items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

// Both tables read the same lines, so an avoided allergen and a meal's allergen are the same text and can be matched
const ALLERGEN_NAMES: Record<string, string> = {
  gluten: COPY.story.allergenNames.gluten,
  soy: COPY.story.allergenNames.soy,
  mustard: COPY.story.allergenNames.mustard,
  nuts: COPY.story.allergenNames.treeNuts,
  sesame: COPY.story.allergenNames.sesame,
  celery: COPY.story.allergenNames.celery,
};

/** The engine's EU allergen names, as the pages say them */
export const ALLERGEN_SHORT: Record<string, string> = {
  "Cereals containing gluten": COPY.story.allergenNames.gluten,
  Soybeans: COPY.story.allergenNames.soy,
  "Tree nuts": COPY.story.allergenNames.treeNuts,
  Peanuts: COPY.story.allergenNames.peanuts,
  Sesame: COPY.story.allergenNames.sesame,
  Mustard: COPY.story.allergenNames.mustard,
  Celery: COPY.story.allergenNames.celery,
};

/** Which of the allergens they avoid (in plain words) a meal contains */
export function allergensIn(meal: { contains: string[] }, avoided: string[]): string[] {
  return meal.contains.flatMap((name) => (avoided.includes(ALLERGEN_SHORT[name]) ? ALLERGEN_SHORT[name] : []));
}

/** The allergens the engine left out, in plain words; empty when none were picked */
export function allergensOf(answers: Answers): string[] {
  if (answers.allergy[0] !== "yes") return [];
  return answers.allergyWhich.flatMap((a) => ALLERGEN_NAMES[a] ?? []);
}

/** Why an add-on is recommended: the answer that earned it, or a plain fact about it. Never a health claim */
export function addOnReason(key: string, why: string): string {
  const reason = COPY.story.addOnReasons;
  if (why === "More protein") return reason.askedForProtein;
  if (why === "More fibre") return reason.askedForFibre;
  if (why === "Likes spicy food") return reason.likesSpicy;
  if (key === "boonian" || key === "planted") return reason.extraProtein;
  if (key === "porridge" || key === "redberry") return reason.breakfastToGoWithMeals;
  if (key === "dg3" || key === "mt3" || key === "tb3") return reason.drinkableBreakfast;
  if (key === "herbal") return reason.lowSugar;
  if (key === "pickme") return reason.snackBalls;
  if (key === "bites") return reason.sweetToShare;
  return reason.sweetAfterDinner;
}
