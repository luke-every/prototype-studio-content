"use client";

import type { ReactNode } from "react";
import { useControl } from "@/lib/studio-controls";
import { hasTierRail } from "@/lib/scrollsHeaderAway";
import { TierRail } from "./TierRail";

/**
 * Puts the meals and, on the tier bar variants at desktop width, the tier card's rail side by side: the rail takes a quarter
 * of the width. On every other variant, and on small screens, it is just the meals. (The mini cart's and "Your Benefits" rails sit in the meals' own grid, AllMealsClient.)
 * New: nothing in every-website does this.
 */
export function MiniCartLayout({ children }: { children: ReactNode }) {
  const variant = useControl("variant");
  const tierRail = hasTierRail(variant);
  if (!tierRail) return <>{children}</>;
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] lg:gap-8">
      <div className="min-w-0">{children}</div>
      <TierRail />
    </div>
  );
}
