"use client";

import { useEffect, useRef, useState } from "react";
import { pickTierState } from "@/lib/byob-tiers";

/** How long a card stays green after a tier is reached. */
const GREEN_MS = 3000;

/**
 * When a box of `count` meals reaches a tier by an add, a card goes green for three seconds and gives one green pulse, then goes
 * back. Taking a meal out puts it away early. A `held` box (the studio's fixed sizes) rests green on a size that has just reached a
 * tier, with no pulse. Returns whether the card is green, the discount just reached, and a changing id for the pulse (null when none).
 */
export function useTierCelebration(count: number, held: boolean): { green: boolean; percent: number; burstId: number | null } {
  const [celebration, setCelebration] = useState<{ id: number; open: boolean; percent: number } | null>(null);
  const previous = useRef<number>(count);

  // Going up across a tier is the moment; taking a meal out puts it away.
  useEffect(() => {
    const was = previous.current;
    previous.current = count;
    const hit = pickTierState(count, was);
    if (count > was && hit.kind === "unlocked") setCelebration({ id: count, open: true, percent: hit.tier.percent });
    else if (count < was) setCelebration((now) => (now ? { ...now, open: false } : now));
  }, [count]);

  useEffect(() => {
    if (!celebration?.open) return;
    const timer = window.setTimeout(() => setCelebration((now) => (now ? { ...now, open: false } : now)), GREEN_MS);
    return () => window.clearTimeout(timer);
  }, [celebration?.id, celebration?.open]);

  const state = pickTierState(count, count - 1);
  if (held) return { green: state.kind === "unlocked", percent: state.kind === "unlocked" ? state.tier.percent : 0, burstId: null };
  return { green: Boolean(celebration?.open), percent: celebration?.percent ?? 0, burstId: celebration?.open ? celebration.id : null };
}
