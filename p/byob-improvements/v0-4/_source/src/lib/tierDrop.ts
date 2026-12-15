import { useSyncExternalStore } from "react";
import type { Tier } from "@/lib/byob-tiers";

/** A meal removal waiting on an answer because it would take the box below a tier. */
export type TierDrop = {
  /** The meal being taken out, or whose portions are being cut. */
  title: string;
  /** The tier the box would lose. */
  tier: Tier;
  /** The meals the box would have left. */
  count: number;
  /** Goes ahead with the removal. */
  confirm: () => void;
};

let pending: TierDrop | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

/** Asks the one confirm dialog to open for this removal. */
export function askTierDrop(drop: TierDrop) {
  pending = drop;
  emit();
}

/** Closes the dialog, whatever the answer. */
export function clearTierDrop() {
  pending = null;
  emit();
}

/** The removal waiting on an answer, or null. */
export function useTierDrop(): TierDrop | null {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    () => pending,
    () => null,
  );
}
