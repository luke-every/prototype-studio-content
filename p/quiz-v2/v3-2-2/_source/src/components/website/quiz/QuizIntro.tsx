"use client";

import Image from "next/image";
import { Button } from "@/components/shared/Button";
import { COPY } from "@/lib/copy";
import { stepMotion } from "@/lib/step-motion";
import { QuizSections } from "./QuizSections";
import type { StepMotion } from "./types";

type Props = {
  motion: StepMotion;
  onStart: () => void;
};

/** What's ahead: a photograph, then the three parts of the quiz. On a wide screen, a larger photograph beside it. */
export function QuizIntro({ motion, onStart }: Props) {
  const image = stepMotion(motion, 0, "intro");
  const title = stepMotion(motion, 0, "intro");
  const cta = stepMotion(motion, 225, "intro");
  return (
    <div className="flex flex-1 flex-col justify-end gap-4 lg:flex-row lg:items-center lg:justify-center lg:gap-16">
      <Image
        src="img/introRoutine.png"
        alt=""
        width={271}
        height={214}
        /* the leaving copy of this step mounts a fresh <img>; lazy loading and async decoding make it flash */
        loading="eager"
        decoding="sync"
        className={`aspect-271/214 h-[clamp(96px,27.5dvh,214px)] w-auto self-start rounded-[18px] object-cover lg:h-auto lg:self-auto lg:w-[min(480px,45%)] lg:shrink-0 lg:aspect-300/320 ${image.className}`}
        style={image.style}
      />
      <div className="flex flex-col gap-3 lg:max-w-[480px] lg:flex-1">
        {/* TODO(lift): replace with translation key */}
        <h1
          className={`m-0 font-book text-[31px] leading-9 tracking-[-0.62px] text-near-black lg:text-[48px] lg:leading-[50px] lg:tracking-[-0.96px] ${title.className}`}
          style={title.style}
        >
          {COPY.quiz.intro.headlineFirstLine}
          <br />
          {COPY.quiz.intro.headlineSecondLine}
        </h1>
        <QuizSections current={1} motion={motion} kind="intro" delayMs={90} />
        {/* the in-copy button is for the wide layout only */}
        <div
          className={`mt-4 hidden lg:block ${cta.className}`}
          style={cta.style}
        >
          <Button
            type="button"
            variant="dark"
            onClick={onStart}
            aria-label={COPY.quiz.intro.startLabel}
            className="justify-center text-sm font-bold tracking-[.11em] uppercase active:bg-near-black"
          >
            {/* TODO(lift): replace with translation key */}
            {COPY.quiz.intro.start}
          </Button>
        </div>
      </div>
    </div>
  );
}
