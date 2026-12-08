import { COPY } from "@/lib/copy";
import type { Answers } from "../quiz/types";
import type { Headline } from "./framing";

// TODO(lift): replace with translation keys
const SPICE: Record<string, string> = COPY.story.tasteHeadline.spice;
/** Who the meals are for, when it is more than them; just them needs no saying */
const FOR: Record<string, string> = COPY.story.tasteHeadline.household;
const CUISINE: Record<string, string> = COPY.story.tasteHeadline.cuisines;
const WATCH: Record<string, string> = COPY.story.tasteHeadline.watch;

/** "A, B and C" with each item as a chip */
function list(items: string[], last: string): Headline {
  return items.flatMap((item, i) => [
    i === 0 ? "" : i === items.length - 1 ? last : ", ",
    { answer: item },
  ]);
}

/** Their taste as one sentence: "Meals for you and your partner that are a little spicy, leaning Italian & Indian with low sugar and high fibre." */
export function tasteHeadline(answers: Answers): Headline {
  const spice = SPICE[answers.spicy[0]];
  const cuisines = answers.cuisine.flatMap((c) => CUISINE[c] ?? []);
  const look = answers.watch.flatMap((w) => WATCH[w] ?? []);
  const who = FOR[answers.household[0]];
  return [
    who ? `Meals for ${who} that are ` : "Meals that are ",
    ...(spice ? [{ answer: spice }] : []),
    ...(cuisines.length > 2
      ? [", across ", { answer: COPY.story.tasteHeadline.diverseCuisines }]
      : cuisines.length
        ? [", leaning ", { answer: `${cuisines.join(" & ")} 🍽️` }]
        : []),
    ...(look.length ? [" with ", ...list(look, " and ")] : []),
    ".",
  ];
}
