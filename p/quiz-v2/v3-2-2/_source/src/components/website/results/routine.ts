import type { Goal, Meal } from "@/lib/recommendation";
import { COPY } from "@/lib/copy";
import type { Answers } from "../quiz/types";

type Line = { meal: Meal; qty: number };

/**
 * One rule we applied for their goal. On the page: the rule, and the one fact that makes it matter.
 * In the full story: the reasoning in full, and a number from their own routine that shows the rule held.
 * The rules follow the goal criteria in lib/recommendation.ts, so they say what the engine actually did.
 */
export type Principle = {
  /** Which rule it is, for keys; not shown */
  id: string;
  did: string;
  /** A's line for the rule: what's in the meals and what it does for you, so it answers the heading on its own */
  headline: string;
  /** A's second page: the rule as a title, with no numbers in it */
  title: string;
  /** A few words, for where the rule is only named */
  label: string;
  short: string;
  long: string;
  /** The facts sheet: the reasoning and evidence the card only names, without repeating it */
  why: string;
  /** The facts sheet: how the rule shows up when they eat, in a line */
  inPlan: string;
  /** The facts sheet and B's accordion: the references behind the [[id]] markers in `why`, `facts` and `more`, in the order they are cited (see sources.tsx) */
  sources: string[];
  /** The facts behind the why: what the DGE and EFSA recommend, with [[id]] markers (see sources.tsx) */
  facts: string;
  /** A little more, for the "Learn more" modal only */
  more?: string;
  /** Which page shows it: a1 is A's facts (and not B), a2 is B's story of what we chose (and not A) */
  only?: "a1" | "a2";
  /** The row's marker, in the quiz's emoji style */
  icon: string;
  /** The evidence from their own meals: a number set large, and what it counts */
  stat: (lines: Line[]) => { value: string; label: string };
};

export type Routine = {
  /** Variant B's recommendation heading, fitted to the goal and its follow-up */
  recommendation: string;
  /** D's recommendation step heading: what the meals were picked to do, so it stands on its own as a screen */
  picked: string;
  /** What the meals do for them, as the end of a sentence: "Designed by chefs to …" */
  to: string;
  /** The full story's eyebrow and opening paragraph */
  storyTitle: string;
  storyIntro: string;
  principles: Principle[];
};

const unitsOf = (lines: Line[]) => lines.reduce((n, line) => n + line.qty, 0);
const avg = (lines: Line[], key: "prot" | "fib" | "kcal") =>
  Math.round(
    lines.reduce((sum, line) => sum + line.meal[key] * line.qty, 0) /
      unitsOf(lines),
  );
const count = (lines: Line[], test: (meal: Meal) => boolean) =>
  lines.reduce((n, line) => n + (test(line.meal) ? line.qty : 0), 0);
const cuisines = (lines: Line[]) =>
  new Set(lines.map((line) => line.meal.cuis)).size;

// TODO(lift): replace with translation keys
const avgFibre = (lines: Line[]) => ({
  value: `${avg(lines, "fib")} g`,
  label: COPY.story.routineStats.fibre,
});
const avgProtein = (lines: Line[]) => ({
  value: `${avg(lines, "prot")} g`,
  label: COPY.story.routineStats.protein,
});
const ratingStat = (lines: Line[]) => ({
  value: (
    lines.reduce((sum, line) => sum + line.meal.rating * line.qty, 0) /
    unitsOf(lines)
  ).toFixed(1),
  label: COPY.story.routineStats.rating,
});
const tasteStat = (lines: Line[]) => ({
  value: `${cuisines(lines)}`,
  label: COPY.story.routineStats.cuisines,
});

// TODO(lift): sample data — every fact needs a nutritionist's sign-off and a cited source before it ships; copy is a first draft
const GUT = COPY.story.routinePrinciples.gut;
const FITNESS = COPY.story.routinePrinciples.fitness;
const LOSE = COPY.story.routinePrinciples.lose;
const BABY = COPY.story.routinePrinciples.baby;
const EASY = COPY.story.routinePrinciples.easy;
const ROUTINES: Record<
  Goal,
  Omit<Routine, "recommendation" | "picked" | "to">
> = {
  gut: {
    storyTitle: GUT.storyTitle,
    storyIntro: GUT.storyIntro,
    principles: [
      {
        id: "fibre",
        did: GUT.principles.fibre.did,
        headline: GUT.principles.fibre.headline,
        title: GUT.principles.fibre.title,
        label: GUT.principles.fibre.label,
        short: GUT.principles.fibre.short,
        long: GUT.principles.fibre.long,
        icon: "🌾",
        why: GUT.principles.fibre.why,
        facts: GUT.principles.fibre.facts,
        more: GUT.principles.fibre.more,
        inPlan: GUT.principles.fibre.inPlan,
        sources: ["dge-energy", "dge-fibre", "efsa-fibre"],
        stat: avgFibre,
      },
      {
        id: "protein",
        did: GUT.principles.protein.did,
        headline: GUT.principles.protein.headline,
        title: GUT.principles.protein.title,
        label: GUT.principles.protein.label,
        short: GUT.principles.protein.short,
        long: GUT.principles.protein.long,
        icon: "🫘",
        why: GUT.principles.protein.why,
        facts: GUT.principles.protein.facts,
        inPlan: GUT.principles.protein.inPlan,
        sources: ["dge-protein", "efsa-protein"],
        only: "a1",
        stat: avgProtein,
      },
      {
        id: "taste",
        did: GUT.principles.taste.did,
        headline: GUT.principles.taste.headline,
        title: GUT.principles.taste.title,
        label: GUT.principles.taste.label,
        short: GUT.principles.taste.short,
        long: GUT.principles.taste.long,
        icon: "🌶️",
        why: GUT.principles.taste.why,
        facts: GUT.principles.taste.facts,
        inPlan: GUT.principles.taste.inPlan,
        sources: [],
        only: "a2",
        stat: tasteStat,
      },
      {
        id: "variedFibre",
        did: GUT.principles.variedFibre.did,
        headline: GUT.principles.variedFibre.headline,
        title: GUT.principles.variedFibre.title,
        label: GUT.principles.variedFibre.label,
        short: GUT.principles.variedFibre.short,
        long: GUT.principles.variedFibre.long,
        icon: "🥦",
        why: GUT.principles.variedFibre.why,
        facts: GUT.principles.variedFibre.facts,
        inPlan: GUT.principles.variedFibre.inPlan,
        sources: ["dge-fibre"],
        stat: avgFibre,
      },
    ],
  },
  fitness: {
    storyTitle: FITNESS.storyTitle,
    storyIntro: FITNESS.storyIntro,
    principles: [
      {
        id: "protein",
        did: FITNESS.principles.protein.did,
        headline: FITNESS.principles.protein.headline,
        title: FITNESS.principles.protein.title,
        label: FITNESS.principles.protein.label,
        short: FITNESS.principles.protein.short,
        long: FITNESS.principles.protein.long,
        icon: "💪",
        why: FITNESS.principles.protein.why,
        facts: FITNESS.principles.protein.facts,
        more: FITNESS.principles.protein.more,
        inPlan: FITNESS.principles.protein.inPlan,
        sources: ["dge-protein", "efsa-protein"],
        stat: avgProtein,
      },
      {
        id: "bestRated",
        did: FITNESS.principles.bestRated.did,
        headline: FITNESS.principles.bestRated.headline,
        title: FITNESS.principles.bestRated.title,
        label: FITNESS.principles.bestRated.label,
        short: FITNESS.principles.bestRated.short,
        long: FITNESS.principles.bestRated.long,
        icon: "⭐",
        why: FITNESS.principles.bestRated.why,
        facts: FITNESS.principles.bestRated.facts,
        inPlan: FITNESS.principles.bestRated.inPlan,
        sources: [],
        only: "a2",
        stat: ratingStat,
      },
      {
        id: "fibre",
        did: FITNESS.principles.fibre.did,
        headline: FITNESS.principles.fibre.headline,
        title: FITNESS.principles.fibre.title,
        label: FITNESS.principles.fibre.label,
        short: FITNESS.principles.fibre.short,
        long: FITNESS.principles.fibre.long,
        icon: "🌾",
        why: FITNESS.principles.fibre.why,
        facts: FITNESS.principles.fibre.facts,
        more: FITNESS.principles.fibre.more,
        inPlan: FITNESS.principles.fibre.inPlan,
        sources: ["dge-fibre", "efsa-fibre"],
        stat: avgFibre,
      },
      {
        id: "energy",
        did: FITNESS.principles.energy.did,
        headline: FITNESS.principles.energy.headline,
        title: FITNESS.principles.energy.title,
        label: FITNESS.principles.energy.label,
        short: FITNESS.principles.energy.short,
        long: FITNESS.principles.energy.long,
        icon: "⚡",
        why: FITNESS.principles.energy.why,
        facts: FITNESS.principles.energy.facts,
        inPlan: FITNESS.principles.energy.inPlan,
        sources: ["dge-energy"],
        only: "a1",
        stat: (lines) => ({
          value: `${avg(lines, "kcal")}`,
          label: FITNESS.principles.energy.statLabel,
        }),
      },
    ],
  },
  lose: {
    storyTitle: LOSE.storyTitle,
    storyIntro: LOSE.storyIntro,
    principles: [
      {
        id: "calories",
        did: LOSE.principles.calories.did,
        headline: LOSE.principles.calories.headline,
        title: LOSE.principles.calories.title,
        label: LOSE.principles.calories.label,
        short: LOSE.principles.calories.short,
        long: LOSE.principles.calories.long,
        icon: "🥣",
        why: LOSE.principles.calories.why,
        facts: LOSE.principles.calories.facts,
        more: LOSE.principles.calories.more,
        inPlan: LOSE.principles.calories.inPlan,
        sources: ["dge-energy"],
        stat: (lines) => ({
          value: `${avg(lines, "kcal")}`,
          label: LOSE.principles.calories.statLabel,
        }),
      },
      {
        id: "protein",
        did: LOSE.principles.protein.did,
        headline: LOSE.principles.protein.headline,
        title: LOSE.principles.protein.title,
        label: LOSE.principles.protein.label,
        short: LOSE.principles.protein.short,
        long: LOSE.principles.protein.long,
        icon: "🫘",
        why: LOSE.principles.protein.why,
        facts: LOSE.principles.protein.facts,
        inPlan: LOSE.principles.protein.inPlan,
        sources: ["dge-protein", "dge-energy", "efsa-protein"],
        stat: avgProtein,
      },
      {
        id: "fibre",
        did: LOSE.principles.fibre.did,
        headline: LOSE.principles.fibre.headline,
        title: LOSE.principles.fibre.title,
        label: LOSE.principles.fibre.label,
        short: LOSE.principles.fibre.short,
        long: LOSE.principles.fibre.long,
        icon: "🌾",
        why: LOSE.principles.fibre.why,
        facts: LOSE.principles.fibre.facts,
        more: LOSE.principles.fibre.more,
        inPlan: LOSE.principles.fibre.inPlan,
        sources: ["dge-fibre", "dge-energy", "efsa-fibre"],
        only: "a1",
        stat: avgFibre,
      },
      {
        id: "bestRated",
        did: LOSE.principles.bestRated.did,
        headline: LOSE.principles.bestRated.headline,
        title: LOSE.principles.bestRated.title,
        label: LOSE.principles.bestRated.label,
        short: LOSE.principles.bestRated.short,
        long: LOSE.principles.bestRated.long,
        icon: "⭐",
        why: LOSE.principles.bestRated.why,
        facts: LOSE.principles.bestRated.facts,
        inPlan: LOSE.principles.bestRated.inPlan,
        sources: [],
        only: "a2",
        stat: ratingStat,
      },
    ],
  },
  baby: {
    storyTitle: BABY.storyTitle,
    storyIntro: BABY.storyIntro,
    principles: [
      {
        id: "protein",
        did: BABY.principles.protein.did,
        headline: BABY.principles.protein.headline,
        title: BABY.principles.protein.title,
        label: BABY.principles.protein.label,
        short: BABY.principles.protein.short,
        long: BABY.principles.protein.long,
        icon: "💪",
        why: BABY.principles.protein.why,
        facts: BABY.principles.protein.facts,
        inPlan: BABY.principles.protein.inPlan,
        sources: ["dge-protein", "efsa-protein"],
        stat: avgProtein,
      },
      {
        id: "fibre",
        did: BABY.principles.fibre.did,
        headline: BABY.principles.fibre.headline,
        title: BABY.principles.fibre.title,
        label: BABY.principles.fibre.label,
        short: BABY.principles.fibre.short,
        long: BABY.principles.fibre.long,
        icon: "🌾",
        why: BABY.principles.fibre.why,
        facts: BABY.principles.fibre.facts,
        more: BABY.principles.fibre.more,
        inPlan: BABY.principles.fibre.inPlan,
        sources: ["dge-fibre", "efsa-fibre"],
        stat: avgFibre,
      },
      {
        id: "bestRated",
        did: BABY.principles.bestRated.did,
        headline: BABY.principles.bestRated.headline,
        title: BABY.principles.bestRated.title,
        label: BABY.principles.bestRated.label,
        short: BABY.principles.bestRated.short,
        long: BABY.principles.bestRated.long,
        icon: "⭐",
        why: BABY.principles.bestRated.why,
        facts: BABY.principles.bestRated.facts,
        inPlan: BABY.principles.bestRated.inPlan,
        sources: [],
        only: "a2",
        stat: ratingStat,
      },
      {
        id: "energy",
        did: BABY.principles.energy.did,
        headline: BABY.principles.energy.headline,
        title: BABY.principles.energy.title,
        label: BABY.principles.energy.label,
        short: BABY.principles.energy.short,
        long: BABY.principles.energy.long,
        icon: "⚡",
        why: BABY.principles.energy.why,
        facts: BABY.principles.energy.facts,
        inPlan: BABY.principles.energy.inPlan,
        sources: ["dge-energy"],
        only: "a1",
        stat: (lines) => ({
          value: `${avg(lines, "kcal")}`,
          label: BABY.principles.energy.statLabel,
        }),
      },
    ],
  },
  easy: {
    storyTitle: EASY.storyTitle,
    storyIntro: EASY.storyIntro,
    principles: [
      {
        id: "balance",
        did: EASY.principles.balance.did,
        headline: EASY.principles.balance.headline,
        title: EASY.principles.balance.title,
        label: EASY.principles.balance.label,
        short: EASY.principles.balance.short,
        long: EASY.principles.balance.long,
        icon: "🍽️",
        why: EASY.principles.balance.why,
        facts: EASY.principles.balance.facts,
        inPlan: EASY.principles.balance.inPlan,
        sources: ["efsa-fibre", "dge-protein"],
        stat: (lines) => ({
          value: `${count(lines, (m) => m.prot >= 15 && m.carb >= 45 && m.carb <= 80)} of ${unitsOf(lines)}`,
          label: EASY.principles.balance.statLabel,
        }),
      },
      {
        id: "fibre",
        did: EASY.principles.fibre.did,
        headline: EASY.principles.fibre.headline,
        title: EASY.principles.fibre.title,
        label: EASY.principles.fibre.label,
        short: EASY.principles.fibre.short,
        long: EASY.principles.fibre.long,
        icon: "🌾",
        why: EASY.principles.fibre.why,
        facts: EASY.principles.fibre.facts,
        inPlan: EASY.principles.fibre.inPlan,
        sources: ["dge-fibre", "efsa-fibre"],
        stat: avgFibre,
      },
      {
        id: "everyMeal",
        did: EASY.principles.everyMeal.did,
        headline: EASY.principles.everyMeal.headline,
        title: EASY.principles.everyMeal.title,
        label: EASY.principles.everyMeal.label,
        short: EASY.principles.everyMeal.short,
        long: EASY.principles.everyMeal.long,
        icon: "⚖️",
        why: EASY.principles.everyMeal.why,
        facts: EASY.principles.everyMeal.facts,
        inPlan: EASY.principles.everyMeal.inPlan,
        sources: ["efsa-fibre", "dge-protein"],
        stat: (lines) => ({
          value: `${count(lines, (m) => m.prot >= 15 && m.carb >= 45 && m.carb <= 80)} of ${unitsOf(lines)}`,
          label: EASY.principles.everyMeal.statLabel,
        }),
      },
    ],
  },
};

// TODO(lift): sample data — copy is a first draft
/** Variant B's recommendation heading: one per goal, and one per follow-up answer where the goal has one */
/* plain and about their body, like a result rather than a slogan: "What your body needs to …" */
const RECOMMENDATION: Record<Goal, string> = COPY.story.routineRecommendation.byGoal;
/** The fitness follow-ups each change what the training is for */
const RECOMMENDATION_BY_DRIVER: Record<string, string> = COPY.story.routineRecommendation.byFitnessReason;
/** So do the weight ones, said softly; the doctor's advice isn't repeated back, so that answer keeps the default */
const RECOMMENDATION_BY_WEIGHT_REASON: Record<string, string> = COPY.story.routineRecommendation.byWeightReason;

// TODO(lift): sample data — copy is a first draft
/** What the meals were picked to do, finishing "We picked your meals to …"; one per goal, and per fitness follow-up */
const PICKED_FOR: Record<Goal, string> = COPY.story.routinePicked.byGoal;
const PICKED_FOR_DRIVER: Record<string, string> = COPY.story.routinePicked.byFitnessReason;

/** The routine for their goal and, for fitness, its follow-up; "stay full" leads with fibre */
export function routineFor(goal: Goal, answers: Answers): Routine {
  const routine = ROUTINES[goal];
  const driver = goal === "fitness" ? (answers.whyFitness[0] ?? "") : "";
  const weightReason = goal === "lose" ? (answers.whyWeight[0] ?? "") : "";
  const recommendation =
    RECOMMENDATION_BY_DRIVER[driver] ??
    RECOMMENDATION_BY_WEIGHT_REASON[weightReason] ??
    RECOMMENDATION[goal];
  // TODO(lift): replace with translation key
  const to = PICKED_FOR_DRIVER[driver] ?? PICKED_FOR[goal];
  const picked = `${COPY.story.routinePicked.intro} ${to}`;
  const principles =
    driver === "full"
      ? [routine.principles[2], ...routine.principles.slice(0, 2)]
      : routine.principles;
  return { ...routine, recommendation, picked, to, principles };
}
