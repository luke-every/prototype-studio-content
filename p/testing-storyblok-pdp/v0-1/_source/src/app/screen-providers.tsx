"use client";

import type { ReactNode } from "react";
import { MealDetailProvider } from "@/providers/MealDetailProvider";

/** Each screen on the screens page gets its own meal detail, so a screen that opens one draws it in that screen. Replaces the starter's (see app/screens). */
export function ScreenProviders({ children }: { children: ReactNode }) {
  return <MealDetailProvider>{children}</MealDetailProvider>;
}
