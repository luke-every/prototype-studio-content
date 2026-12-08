import { COPY } from "@/lib/copy";
import { FaqItem } from "./FaqItem";

/** Common questions, on white */
export function FaqSection() {
  return (
    <div className="bg-white py-12">
      <div className="px-6 pb-6">
        <div className="mb-12 flex flex-col gap-3">
          {/* TODO(lift): replace with translation key */}
          <p className="m-0 text-xs leading-4 font-medium tracking-[-0.24px] text-dark">{COPY.results.faq.eyebrow}</p>
          {/* TODO(lift): replace with translation key */}
          <h2 className="m-0 font-book text-2xl leading-[26px] tracking-[-0.48px] text-dark">{COPY.results.faq.title}</h2>
        </div>
        {COPY.results.faq.items.map(({ question, answer }, i) => (
          <FaqItem key={i} question={question} answer={answer} />
        ))}
      </div>
    </div>
  );
}
