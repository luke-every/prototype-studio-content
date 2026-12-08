"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/shared/Button";
import { COPY } from "@/lib/copy";
import { PRESS } from "@/lib/press-classes";
import { OUTLINE } from "./AddOns";
import { AllergenLine } from "./AllergenNote";
import { listOf } from "./copy";
import type { Headline } from "./framing";
import { HeadlineWords } from "./ResultsHero";
import type { Routine } from "./routine";
import { FactsSheet, Numeral } from "./FactsSheet";
import { RoutineSheet } from "./RoutineStory";
import type { BoxLine } from "./useBox";

type ProfileProps = {
  /** Their answers as one sentence: who, the goal, their week and what they look for */
  headline: Headline;
  /** The section's title, "Your profile" unless the sentence is about something narrower; null for none, the sentence standing on its own */
  title?: string | null;
  /** A border round the sentence, with the colour on its answers instead of behind it */
  outlined?: boolean;
  /** The allergens the plan leaves out, in plain words, said under the sentence behind a divider */
  allergens?: string[];
};

type RecommendationProps = {
  routine: Routine;
  lines: BoxLine[];
  /** Just the heading and the rules (A): no opening paragraph, which the sheet then opens with */
  compact?: boolean;
  /** The paragraph under the heading, unless the page goes straight to the rules */
  intro?: boolean;
  /** Each rule has a number in the goal's colour in place of its emoji, with its title under it (A and B) */
  numbered?: boolean;
  /** The full story is up, so Esc is its to take */
  onSheetChange: (open: boolean) => void;
};

/** The heading's lead-in, so what follows it is the key words: "What your body needs to" + "build muscle" */
// The studio's invisible line marks (see studio-copy.ts) may sit before the words, and stay with the lead-in.
const LEAD = /^[\u2060\u200c\u200d]*What your (?:body|gut) needs (?:(?:to|for|from) )?/;

const H2 =
  "m-0 font-book text-[28px] leading-[30px] tracking-[-0.56px] text-dark " +
  "lg:text-[48px] lg:leading-[50px] lg:tracking-[-0.96px]";

/**
 * B's consultation, after Typology and Hers: what they told us read back as a profile, then our
 * recommendation under a heading fitted to their goal — before the meals themselves as the routine.
 */
export function Consultation({
  headline,
  title,
  outlined,
  allergens,
  ...recommendation
}: ProfileProps & RecommendationProps) {
  return (
    <>
      <ProfileSection
        headline={headline}
        title={title}
        outlined={outlined}
        allergens={allergens}
      />
      <RecommendationSection {...recommendation} numbered />
    </>
  );
}

/** 01: what they told us, as the one sentence */
export function ProfileSection({
  headline,
  title = COPY.results.profile.title,
  outlined = false,
  allergens = [],
}: ProfileProps) {
  return (
    <section className="mx-6 pt-12">
      {title && <h2 className={H2}>{title}</h2>}
      <div
        className={`${title ? "mt-5" : ""} rounded-3xl px-5 py-5 ${outlined ? "border border-light-brown" : "bg-(--goal-accent)/32"}`}
      >
        <HeadlineWords
          headline={headline}
          chipClassName={outlined ? "bg-(--goal-accent)/32" : undefined}
          emojiClassName={outlined ? "text-xs" : undefined}
          className="m-0 font-book text-xl leading-7 tracking-[-0.4px] text-dark"
        />
        {outlined && allergens.length > 0 && (
          <div className="mt-4 border-t border-light-brown pt-4">
            {/* TODO(lift): replace with translation key */}
            <AllergenLine>Avoiding {listOf(allergens)}</AllergenLine>
          </div>
        )}
      </div>
    </section>
  );
}

/** 02: our recommendation — the reasoning and the rules we picked their meals by; A has just the heading and the rules */
export function RecommendationSection({
  routine,
  lines,
  compact = false,
  intro = true,
  numbered = false,
  onSheetChange,
}: RecommendationProps) {
  const [open, setOpen] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement>(null);
  /** The sheet is portalled out of the page, so it is given the goal's colours the page has */
  const [colours, setColours] = useState<React.CSSProperties>();
  const show = (next: boolean) => {
    if (next && sectionRef.current) {
      const style = getComputedStyle(sectionRef.current);
      setColours({
        "--goal-accent": style.getPropertyValue("--goal-accent"),
        "--goal-text": style.getPropertyValue("--goal-text"),
      } as React.CSSProperties);
    }
    setOpen(next);
    onSheetChange(next);
  };
  const lead = LEAD.exec(routine.recommendation)?.[0] ?? "";
  const key = routine.recommendation.slice(lead.length);

  return (
    <section ref={sectionRef} className="mx-6 pt-12">
      <h2 className={H2}>
        {lead}
        <span className="text-(--goal-text,var(--color-dark))">{key}</span>
      </h2>
      {!compact && intro && (
        <p className="mt-3 mb-0 text-base leading-[22px] tracking-[-0.32px] text-dark">
          {routine.storyIntro}
        </p>
      )}
      {/* the rules sit in one outlined box like the taste profile's, split by its divider; the compact page cards each */}
      <ul
        className={`m-0 flex list-none flex-col ${
          compact
            ? "mt-6 gap-3 p-0"
            : "mt-4 gap-4 rounded-3xl border border-light-brown px-5 py-5"
        }`}
      >
        {routine.principles
          .filter((principle) => compact || principle.only !== "a2")
          .map((principle, index) => (
            <li
              key={principle.id}
              className={`flex items-start ${
                compact
                  ? "gap-4 rounded-2xl border border-light-grey p-4"
                  : index > 0
                    ? "gap-3 border-t border-light-brown pt-4"
                    : "gap-3"
              }`}
            >
              {numbered ? (
                <Numeral index={index} />
              ) : (
                <span
                  aria-hidden
                  className={`flex shrink-0 items-center justify-center bg-light-brown leading-none ${
                    compact
                      ? "size-10 rounded-xl text-lg"
                      : "size-12 rounded-2xl text-[22px]"
                  }`}
                >
                  {principle.icon}
                </span>
              )}
              {/* trying one sentence, the title in medium and the description in grey, on the protein points only */}
              {!compact && principle.id === "protein" ? (
                <p className="m-0 min-w-0 text-sm leading-[18px] tracking-[-0.28px] text-light-text">
                  <span className="font-medium text-near-black">
                    {principle.headline}.
                  </span>{" "}
                  {principle.short}
                </p>
              ) : (
                <div className="min-w-0">
                  <p
                    className={`m-0 font-medium text-near-black ${compact ? "text-base leading-[22px] tracking-[-0.32px]" : "text-sm leading-[18px] tracking-[-0.28px]"}`}
                  >
                    {principle.headline}
                  </p>
                  <p
                    className={`mb-0 text-sm leading-[18px] tracking-[-0.28px] text-light-text ${compact ? "mt-1" : "mt-0.5"}`}
                  >
                    {principle.short}
                  </p>
                </div>
              )}
            </li>
          ))}
      </ul>
      {compact ? (
        <button
          type="button"
          onClick={() => show(true)}
          className="mt-6 cursor-pointer p-0 text-sm leading-[18px] font-medium tracking-[-0.28px] text-dark underline underline-offset-4"
        >
          {/* TODO(lift): replace with translation key */}
          {COPY.results.recommendationOld.readMore}
        </button>
      ) : (
        <Button
          type="button"
          onClick={() => show(true)}
          sizeClassName="mt-2 h-10 w-full p-0"
          className={`${OUTLINE} ${PRESS} active:scale-[.975]`}
        >
          {/* TODO(lift): replace with translation key */}
          {COPY.results.recommendation.learnMore}
        </Button>
      )}
      {/* A's full story opens as chapters; the facts sheet is for the bordered cards */}
      {compact ? (
        <RoutineSheet
          routine={routine}
          lines={lines}
          open={open}
          intro
          onClose={() => show(false)}
        />
      ) : (
        <FactsSheet
          routine={routine}
          open={open}
          style={colours}
          onClose={() => show(false)}
        />
      )}
    </section>
  );
}

type ChecklistProps = {
  routine: Routine;
  lines: BoxLine[];
  /** In its own titled card on the white page (C), or as bare points straight under the hero's title (D) */
  tone: "page" | "hero";
};

/** What the routine delivers, ticked off: one number from their own meals per rule we picked them by */
export function RoutineChecklist({ routine, lines, tone }: ChecklistProps) {
  const points = (
    <ul className="m-0 flex list-none flex-col gap-3 p-0">
      {routine.principles.map((principle) => {
        const stat = principle.stat(lines);
        return (
          <li key={principle.id} className="flex items-start gap-3">
            <span
              aria-hidden
              className="mt-px flex size-5 shrink-0 items-center justify-center rounded-full bg-dark text-[10px] leading-none text-white"
            >
              ✓
            </span>
            <p className="m-0 text-base leading-[22px] tracking-[-0.32px] text-dark">
              <span className="font-medium">{stat.value}</span> {stat.label}
            </p>
          </li>
        );
      })}
    </ul>
  );
  if (tone === "hero") return points;
  return (
    <div className="rounded-3xl bg-light-brown px-5 py-5">
      {/* TODO(lift): replace with translation key */}
      <p className="m-0 mb-3 text-xs leading-4 font-medium tracking-[-0.24px] text-light-text">
        {COPY.results.routineChecklist.title}
      </p>
      {points}
    </div>
  );
}
