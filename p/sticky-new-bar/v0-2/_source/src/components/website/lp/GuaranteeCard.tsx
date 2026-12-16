"use client";

import { useState } from "react";
import { GuaranteeSheet } from "@/components/website/lp/GuaranteeSheet";

type Props = {
  headline: string;
  body: string;
  /** The number shown inside the badge. */
  days: string;
  daysLabel: string;
  sheet: { title: string; sections: { heading: string; body: string }[] };
};

/**
 * Money-back guarantee card: a seal badge on the left, a bold headline and a two-line subhead on the right.
 * Tapping it opens the guarantee sheet.
 * New: nothing in every-website does this.
 */
export function GuaranteeCard({ headline, body, days, daysLabel, sheet }: Props) {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <>
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label={headline}
      aria-haspopup="dialog"
      className="flex w-full cursor-pointer items-center gap-4 rounded-2xl bg-dark/6 p-4 text-left transition-colors duration-200 hover:bg-dark/10"
    >
      <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true" className="shrink-0">
        {/* Three squares turned 0°, 30° and 60° make the 12-point seal */}
        <g className="fill-dark">
          <rect x="8" y="8" width="40" height="40" rx="8" />
          <rect x="8" y="8" width="40" height="40" rx="8" transform="rotate(30 28 28)" />
          <rect x="8" y="8" width="40" height="40" rx="8" transform="rotate(60 28 28)" />
        </g>
        <text x="28" y="31" textAnchor="middle" className="fill-white font-book" fontSize="22" letterSpacing="-0.44">
          {days}
        </text>
        <text x="28" y="40" textAnchor="middle" className="fill-white font-sans" fontSize="7" fontWeight="500" letterSpacing="0.6">
          {daysLabel}
        </text>
      </svg>
      <div className="flex flex-col gap-1">
        <p className="font-sans text-base font-medium leading-5 tracking-[-0.32px] text-dark">{headline}</p>
        <p className="font-sans text-sm leading-[18px] tracking-[-0.28px] text-dark/70">{body}</p>
      </div>
    </button>
    <GuaranteeSheet open={open} title={sheet.title} sections={sheet.sections} onClose={() => setOpen(false)} />
    </>
  );
}
