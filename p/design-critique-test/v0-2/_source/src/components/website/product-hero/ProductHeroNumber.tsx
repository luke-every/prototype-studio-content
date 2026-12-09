import Image from "next/image";
import type { ComponentProps } from "react";
import { COPY } from "@/lib/copy";
import { HeroCopy } from "./HeroCopy";

type Props = Omit<ComponentProps<typeof HeroCopy>, "children"> & {
  /** Portrait shot, cropped to an arch */
  heroImage: string;
  backgroundColor: string;
  avgProtein: string;
  avgFibre: string;
  avgKcal: string;
};

/**
 * New: nothing in every-website does this. Type-led hero variant: the bundle's reason to exist (26 g protein a meal) is set as the
 * largest thing on the page, and the photo steps back into an arch beside it. Text half is `HeroCopy`.
 */
export function ProductHeroNumber({ heroImage, backgroundColor, avgProtein, avgFibre, avgKcal, ...copy }: Props) {
  return (
    <section className="w-full scroll-mt-19 rounded-b-4xl" style={{ backgroundColor }}>
      <div className="flex flex-col gap-8 px-6 pt-[calc(1.5rem+var(--header-overlay-h,0px))] pb-12 md:px-8 lg:mx-auto lg:max-w-[1440px] lg:px-40 lg:pt-[calc(4rem+var(--header-overlay-h,138px))] lg:pb-32">
        <div className="flex flex-col gap-8 lg:max-w-[calc(100%-384px)] lg:flex-row-reverse lg:items-start lg:gap-12">
          <div className="relative mx-auto aspect-[3/4] w-60 shrink-0 overflow-hidden rounded-t-full rounded-b-4xl lg:mx-0 lg:w-[280px]">
            <Image src={heroImage} alt="" fill priority sizes="280px" className="object-cover" />
          </div>

          <div className="min-w-0 flex-1">
            <HeroCopy {...copy}>
              <div className="flex flex-col gap-4">
                <p className="flex items-end gap-3">
                  <span className="font-book text-[120px] leading-[96px] tracking-[-2.4px] text-dark lg:text-[176px] lg:leading-[136px] lg:tracking-[-3.52px]">
                    {avgProtein}
                    <span className="text-[48px] tracking-[-0.96px] lg:text-[64px] lg:tracking-[-1.28px]">g</span>
                  </span>
                  <span className="max-w-32 pb-2 font-sans text-sm leading-4.75 tracking-[-0.28px] text-dark">{COPY.hero_explore.numberCaption}</span>
                </p>
                <p className="flex items-center gap-3 border-t border-dark/12 pt-4 font-sans text-sm leading-4.75 tracking-[-0.28px] text-dark/65">
                  <span>
                    {avgFibre} {COPY.hero_explore.fibreUnit}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {avgKcal} {COPY.hero_explore.kcalUnit}
                  </span>
                </p>
              </div>
            </HeroCopy>
          </div>
        </div>
      </div>
    </section>
  );
}
