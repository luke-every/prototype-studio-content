import Image from "next/image";
import { COPY } from "@/lib/copy";

/** From quiz v1's variant A, the same for every goal: a headline, a photograph and three points down a line */
export function ContentSection() {
  return (
    <section className="flex flex-col gap-7 rounded-[32px] bg-(--goal-accent,var(--color-light-brown)) pt-16 pb-12">
      <h2 className="mx-6 my-0 font-book text-[34px] leading-9 tracking-[-0.68px] text-near-black">
        {/* TODO(lift): replace with translation key */}
        {COPY.results.contentSection.title}
        <br />
        <i className="font-book-italic">{COPY.results.contentSection.titleEmphasis}</i>
      </h2>
      <Image
        src={COPY.results.images.contentSection}
        alt=""
        width={685}
        height={685}
        className="mx-6 h-auto w-[calc(100%-48px)]"
      />
      <div className="relative mx-6 flex flex-col gap-7">
        {/* the line the points hang from, behind the ticks */}
        <span
          className="absolute top-6 bottom-6 left-[23px] w-px bg-dark/25"
          aria-hidden
        />
        {/* TODO(lift): replace with translation keys */}
        {COPY.results.contentSection.points.map(({ lead, rest }, i) => (
          <div key={i} className="relative flex items-start gap-4">
            <span className="flex size-[46px] shrink-0 items-center justify-center rounded-full bg-white text-lg text-near-black shadow-[0_1px_3px] shadow-dark/12">
              ✓
            </span>
            <p className="m-0 pt-0.5">
              <b className="block text-base leading-[22px] font-medium tracking-[-0.32px] text-near-black">
                {lead}
              </b>
              <span className="mt-0.5 block text-[13px] leading-[19px] tracking-[-0.26px] text-dark/72">
                {rest}
              </span>
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
