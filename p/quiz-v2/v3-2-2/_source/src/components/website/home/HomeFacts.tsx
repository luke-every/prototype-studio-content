import Image from "next/image";
import { COPY } from "@/lib/copy";
import { FACTS } from "./sample-data";

export function HomeFacts() {
  return (
    <section className="bg-white px-5 py-8">
      {/* TODO(lift): replace with translation key */}
      <h2 className="m-0 text-center font-book text-2xl leading-[26px] tracking-[-0.48px] text-near-black">
        {COPY.home.facts.headlineStart}<i className="font-book-italic">{COPY.home.facts.headlineItalic}</i>
      </h2>
      <div className="mt-4 grid grid-cols-2 pb-4">
        {FACTS.map((percent, i) => (
          <div key={percent} className="flex flex-col items-center px-2 text-center">
            <span className="relative block size-[100px]">
              <Image src={COPY.home.facts.images.icons[i]} alt="" fill sizes="100px" className="object-contain" />
            </span>
            <b className="mt-4 block font-book text-[34px] leading-[34px] font-normal tracking-[-0.68px] text-near-black">
              {percent}
            </b>
            <span className="mt-2.5 block max-w-[15ch] text-sm leading-[19px] tracking-[-0.28px] text-near-black">
              {COPY.home.facts.labels[i]}
            </span>
          </div>
        ))}
      </div>
      {/* TODO(lift): replace with translation key */}
      <p className="mx-[19px] mt-4 text-center text-xs leading-[19px] tracking-[-0.24px] text-near-black/55">
        {COPY.home.facts.footnote}
      </p>
    </section>
  );
}
