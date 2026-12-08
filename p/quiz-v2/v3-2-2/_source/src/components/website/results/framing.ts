import { COPY } from "@/lib/copy";
import type { EngineAnswers } from "@/lib/recommendation";
import type { Answers } from "../quiz/types";
import { boxHeat } from "./highlights";
import type { Box, BoxLine } from "./useBox";

/**
 * Three ways to share the quiz out over the hero headline, the hero's three numbers and the tags under
 * "What's in your box". Variants A, B and C each use one.
 *
 * 1 · You:   headline = who + goal (+ your week) + what you watch; numbers = nutrition; tags = food
 * 2 · Why:   headline = goal + what's hard;                       numbers = preferences; tags = nutrition
 * 3 · Food:  headline = taste + what you watch;                   numbers = nutrition; tags = who you are
 *
 * Every headline is built from slots: each answer maps to a phrase written to fit its slot, and a slot
 * with no answer drops out, so the sentence reads naturally whatever was picked.
 */
export type Framing = 1 | 2 | 3;

/** A headline: plain words, and the phrases that came from their answers (set apart on the page) */
export type Headline = (string | { answer: string; emoji?: string })[];

const a = (answer: string, emoji?: string) => ({ answer, emoji });

// TODO(lift): replace with translation keys — one key per slot phrase

/* ---------- 1 · You ---------- */

/** Who it's for: the lead-in stays plain, only the people are set apart */
const WHO: Record<EngineAnswers["house"], [lead: string, who: string]> = {
  me: ["Meals for ", COPY.story.heroHeadline.household.me],
  partner: ["Meals for ", COPY.story.heroHeadline.household.partner],
  family: ["Meals for ", COPY.story.heroHeadline.household.family],
  room: ["Meals for ", COPY.story.heroHeadline.household.room],
};

/** The goal as something they're doing. Weight is said softly, the doctor never */
const GOAL_DOING: Record<string, Record<string, string>> = COPY.story.heroHeadline.goalDoing;
/** The same phrases starting a sentence, for the reference angles */
const GOAL_DOING_SENTENCE: Record<string, Record<string, string>> = COPY.story.heroHeadline.goalDoingSentence;

/** Their week, as when it happens; "a bit of everything" says nothing, so it drops out */
const WEEK_WHEN: Record<string, string> = COPY.story.heroHeadline.weekWhen;

/** What they look for. Diabetes is never said, and everything is plant-based, so that isn't either */
const WATCH_MORE: Record<string, string> = COPY.story.heroHeadline.watchMore;

function goalDoing(
  answers: Answers,
  table: Record<string, Record<string, string>> = GOAL_DOING,
): string {
  const goal = answers.goal[0] ?? "protein";
  const phrases = table[goal] ?? table.protein;
  const why =
    goal === "protein"
      ? answers.whyFitness[0]
      : goal === "portions"
        ? answers.whyWeight[0]
        : undefined;
  return (why && phrases[why]) || phrases.default;
}

/** "Meals for you and your partner, building muscle through busy weeks, with more fibre and less sugar." */
function youHeadline(answers: Answers, engine: EngineAnswers): Headline {
  const week = answers.week.map((w) => WEEK_WHEN[w]).find(Boolean);
  const watch = answers.watch.flatMap((w) => WATCH_MORE[w] ?? []);
  return [
    WHO[engine.house][0],
    a(WHO[engine.house][1]),
    ", ",
    a(goalDoing(answers)),
    ...(week ? [" ", a(week)] : []),
    ...(watch.length ? [", with ", ...joined(watch)] : []),
    ".",
  ];
}

/* ---------- 2 · Why ---------- */

const GOAL_DO: Record<string, Record<string, string>> = COPY.story.heroHeadline.goalDo;

/** The goal as what the meals help them do: "build muscle", "look after your gut" */
function goalDo(answers: Answers): string {
  const goal = answers.goal[0] ?? "protein";
  const phrases = GOAL_DO[goal] ?? GOAL_DO.protein;
  const why =
    goal === "protein"
      ? answers.whyFitness[0]
      : goal === "portions"
        ? answers.whyWeight[0]
        : undefined;
  return (why && phrases[why]) || phrases.default;
}

/** The emoji that ends the goal's answer in "Made to help you …", in the quiz's emoji style */
const GOAL_EMOJI: Record<string, string> = {
  protein: "💪",
  portions: "🥗",
  postpartum: "🍼",
  better: "🌿",
  gut: "🌱",
};
const WITHOUT_EMOJI: Record<string, string> = {
  time: "⏱️",
  decide: "🤔",
  balance: "🗓️",
  waste: "♻️",
  cooking: "🍳",
  budget: "💸",
};

/** What gets in their way, as what they get to skip: it follows a plain "without" */
const WITHOUT: Record<string, string> = COPY.story.heroHeadline.challengeWithout;

/**
 * "Made to help you build muscle, without finding the time to cook." The goal, and the challenge they
 * tapped first as what they get to skip; with no challenge, their week instead ("…, through busy weeks"),
 * so the sentence keeps two of their answers; with neither, the goal alone.
 */
export function whyHeadline(answers: Answers): Headline {
  const doing = goalDo(answers);
  const without = WITHOUT[answers.challenges[0] ?? ""];
  const doingChip = a(doing, GOAL_EMOJI[answers.goal[0] ?? "protein"]);
  if (without)
    return [
      "Made to help you ",
      doingChip,
      ", without ",
      a(without, WITHOUT_EMOJI[answers.challenges[0] ?? ""]),
      ".",
    ];
  const week = answers.week.map((w) => WEEK_WHEN[w]).find(Boolean);
  return [
    "Made to help you ",
    doingChip,
    ...(week ? [", ", a(week)] : []),
    ".",
  ];
}

/* ---------- A's headline constructs, switched in the review harness ---------- */

export type HeadlineAngle = "identity" | "challenge" | "food";

// TODO(lift): prototype review only — the constructs A is trying; one wins and the rest go
export const HEADLINE_ANGLES: { value: HeadlineAngle; label: string }[] = [
  { value: "identity", label: COPY.story.heroHeadline.angleOptions.identity },
  { value: "challenge", label: COPY.story.heroHeadline.angleOptions.challenge },
  { value: "food", label: COPY.story.heroHeadline.angleOptions.food },
];

/* each answer's emoji, in the quiz's emoji style, to end its chip */
const HOUSE_EMOJI: Record<EngineAnswers["house"], string> = {
  me: "🍽️",
  partner: "👫",
  family: "👨‍👩‍👧",
  room: "🏠",
};
const WATCH_EMOJI: Record<string, string> = {
  protein: "🫘",
  fibre: "🫛",
  portions: "🥣",
  sugar: "🍬",
};
const CUISINE_EMOJI: Record<string, string> = {
  Asian: "🍜",
  Indian: "🍛",
  Italian: "🍝",
  German: "🥨",
  "Latin American Food": "🌮",
};
const SPICE_EMOJI: Record<EngineAnswers["spice"], string | undefined> = {
  not: undefined,
  ok: "🌶️",
  medium: "🌶️",
  very: "🔥",
};

/** "A, B and C" as chips, each with its own emoji */
function chips(items: { text: string; emoji?: string }[]): Headline {
  return items.flatMap((item, i) =>
    i === 0
      ? [a(item.text, item.emoji)]
      : [i === items.length - 1 ? " and " : ", ", a(item.text, item.emoji)],
  );
}

/** "Meals for [you and your partner 👫], [building muscle 💪] with [more fibre 🫛] and [less sugar 🍬]." */
function identityHeadline(answers: Answers, engine: EngineAnswers): Headline {
  const watch = answers.watch.flatMap((w) =>
    WATCH_MORE[w] ? [{ text: WATCH_MORE[w], emoji: WATCH_EMOJI[w] }] : [],
  );
  return [
    WHO[engine.house][0],
    a(WHO[engine.house][1], HOUSE_EMOJI[engine.house]),
    ", ",
    a(goalDoing(answers), GOAL_EMOJI[answers.goal[0] ?? "protein"]),
    ...(watch.length ? [" with ", ...chips(watch)] : []),
    ".",
  ];
}

/** "Plant-based meals for [you and your partner 👫], [a little spicy 🌶️] and leaning [Italian 🍝]." */
function foodFirstHeadline(answers: Answers, engine: EngineAnswers): Headline {
  return [
    "Plant-based meals for ",
    a(WHO[engine.house][1], HOUSE_EMOJI[engine.house]),
    ", ",
    a(SPICE_IS[engine.spice], SPICE_EMOJI[engine.spice]),
    ...(engine.cuisines.length
      ? [
          " and leaning ",
          ...chips(
            engine.cuisines.map((c) => ({
              text: CUISINE[c] ?? c,
              emoji: CUISINE_EMOJI[c],
            })),
          ),
        ]
      : []),
    ".",
  ];
}

export function angleHeadline(
  angle: HeadlineAngle,
  answers: Answers,
  engine: EngineAnswers,
): Headline {
  if (angle === "challenge") return whyHeadline(answers);
  return angle === "food"
    ? foodFirstHeadline(answers, engine)
    : identityHeadline(answers, engine);
}

/* ---------- 3 · Food ---------- */

const SPICE_IS: Record<EngineAnswers["spice"], string> = COPY.story.heroHeadline.spiceIs;

/** "Plant-based meals that are [a little spicy], leaning [Italian], with [more fibre] and [less sugar]." */
function foodHeadline(answers: Answers, engine: EngineAnswers): Headline {
  const cuisines = engine.cuisines.map((c) => CUISINE[c] ?? c);
  const watch = answers.watch.flatMap((w) => WATCH_MORE[w] ?? []);
  return [
    "Plant-based meals that are ",
    a(SPICE_IS[engine.spice]),
    ...(cuisines.length ? [", leaning ", ...joined(cuisines)] : []),
    ...(watch.length ? [", with ", ...joined(watch)] : []),
    ".",
  ];
}

function joined(items: string[]): Headline {
  return items.flatMap((item, i) =>
    i === 0 ? [a(item)] : [i === items.length - 1 ? " and " : ", ", a(item)],
  );
}

/* ---------- the headline angles, side by side (reference only) ---------- */

/** The spice as the word before "meals" */
const SPICE_MEALS: Record<EngineAnswers["spice"], string> = COPY.story.heroHeadline.spiceMeals;

// TODO(lift): prototype reference only — the angles proposed for A's sentence, for the Heroes page
/**
 * Five ways to say their answers in the hero, each the goal plus one or two others, from the same
 * phrases as the live sentences. A missing answer drops its part, so every one still reads.
 */
export function headlineAngles(
  answers: Answers,
  engine: EngineAnswers,
): { label: string; headline: Headline }[] {
  const doing = goalDo(answers);
  const goingOn = goalDoing(answers, GOAL_DOING_SENTENCE);
  const without = WITHOUT[answers.challenges[0] ?? ""];
  const week = answers.week.map((w) => WEEK_WHEN[w]).find(Boolean);
  const cuisines = engine.cuisines.map((c) => CUISINE[c] ?? c).slice(0, 2);
  const who = WHO[engine.house][1];
  return [
    {
      label: COPY.story.heroHeadline.referenceAngles[0],
      headline: whyHeadline(answers),
    },
    {
      label: COPY.story.heroHeadline.referenceAngles[1],
      headline: [
        a(goingOn),
        ...(week ? [", made easy ", a(week)] : []),
        ".",
      ],
    },
    {
      label: COPY.story.heroHeadline.referenceAngles[2],
      headline: [
        "Meals to ",
        a(doing),
        ", ",
        a(SPICE_IS[engine.spice]),
        ...(cuisines.length ? [" and leaning ", ...joined(cuisines)] : []),
        ".",
      ],
    },
    {
      label: COPY.story.heroHeadline.referenceAngles[3],
      headline: [
        a(SPICE_MEALS[engine.spice]),
        " meals to ",
        a(doing),
        ...(without ? [", without ", a(without)] : []),
        ".",
      ],
    },
    {
      label: COPY.story.heroHeadline.referenceAngles[4],
      headline: ["Meals for ", a(who), ", to ", a(doing), "."],
    },
  ];
}

export function headlineFor(
  framing: Framing,
  answers: Answers,
  engine: EngineAnswers,
): Headline {
  if (framing === 1) return youHeadline(answers, engine);
  if (framing === 2) return whyHeadline(answers);
  return foodHeadline(answers, engine);
}

/* ---------- the three numbers: nutrition only ---------- */

export type Nutrient = "prot" | "fib" | "sugar" | "kcal";

const GOAL_NUTRIENT: Record<EngineAnswers["goal"], Nutrient> = {
  fitness: "prot",
  baby: "prot",
  easy: "prot",
  lose: "kcal",
  gut: "fib",
};
const WATCH_NUTRIENT: Record<string, Nutrient> = {
  protein: "prot",
  fibre: "fib",
  sugar: "sugar",
  portions: "kcal",
};

/** The goal's nutrient leads, then what they look for, then protein, fibre and kcal to fill three */
export function nutrientsFor(
  answers: Answers,
  engine: EngineAnswers,
): Nutrient[] {
  const order: Nutrient[] = [
    GOAL_NUTRIENT[engine.goal],
    ...answers.watch.flatMap((w) => WATCH_NUTRIENT[w] ?? []),
    "prot",
    "fib",
    "kcal",
  ];
  return [...new Set(order)].slice(0, 3);
}

export const NUTRIENT_LABEL: Record<Nutrient, string> = COPY.story.heroNumbers.nutrientLabels;

/** A hero number: the value, its unit set small beside it, and the label under it. `heat` shows chillies instead */
export type HeroTile = {
  key: string;
  value: number | string;
  unit: string;
  label: string;
  heat?: 1 | 2 | 3;
};

/** The three hero numbers: the box's nutrition, or for "why" its preferences */
export function heroTilesFor(
  framing: Framing,
  answers: Answers,
  box: Box,
): HeroTile[] {
  if (framing === 2) return preferenceTiles(box);
  return nutrientsFor(answers, box.engine).map((nutrient) => ({
    key: nutrient,
    value: nutrientAverage(box.lines, nutrient),
    unit: nutrient === "kcal" ? "" : "g",
    label: NUTRIENT_LABEL[nutrient],
  }));
}

/** Per meal, a meal that's in twice counting twice */
export function nutrientAverage(lines: BoxLine[], nutrient: Nutrient): number {
  const units = lines.reduce((n, line) => n + line.qty, 0);
  return Math.round(
    lines.reduce((sum, line) => sum + line.meal[nutrient] * line.qty, 0) /
      Math.max(units, 1),
  );
}

/** The box in three facts: how many meals, how hot they are, and that they're all plant-based */
function preferenceTiles(box: Box): HeroTile[] {
  const heat = boxHeat(box.lines);
  return [
    { key: "meals", value: box.units, unit: "", label: COPY.story.heroNumbers.meals },
    { key: "heat", value: "", unit: "", label: HEAT[heat - 1], heat },
    { key: "plant", value: 100, unit: "%", label: COPY.story.heroNumbers.plantBased },
  ];
}

/* ---------- names, as the page says them ---------- */

const CUISINE: Record<string, string> = {
  "Latin American Food": COPY.story.heroHeadline.cuisineNames.latinAmerican,
};
const HEAT = COPY.story.heroNumbers.heatLevels;

/* ---------- their taste, as keywords ---------- */

// TODO(lift): replace with translation keys
const SPICE_KEYWORD: Record<EngineAnswers["spice"], string> = COPY.story.tasteKeywords.spice;

const KEYWORD_WATCH: Record<string, string> = COPY.story.tasteKeywords.watch;

/**
 * What they told us about their food, in their words: spice, each cuisine they love, what they look
 * for, each allergen they avoid. Never the goal or diabetes. "Medium spicy – Italian – More fibre – No gluten"
 */
export function tasteKeywords(
  answers: Answers,
  engine: EngineAnswers,
  allergens: string[],
): string {
  const look = answers.watch.flatMap((w) => KEYWORD_WATCH[w] ?? []);
  const words = [
    SPICE_KEYWORD[engine.spice],
    ...engine.cuisines.map((c) => CUISINE[c] ?? c),
    ...look,
    ...allergens.map((a) => `${COPY.story.tasteKeywords.noAllergen} ${a}`),
  ];
  return words.join(" – ");
}
