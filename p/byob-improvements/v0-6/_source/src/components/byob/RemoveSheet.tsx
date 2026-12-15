"use client";

import { useRef } from "react";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useModalFocusTrap } from "@/hooks/useModalFocusTrap";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { TIERS, type Tier } from "@/lib/byob-tiers";
import { TierBarCard } from "./TierBarCard";

type Props = {
  /** The meal that is about to leave the box. */
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
  /** When the removal would take the box below a tier: the tier it loses and the meals left. Changes the words, and draws the tier bar unless `showBar` is false. */
  drop?: { tier: Tier; count: number; showBar: boolean };
};

const BUTTON = "text-xs font-medium tracking-[1.8px] flex h-10 flex-1 cursor-pointer items-center justify-center rounded-full px-4 uppercase";

/**
 * "Are you sure?" before a meal leaves the box: a bottom sheet on mobile, a centred dialog from lg, pushed over the meal modal
 * (z-[80], above its z-[70]). Cancel keeps the meal, Remove (red) takes it out.
 * Port of the quiz results' RemoveDialog, without its discount-drop bar and its CMS texts.
 */
export function RemoveSheet({ title, onConfirm, onCancel, drop }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useModalFocusTrap(true, dialogRef, onCancel);
  useBodyScrollLock(true);

  return (
    <div className="drawer-backdrop-enter fixed inset-0 z-[80] flex items-end justify-center bg-[rgba(30,30,30,0.85)] lg:items-center lg:px-6" onClick={onCancel}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="alertdialog"
        aria-modal="true"
        aria-label={COPY.boxMeal.confirmTitle}
        onClick={(e) => e.stopPropagation()}
        className="drawer-panel-enter flex w-full flex-col gap-6 rounded-t-[28px] bg-white px-6 pt-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] outline-none lg:max-w-100 lg:rounded-[28px] lg:pb-6"
      >
        <div className="flex flex-col gap-2">
          <h2 className="font-book text-2xl text-dark">{COPY.boxMeal.confirmTitle}</h2>
          <p className="text-base text-dark/70">
            {drop
              ? fillCopy(drop.tier.freeShipping && drop.tier.meals === TIERS[0].meals ? COPY.boxMeal.tierDropBodyShipping : COPY.boxMeal.tierDropBody, { percent: drop.tier.percent })
              : COPY.boxMeal.confirmBody.replace("{title}", title)}
          </p>
        </div>
        {/* The bar with the box as it would be: the visual only, no statement above it. The same card as the page's tier bar (white, with stars) */}
        {drop?.showBar ? <TierBarCard count={drop.count} rewards="discount" padding="tight" tone="white" /> : null}
        <div className="flex gap-3">
          <button type="button" onClick={onCancel} className={`${BUTTON} border border-dark bg-white text-dark`}>
            {COPY.boxMeal.confirmKeep}
          </button>
          <button type="button" onClick={onConfirm} className={`${BUTTON} bg-chilli-red text-white`}>
            {COPY.boxMeal.confirmRemove}
          </button>
        </div>
      </div>
    </div>
  );
}
