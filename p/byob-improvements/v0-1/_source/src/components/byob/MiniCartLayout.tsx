"use client";

import type { ReactNode } from "react";
import { useControl } from "@/lib/studio-controls";
import { hasMiniCartRail } from "@/lib/scrollsHeaderAway";
import { MiniCartRail } from "./MiniCartRail";

/**
 * Puts the meals and, on the mini cart variants at desktop width, the mini cart's rail side by side: the rail takes a quarter
 * of the width. On every other variant, and on small screens, it is just the meals.
 * New: nothing in every-website does this.
 */
export function MiniCartLayout({ children }: { children: ReactNode }) {
  const variant = useControl("variant");
  if (!hasMiniCartRail(variant)) return <>{children}</>;
  return (
    <div className="lg:grid lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] lg:gap-8">
      <div className="min-w-0">{children}</div>
      <MiniCartRail />
    </div>
  );
}
