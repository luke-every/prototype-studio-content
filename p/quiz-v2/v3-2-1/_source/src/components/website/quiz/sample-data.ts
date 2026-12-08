import { COPY } from "@/lib/copy";
import type { Affirmation, Answers, ChallengeId, Question, StepKey } from "./types";

// TODO(lift): sample data — replace with the quiz definition from the CMS
export const QUESTIONS: Question[] = [
  {
    id: "goal",
    shuffle: true,
    type: "single",
    question: COPY.quiz.goal.question,
    sub: "",
    options: [
      { value: "protein", label: COPY.quiz.goal.options[0], icon: "🏃" },
      { value: "portions", label: COPY.quiz.goal.options[1], icon: "🥗" },
      { value: "postpartum", label: COPY.quiz.goal.options[2], icon: "🤱" },
      { value: "better", label: COPY.quiz.goal.options[3], icon: "🧘" },
      { value: "gut", label: COPY.quiz.goal.options[4], icon: "🥬" },
    ],
  },
  {
    id: "whyWeight",
    type: "multi",
    question: COPY.quiz.whyWeight.question,
    sub: COPY.quiz.whyWeight.helper,
    options: [
      { value: "steady", label: COPY.quiz.whyWeight.options[0], icon: "✨" },
      { value: "few", label: COPY.quiz.whyWeight.options[1], icon: "⚡️" },
      { value: "lots", label: COPY.quiz.whyWeight.options[2], icon: "⚖️" },
      { value: "doctor", label: COPY.quiz.whyWeight.options[3], icon: "🩺" },
    ],
  },
  {
    id: "whyFitness",
    type: "multi",
    question: COPY.quiz.whyFitness.question,
    sub: COPY.quiz.whyFitness.helper,
    options: [
      { value: "muscle", label: COPY.quiz.whyFitness.options[0], icon: "💪" },
      { value: "lean", label: COPY.quiz.whyFitness.options[1], icon: "🏃‍♀️" },
      { value: "energy", label: COPY.quiz.whyFitness.options[2], icon: "⚡️" },
      { value: "full", label: COPY.quiz.whyFitness.options[3], icon: "🍽️" },
    ],
  },
  {
    id: "sat",
    type: "slider",
    question: COPY.quiz.satisfaction.question,
    sub: "",
    options: [],
  },
  {
    id: "challenges",
    shuffle: true,
    type: "multi",
    question: COPY.quiz.challenges.question,
    sub: COPY.quiz.challenges.helper,
    options: [
      { value: "time", label: COPY.quiz.challenges.options[0], icon: "🕰️" },
      { value: "decide", label: COPY.quiz.challenges.options[1], icon: "🤔" },
      { value: "balance", label: COPY.quiz.challenges.options[2], icon: "⚖️" },
      { value: "waste", label: COPY.quiz.challenges.options[3], icon: "🗑️" },
      { value: "cooking", label: COPY.quiz.challenges.options[4], icon: "🍱" },
      { value: "budget", label: COPY.quiz.challenges.options[5], icon: "💶" },
    ],
  },
  {
    id: "week",
    shuffle: true,
    type: "multi",
    question: COPY.quiz.week.question,
    sub: COPY.quiz.week.helper,
    options: [
      { value: "work", label: COPY.quiz.week.options[0], icon: "💼" },
      { value: "family", label: COPY.quiz.week.options[1], icon: "👨‍👩‍👧" },
      { value: "training", label: COPY.quiz.week.options[2], icon: "🏃‍♀️" },
      { value: "friends", label: COPY.quiz.week.options[3], icon: "🥂" },
      { value: "everything", label: COPY.quiz.week.options[4], icon: "🎲" },
    ],
  },
  {
    id: "household",
    type: "single",
    question: COPY.quiz.household.question,
    sub: "",
    options: [
      { value: "alone", label: COPY.quiz.household.options[0], icon: "🙋" },
      { value: "partner", label: COPY.quiz.household.options[1], icon: "👫" },
      { value: "family", label: COPY.quiz.household.options[2], icon: "👨‍👩‍👧" },
      { value: "roommates", label: COPY.quiz.household.options[3], icon: "🧑‍🤝‍🧑" },
    ],
  },
  {
    id: "spicy",
    type: "single",
    question: COPY.quiz.spicy.question,
    sub: "",
    options: [
      { value: "very", label: COPY.quiz.spicy.options[0], icon: "🔥" },
      { value: "medium", label: COPY.quiz.spicy.options[1], icon: "🌶️" },
      { value: "can", label: COPY.quiz.spicy.options[2], icon: "🫑" },
      { value: "no", label: COPY.quiz.spicy.options[3], icon: "🚫" },
    ],
  },
  {
    id: "cuisine",
    shuffle: true,
    type: "multi",
    question: COPY.quiz.cuisine.question,
    sub: COPY.quiz.cuisine.helper,
    options: [
      { value: "asian", label: COPY.quiz.cuisine.options[0], icon: "🍜" },
      { value: "indian", label: COPY.quiz.cuisine.options[1], icon: "🍛" },
      { value: "italian", label: COPY.quiz.cuisine.options[2], icon: "🍝" },
      { value: "german", label: COPY.quiz.cuisine.options[3], icon: "🥨" },
      { value: "latin", label: COPY.quiz.cuisine.options[4], icon: "🌮" },
    ],
  },
  {
    id: "watch",
    shuffle: true,
    type: "multi",
    question: COPY.quiz.watch.question,
    sub: COPY.quiz.watch.helper,
    options: [
      { value: "protein", label: COPY.quiz.watch.options[0], icon: "🧬" },
      { value: "fibre", label: COPY.quiz.watch.options[1], icon: "🫙" },
      { value: "portions", label: COPY.quiz.watch.options[2], icon: "🍜" },
      { value: "sugar", label: COPY.quiz.watch.options[3], icon: "🍬" },
      { value: "diabetes", label: COPY.quiz.watch.options[4], icon: "🌟" },
      { value: "plants", label: COPY.quiz.watch.options[5], icon: "🥬" },
      { value: "nothing", label: COPY.quiz.watch.options[6], icon: "🎲" },
    ],
  },
  {
    id: "allergy",
    type: "single",
    question: COPY.quiz.allergy.question,
    sub: "",
    options: [
      { value: "yes", label: COPY.quiz.allergy.options[0], icon: "" },
      { value: "no", label: COPY.quiz.allergy.options[1], icon: "" },
      { value: "unsure", label: COPY.quiz.allergy.options[2], icon: "" },
    ],
  },
  {
    id: "allergyWhich",
    type: "multi",
    question: COPY.quiz.allergyWhich.question,
    sub: COPY.quiz.allergyWhich.helper,
    options: [
      { value: "gluten", label: COPY.quiz.allergyWhich.options[0], icon: "" },
      { value: "soy", label: COPY.quiz.allergyWhich.options[1], icon: "" },
      { value: "mustard", label: COPY.quiz.allergyWhich.options[2], icon: "" },
      { value: "nuts", label: COPY.quiz.allergyWhich.options[3], icon: "" },
      { value: "sesame", label: COPY.quiz.allergyWhich.options[4], icon: "" },
      { value: "celery", label: COPY.quiz.allergyWhich.options[5], icon: "" },
      { value: "other", label: COPY.quiz.allergyWhich.options[6], icon: "" },
    ],
  },
];

/** The goal answers that are followed by a question about what drives them */
const WHY_STEP: Record<string, StepKey> = { portions: "whyWeight", protein: "whyFitness" };

/** The quiz in order for these answers: the goal and the allergy each open a follow-up question of their own. */
export function stepsFor(answers: Answers): StepKey[] {
  const why = WHY_STEP[answers.goal[0]];
  return [
    "intro",
    "goal",
    ...(why ? [why] : []),
    "aff-goal",
    "sat",
    "challenges",
    "aff-chal",
    "week",
    "household",
    "break",
    "spicy",
    "cuisine",
    "watch",
    "allergy",
    ...(answers.allergy[0] === "yes" ? (["allergyWhich"] as const) : []),
    "email",
    "load",
  ];
}

// TODO(lift): sample data — replace with translation keys
/** The quiz's two parts and the box they lead to, listed on the intro and again at the break */
export const SECTIONS: { title: string; sub: string }[] = COPY.quiz.intro.sections;

/** The same list at the break */
export const SECTIONS_AT_BREAK: { title: string; sub: string }[] = COPY.quiz.breakBeforeTastes.sections;

/** How full each part's progress segment is, 0 to 1: about you runs up to the break, your food from it to the loader */
export function sectionProgress(steps: StepKey[], index: number): [number, number] {
  const breakAt = steps.indexOf("break");
  const last = steps.length - 1;
  return [Math.min(1, index / breakAt), Math.max(0, (index - breakAt) / (last - breakAt))];
}

/** One entry per point on the slider, so every one of the five has a label and a face. */
export const SATISFACTION: { face: string; label: string }[] = [
  { face: "😟", label: COPY.quiz.satisfaction.labels[0] },
  { face: "🤔", label: COPY.quiz.satisfaction.labels[1] },
  { face: "😅", label: COPY.quiz.satisfaction.labels[2] },
  { face: "☺️", label: COPY.quiz.satisfaction.labels[3] },
  { face: "🤩", label: COPY.quiz.satisfaction.labels[4] },
];

/** Before the knob is touched the face is a neutral one of its own, held after the five. */
export const SATISFACTION_BLANK = "\u{1F636}";

export const SLIDER_POINTS = 5;
export const SLIDER_KNOB_PX = 48;
export const AUTO_ADVANCE_MS = 300;

// TODO(lift): sample data — replace with the affirmation copy from the CMS
/** After the goal, the same for everyone. */
export const AFFIRMATION_GOAL: Affirmation = {
  image: "img/aff-fitness.png",
  headline: COPY.quiz.goalAffirmation.headline,
  sub: "",
  note: COPY.quiz.goalAffirmation.note,
};

// TODO(lift): sample data — replace with the affirmation copy from the CMS
/**
 * After the goal follow-up, for the goals that have something specific to say; the rest get
 * AFFIRMATION_GOAL. Facts only, from the menu data: the most protein in one meal is 36.5 g; 34 of 47 are under 520 kcal.
 */
export const AFFIRMATION_BY_GOAL: Partial<Record<string, Affirmation>> = {
  protein: {
    image: "img/aff-fitness.png",
    headline: COPY.quiz.fitnessAffirmation.headline,
    sub: COPY.quiz.fitnessAffirmation.sub,
    note: "",
  },
  portions: {
    image: "img/aff-weight.png",
    headline: COPY.quiz.weightAffirmation.headline,
    sub: COPY.quiz.weightAffirmation.sub,
    note: "",
  },
};

// TODO(lift): sample data — replace with the affirmation copy from the CMS
/** After the challenges, keyed by the challenge picked first. */
export const AFFIRMATION_CHALLENGE: Record<ChallengeId, Affirmation> = {
  time: {
    image: "img/chal-time.png",
    headline: COPY.quiz.challengeAffirmations.time.headline,
    sub: COPY.quiz.challengeAffirmations.time.sub,
    note: "",
  },
  decide: {
    image: "img/chal-decide.png",
    headline: COPY.quiz.challengeAffirmations.decide.headline,
    sub: COPY.quiz.challengeAffirmations.decide.sub,
    note: "",
  },
  balance: {
    image: "img/chal-balance.png",
    headline: COPY.quiz.challengeAffirmations.balance.headline,
    sub: COPY.quiz.challengeAffirmations.balance.sub,
    note: "",
  },
  waste: {
    image: "img/chal-waste.png",
    headline: COPY.quiz.challengeAffirmations.waste.headline,
    sub: COPY.quiz.challengeAffirmations.waste.sub,
    note: "",
  },
  cooking: {
    image: "img/chal-cooking.png",
    headline: COPY.quiz.challengeAffirmations.cooking.headline,
    sub: COPY.quiz.challengeAffirmations.cooking.sub,
    note: "",
  },
  budget: {
    image: "img/chal-budget.png",
    headline: COPY.quiz.challengeAffirmations.budget.headline,
    sub: COPY.quiz.challengeAffirmations.budget.sub,
    note: "",
  },
};

// TODO(lift): sample data — replace with the loader copy from the CMS
export const LOAD_LINES: string[] = COPY.quiz.loader.lines;

/** When each loader line arrives (ms). Each ticks 740ms later. Re-space by hand if LOAD_LINES changes. */
export const LOAD_STARTS: number[] = [620, 1520, 2420, 3320];
export const LOAD_TICK_AFTER_MS = 740;
/** How long the work itself is shown before the handover to the results */
export const LOAD_MS = 4500;
/** The results are built behind the opaque loader at this point */
export const LOAD_BUILD_MS = 750;
export const LOAD_PHASE_IN_MS = 320;

export const EMPTY_ANSWERS: Answers = {
  goal: [],
  whyWeight: [],
  whyFitness: [],
  sat: [],
  challenges: [],
  week: [],
  household: [],
  spicy: [],
  cuisine: [],
  watch: [],
  allergy: [],
  allergyWhich: [],
};

// TODO(lift): fake — a filled-in quiz for ?start=loader and ?start=results, so the results have answers to read back
export const SAMPLE_ANSWERS: Answers = {
  ...EMPTY_ANSWERS,
  whyFitness: ["muscle"],
  sat: ["3"],
  challenges: ["time", "decide"],
  week: ["work"],
  household: ["partner"],
  spicy: ["medium"],
  cuisine: ["italian"],
  watch: ["fibre", "sugar"],
  allergy: ["no"],
};

// TODO(lift): fake — the loader paces itself to look like work; production waits on the real match
/**
 * Nothing moves on by itself in the testing build, so a "Continue to my result" button appears at
 * LOAD_MS and the handover waits for a tap. The HTML prototype this was ported from hands over by
 * itself at LOAD_MS, so that is the default here.
 */
export const LOAD_WAITS_FOR_TAP = false;

/** Handover timings, in ms from the moment the loader hands over to the results */
export const HANDOVER_CLEAR_MS = 0;
export const HANDOVER_REVEAL_MS = 150;
export const HANDOVER_DONE_MS = 1500;
/** Each part of the results (the hero's elements, then the body) is revealed this much after the one before it */
export const REVEAL_STAGGER_MS = 90;

/**
 * Every image the quiz can show, fetched as soon as the sheet opens so no step waits on one:
 * every affirmation (whichever goal and challenge get picked), the intro and the loader.
 */
export const QUIZ_IMAGES: string[] = [
  "img/introRoutine.png",
  "img/EveBase.svg",
  "img/EveHeart.svg",
  AFFIRMATION_GOAL.image,
  ...Object.values(AFFIRMATION_BY_GOAL).flatMap((affirmation) => (affirmation ? [affirmation.image] : [])),
  ...Object.values(AFFIRMATION_CHALLENGE).map((affirmation) => affirmation.image),
];
