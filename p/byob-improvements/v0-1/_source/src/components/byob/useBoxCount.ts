"use client";

import { useWebCartStore } from "@/store/useWebCartStore";
import { FIXED_COUNTS } from "@/lib/byob-tiers";
import { useControl } from "@/lib/studio-controls";

/** The meals in the box: the cart's, or a fixed number while the studio holds a state. */
export function useBoxCount(): number {
  const fixed = FIXED_COUNTS[useControl("toastState")];
  const live = useWebCartStore((s) => s.lines.reduce((sum, line) => sum + line.quantity, 0));
  return fixed ?? live;
}
