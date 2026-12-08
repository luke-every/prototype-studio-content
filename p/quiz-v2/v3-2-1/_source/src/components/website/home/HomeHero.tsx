"use client";

import Link from "next/link";
import { Button } from "@/components/shared/Button";
import { COPY } from "@/lib/copy";
import { PRESS } from "@/lib/press-classes";
import { HomeNav } from "./HomeNav";

type Props = {
  navSolid: boolean;
  navRef: React.Ref<HTMLDivElement>;
  imageRef: React.Ref<HTMLDivElement>;
  /** Wraps the call to action, so the page can tell when it has scrolled out of sight */
  ctaRef: React.Ref<HTMLDivElement>;
  onOpenQuiz: () => void;
};

export function HomeHero({ navSolid, navRef, imageRef, ctaRef, onOpenQuiz }: Props) {
  return (
    <>
      {/* the navigation sits over the photograph and travels with the page */}
      <div ref={navRef} className="sticky top-0 z-20">
        <HomeNav solid={navSolid} />
      </div>

      <section className="-mt-[72px] rounded-b-[32px] bg-light-orange pb-8">
        <div ref={imageRef} className="relative h-[550px] overflow-hidden bg-white">
          {/* The clip plays itself, silently and without controls. Its first frame is the poster. */}
          <video
            className="pointer-events-none absolute inset-0 block size-full object-cover"
            poster={COPY.home.hero.images.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="img/hero.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-x-6 bottom-4 z-[2] flex flex-col gap-3">
            <p className="m-0 flex items-center gap-1.5">
              {/* four and a half of five: the orange row is clipped to 90% of its width */}
              <span
                className="relative block w-[90px] overflow-hidden text-base leading-4 tracking-[2px] text-white/35"
                aria-hidden
              >
                ★★★★★
                <span className="absolute left-0 top-0 w-[90%] overflow-hidden whitespace-nowrap text-signal-orange">
                  ★★★★★
                </span>
              </span>
              {/* TODO(lift): replace with translation key */}
              <span className="text-xs leading-4 font-medium tracking-[-0.24px] text-white">
                {COPY.home.hero.rating}
              </span>
            </p>
            {/* TODO(lift): replace with translation key */}
            <h1 className="m-0 font-book text-[34px] leading-[34px] tracking-[-0.68px] text-white">
              {COPY.home.hero.headlineFirstLine}
              <br />
              {COPY.home.hero.headlineSecondLine}
            </h1>
          </div>
          {/* the photograph dissolves into the peach it sits on, over the last 48px */}
          <span className="absolute inset-x-0 bottom-0 h-12 bg-linear-to-b from-light-orange/0 via-light-orange via-[79.5%] to-light-orange" />
        </div>

        <div className="px-6 pt-2">
          {/* TODO(lift): replace with translation key */}
          <p className="mb-4 text-sm leading-[19px] tracking-[-0.28px] text-dark">
            {COPY.home.hero.intro}
          </p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {/* TODO(lift): replace with translation key */}
            {[
              COPY.home.hero.reassuranceFirst,
              COPY.home.hero.reassuranceSecond,
              COPY.home.hero.reassuranceThird,
            ].map((text, i) => (
              <li key={i} className="flex items-baseline gap-2">
                <i className="w-[13px] shrink-0 text-xs leading-4 not-italic text-dark">&#10003;</i>
                <span className="text-sm leading-[19px] tracking-[-0.28px] text-dark">{text}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col items-center gap-6 py-6">
            <div ref={ctaRef} className="w-full">
              <Button
                type="button"
                variant="primary"
                onClick={onOpenQuiz}
                aria-label={COPY.home.hero.quizButtonLabel}
                sizeClassName="px-7 py-3.5"
                className={`w-full justify-center text-sm leading-[14px] tracking-[2px] text-near-black uppercase ${PRESS} active:scale-[.98]`}
              >
                {/* TODO(lift): replace with translation key */}
                {COPY.home.hero.quizButton}
              </Button>
            </div>
            {/* TODO(lift): replace with translation key */}
            <Link href="#" aria-label={COPY.home.hero.mealsLinkLabel} className="text-sm leading-[19px] tracking-[-0.28px] text-near-black underline">
              {COPY.home.hero.mealsLink}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
