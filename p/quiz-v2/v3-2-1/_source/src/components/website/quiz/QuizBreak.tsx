import Image from "next/image";
import { COPY } from "@/lib/copy";
import { stepMotion } from "@/lib/step-motion";
import { QuizSections } from "./QuizSections";
import type { StepMotion } from "./types";

type Props = {
  motion: StepMotion;
};

/** The pause between the two parts: a photograph and the intro's list again, one part further on, and the Continue in the footer. */
export function QuizBreak({ motion }: Props) {
  const image = stepMotion(motion, 0);
  const headline = stepMotion(motion, 120);
  return (
    <div className="flex flex-1 flex-col justify-end gap-4">
      <Image
        src="img/introTastes.jpg"
        alt=""
        width={271}
        height={214}
        loading="eager"
        decoding="sync"
        className={`aspect-271/214 h-[clamp(96px,27.5dvh,214px)] w-auto self-start rounded-[18px] object-cover ${image.className}`}
        style={image.style}
      />
      <div className="flex flex-col gap-3">
        {/* TODO(lift): replace with translation key */}
        <h1
          className={`m-0 font-book text-[31px] leading-9 tracking-[-0.62px] text-near-black lg:text-[48px] lg:leading-[50px] lg:tracking-[-0.96px] ${headline.className}`}
          style={headline.style}
        >
          {COPY.quiz.breakBeforeTastes.headlineFirstLine}
          <br />
          {COPY.quiz.breakBeforeTastes.headlineSecondLine}
        </h1>
        <QuizSections current={2} motion={motion} kind="step" delayMs={210} />
      </div>
    </div>
  );
}
