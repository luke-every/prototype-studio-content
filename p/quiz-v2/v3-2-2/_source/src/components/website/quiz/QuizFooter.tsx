"use client";

import { Button } from "@/components/shared/Button";
import { COPY } from "@/lib/copy";
import { QUESTIONS } from "./sample-data";
import type { StepKey } from "./types";

type Props = {
  step: StepKey;
  /** Continue holds its space before it is earned, so the question above it never shifts */
  holdContinue: boolean;
  /** Which ground the footer fades into */
  tone: "grey" | "white";
  /** The copy of the old footer, animating out */
  leaving?: boolean;
  /** Opened straight onto this step: it is there, not arriving */
  still?: boolean;
  onNext: () => void;
};

/**
 * Pinned to the bottom of the sheet. It fades from nothing into the quiz's own ground rather than
 * sitting on a hard band, so content passing under it reads as "there is more to scroll".
 */
export function QuizFooter({
  step,
  holdContinue,
  tone,
  leaving = false,
  still = false,
  onNext,
}: Props) {
  const isIntro = step === "intro";
  /* a single choice moves on by itself when picked, so it has no Continue */
  const isSingle = QUESTIONS.find((question) => question.id === step)?.type === "single";
  /* the email step's two buttons: the first sends its form, which sits in the step above */
  const isEmail = step === "email";
  const motion = leaving ? "animate-foot-leave" : still ? "animate-foot-in [animation-duration:0s] [animation-delay:0s]" : "animate-foot-in";
  /* the ground is one gradient into --foot-ground, so a step's footer is never a different gradient switching on: a single choice has no button to sit on, so it stays clear; the others arrive clear and take their ground over the 800ms the sheet's takes to change */
  const ground = leaving || isIntro || step === "break"
    ? ""
    : `bg-linear-to-b from-transparent to-(--foot-ground) to-60% ${
        isSingle
          ? "[--foot-ground:transparent]"
          : tone === "white"
            ? `animate-foot-ground ${still ? "[animation-duration:0s]" : ""} [--foot-ground:var(--color-white)]`
            : `animate-foot-ground ${still ? "[animation-duration:0s]" : ""} [--foot-ground:var(--color-light-grey)]`
      }`;
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 bottom-0 z-[12] flex items-center gap-3 px-6 pt-16 pb-6 lg:px-[calc((100%-544px)/2+24px)] ${ground} ${
        isIntro ? "lg:hidden" : ""
      } ${isEmail ? "flex-col" : ""}`}
    >
      {isSingle ? (
        <span className="h-12 flex-1 lg:h-14" />
      ) : isEmail ? (
        <>
          {/* TODO(lift): replace with translation keys */}
          <Button
            type="submit"
            form="quiz-email"
            variant="dark"
            aria-label={COPY.quiz.footer.emailContinueLabel}
            sizeClassName="h-12 px-8 lg:h-14"
            className={`w-full justify-center text-sm font-bold tracking-[.11em] uppercase transition-[opacity,translate,background-color] duration-300 ease-ui active:bg-near-black ${motion} ${
              leaving ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {COPY.quiz.footer.emailContinue}
          </Button>
          <button
            type="button"
            onClick={onNext}
            aria-label={COPY.quiz.footer.emailSkipLabel}
            className={`cursor-pointer p-2 text-[15px] leading-5 tracking-[-0.3px] text-light-text underline underline-offset-4 ${motion} ${
              leaving ? "pointer-events-none" : "pointer-events-auto"
            }`}
          >
            {COPY.quiz.footer.emailSkip}
          </button>
        </>
      ) : (
        <Button
          type="button"
          variant="dark"
          onClick={onNext}
          aria-label={isIntro ? COPY.quiz.footer.introStartLabel : COPY.quiz.footer.nextLabel}
          sizeClassName="h-12 px-8 lg:h-14"
          className={`flex-1 justify-center text-sm font-bold tracking-[.11em] uppercase transition-[opacity,translate,background-color] duration-300 ease-ui active:bg-near-black ${motion} ${
            holdContinue
              ? "pointer-events-none translate-y-1.5 opacity-0"
              : leaving
                ? "pointer-events-none"
                : "pointer-events-auto"
          }`}
        >
          {/* TODO(lift): replace with translation key */}
          {isIntro ? COPY.quiz.footer.introStart : COPY.quiz.footer.next}
        </Button>
      )}
    </div>
  );
}
