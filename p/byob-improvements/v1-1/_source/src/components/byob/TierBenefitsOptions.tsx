"use client";

import type { ReactNode } from "react";
import { COPY } from "@/lib/copy";
import { useControl } from "@/lib/studio-controls";
import { TierBenefitsBarPercent } from "./TierBenefitsBarPercent";
import { TierBenefitsDisclosureBoth } from "./TierBenefitsDisclosureBoth";
import { TierBenefitsMilestones } from "./TierBenefitsMilestones";
import { TierBenefitsSplit } from "./TierBenefitsSplit";
import { TierBenefitsTitled } from "./TierBenefitsTitled";

/** A label over one of the ways, so each can be told apart while reviewing. */
function Option({ caption, children }: { caption: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      {/* TODO(lift): review label — leave out when one way is chosen */}
      <p className="text-xs font-medium tracking-[1.8px] text-light-text uppercase">{caption}</p>
      {children}
    </div>
  );
}

/**
 * The "Benefits card exploration" variant: other ways to show the benefits card, one under the other, to compare: progressive disclosure, the tiers as
 * numbered milestones, one card in two parts, and a bar with the number in its points. (The playful one is on the v2 page variant.)
 * New: nothing in every-website does this.
 */
export function TierBenefitsOptions() {
  const copy = COPY.benefits;
  if (useControl("variant") !== "benefit-cards") return null;
  return (
    <div className="flex flex-col gap-8">
      <Option caption={copy.captionDisclosure}>
        <TierBenefitsDisclosureBoth />
      </Option>
      <Option caption={copy.captionMilestones}>
        <TierBenefitsMilestones />
      </Option>
      <Option caption={copy.captionSplit}>
        <TierBenefitsSplit />
      </Option>
      <Option caption={copy.captionSplitTwo}>
        <TierBenefitsTitled />
      </Option>
      <Option caption={copy.captionBarPercent}>
        <TierBenefitsBarPercent />
      </Option>
    </div>
  );
}
