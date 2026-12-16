"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@/components/icons";
import { useWebCartStore } from "@/store/useWebCartStore";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { FIXED_COUNTS, pickTierState, TIERS, toSegmentProgress } from "@/lib/byob-tiers";
import { useControl } from "@/lib/studio-controls";
import { toProgressLine } from "./toProgressLine";
import { useBoxCount } from "./useBoxCount";

/** The ring is a 270° arc: with pathLength 100, the track is 75 long and starts at the bottom left. */
const ARC = 75;
/** How long the "unlocked" label stays beside the ring. */
const CELEBRATE_MS = 3500;

type Celebration = { id: number; percent: number; freeShipping: boolean; open: boolean };

/**
 * An always-on ring in the bottom corner. Its outline fills with each meal toward the next tier. Reaching a tier pops the ring,
 * bursts a green outline from it and opens a label beside it saying what was unlocked; the ring then rests green with the
 * discount in it. The dots under it are the tiers, filled as they are won.
 * New: nothing in every-website does this.
 */
export function BoxRing() {
  const variant = useControl("variant");
  const held = FIXED_COUNTS[useControl("toastState")] !== undefined;
  const count = useBoxCount();
  const drawerOpen = useWebCartStore((s) => s.isOpen);
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const previous = useRef(count);

  // Going up across a tier is the moment to celebrate.
  useEffect(() => {
    const was = previous.current;
    previous.current = count;
    const hit = pickTierState(count, was);
    if (count > was && hit.kind === "unlocked") setCelebration({ id: count, percent: hit.tier.percent, freeShipping: hit.tier.freeShipping, open: true });
    else if (count < was) setCelebration((now) => (now ? { ...now, open: false } : now));
  }, [count]);

  useEffect(() => {
    if (!celebration?.open) return;
    const timer = window.setTimeout(() => setCelebration((now) => (now ? { ...now, open: false } : now)), CELEBRATE_MS);
    return () => window.clearTimeout(timer);
  }, [celebration?.id, celebration?.open]);

  if (variant !== "ring") return null;

  const state = pickTierState(count, count - 1);
  const reached = state.kind === "unlocked" || state.kind === "max";
  const fill = reached ? 1 : toSegmentProgress(count);
  const next = "next" in state && state.next ? state.next.meals : null;
  const percent = reached ? state.tier.percent : null;
  // A state the studio holds shows the label as it rests when a tier is reached; live, it comes from the add that crossed the tier.
  const label = held ? (state.kind === "unlocked" ? { percent: state.tier.percent, freeShipping: state.tier.freeShipping, open: true } : null) : celebration;

  return (
    <div className={`fixed bottom-4 right-4 z-40 transition-opacity duration-300 motion-reduce:transition-none ${drawerOpen ? "pointer-events-none opacity-0" : "opacity-100"}`}>
      <div
        aria-live="polite"
        inert={!label?.open}
        className={`absolute right-full bottom-2 mr-2 flex items-center gap-2 rounded-xl border border-dark/10 bg-white py-2 pr-4 pl-2 whitespace-nowrap shadow-xl transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${label?.open ? "translate-x-0 opacity-100" : "translate-x-4 opacity-0"}`}
      >
        {label ? (
          <>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ui-green text-white">
              <CheckIcon size={12} />
            </span>
            <div>
              <p className="text-sm font-medium text-dark">{fillCopy(COPY.boxProgress.unlocked, { percent: label.percent })}</p>
              {label.freeShipping ? <p className="text-xs text-light-text">{COPY.boxProgress.unlockedFreeShipping}</p> : null}
            </div>
          </>
        ) : null}
      </div>
      <div className={`relative size-20 rounded-full ${celebration?.open ? "animate-ring-pop" : ""}`}>
        {celebration?.open ? <span key={celebration.id} aria-hidden className="animate-ring-burst absolute inset-0 rounded-full border-2 border-ui-green" /> : null}
        <div role="img" aria-label={toProgressLine(state)} className="relative size-full rounded-full bg-dark shadow-xl">
          <svg viewBox="0 0 80 80" className="absolute inset-0 size-full" aria-hidden>
            <g transform="rotate(135 40 40)" fill="none" strokeWidth="5" strokeLinecap="round">
              <circle cx="40" cy="40" r="32" pathLength="100" strokeDasharray={`${ARC} 100`} className="stroke-white/20" />
              <circle
                cx="40"
                cy="40"
                r="32"
                pathLength="100"
                strokeDasharray={`${ARC * fill} 100`}
                className={`transition-[stroke-dasharray,stroke] duration-500 ease-out motion-reduce:transition-none ${reached ? "stroke-ui-green" : "stroke-signal-orange"}`}
              />
            </g>
          </svg>
          <p className="absolute inset-x-0 top-[28px] text-center text-sm font-medium text-white">{percent !== null ? `${percent}%` : `${count}/${next}`}</p>
          <div className="absolute inset-x-0 bottom-[10px] flex justify-center gap-1">
            {TIERS.map((tier) => (
              <span key={tier.meals} className={`size-1.5 rounded-full transition-colors duration-500 motion-reduce:transition-none ${count >= tier.meals ? "bg-white" : "bg-white/30"}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
