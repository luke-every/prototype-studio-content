"use client";

import type { ReactNode } from "react";
import { useControl } from "@/lib/studio-controls";
import { hasMiniCartRail } from "@/lib/scrollsHeaderAway";
import { MiniCartRail } from "./MiniCartRail";
import { TierRail } from "./TierRail";

/**
 * Puts the meals and, on the mini cart variants at desktop width, the mini cart's rail side by side: the rail takes a quarter
 * of the width. On every other variant, and on small screens, it is just the meals.
 * The "Tier bar on the page" variant has the same layout with its tier card in the column instead (TierRail).
 * New: nothing in every-website does this.
 */
export function MiniCartLayout({ children }: { children: ReactNode }) {
  const variant = useControl("variant");
  const tierRail = variant === "tier-bar";
  if (!hasMiniCartRail(variant) && !tierRail) return <>{children}</>;
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] lg:gap-8">
      <div className="min-w-0">{children}</div>
      {tierRail ? <TierRail /> : <MiniCartRail />}
    </div>
  );
}
