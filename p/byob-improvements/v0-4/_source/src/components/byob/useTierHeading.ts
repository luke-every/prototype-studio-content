"use client";

import { useEffect, useState } from "react";
import { NUDGE_LEAD, pickTierState, TIERS } from "@/lib/byob-tiers";
import { toProgressLine, toUnlockedLine } from "./toProgressLine";

type Heading = { text: string; celebrating: boolean };

/**
 * What a floating tier card's heading row says: the celebration while `green`, else how far the box is from the next tier when
 * within three meals of it, else nothing (`open` false, so the row folds away). `shown` keeps the last words so they do not change
 * as the row folds.
 */
export function useTierHeading(count: number, green: boolean, percent: number): { shown: Heading; open: boolean } {
  const next = TIERS.find((tier) => tier.meals > count);
  const near = next !== undefined && next.meals - count <= NUDGE_LEAD;
  const state = pickTierState(count, count - 1);
  const wanted: Heading | null = green ? { text: toUnlockedLine(percent), celebrating: true } : near ? { text: toProgressLine(state), celebrating: false } : null;
  const [shown, setShown] = useState<Heading>(wanted ?? { text: toProgressLine(state), celebrating: false });
  if (wanted && (wanted.text !== shown.text || wanted.celebrating !== shown.celebrating)) setShown(wanted);
  // Opening waits two frames after the words are in, so the browser has drawn the folded row before it grows and the growth
  // animates; closing is at once
  const wantsOpen = wanted !== null;
  const [ready, setReady] = useState<boolean>(false);
  useEffect(() => {
    if (!wantsOpen) return;
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setReady(true));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
      setReady(false);
    };
  }, [wantsOpen]);
  const open = wantsOpen && ready;
  return { shown, open };
}
