"use client";

import { useEffect, useRef, useState } from "react";
import { useWebCartStore } from "@/store/useWebCartStore";
import { isAddonProduct } from "@/lib/fake-shop/cart";
import { COPY } from "@/lib/copy";
import { FIXED_COUNTS, NUDGE_LEAD, NUDGE_POINTS, pickTierState, TIERS, type NudgeState, type Tier, type TierState } from "@/lib/byob-tiers";
import { hasMiniCartRail } from "@/lib/scrollsHeaderAway";
import { useControl } from "@/lib/studio-controls";
import { toSlotMeals, type SlotMeal } from "./toSlotMeals";
import { useBoxCount } from "./useBoxCount";
import { flightDelay } from "./flyMealToBox";

/** How long a message stays up after a tier is reached. */
const STAY_MS = 6000;

/** How long a tier reached stays celebrated before the card goes back, as the sticky card's green does. */
const CELEBRATE_MS = 3000;

/** The first tier's unlock, the one message that waits to be dismissed. */
export const isFirstTier = (state: Message["state"]) => state.kind === "unlocked" && state.tier.meals === TIERS[0].meals;

type Message = { id: number; state: TierState | NudgeState; count: number; open: boolean };

const nudge: NudgeState = { kind: "nudge", remaining: NUDGE_LEAD };

/**
 * Everything the mini cart shows, shared by its bottom bar and its desktop rail: the box's meals as slots, the discount it has
 * now, what is left to the next tier, and the message raised on reaching a tier. Only one of the two is on screen at a time.
 */
export function useMiniCart() {
  const variant = useControl("variant");
  const active = variant === "mini-cart";
  const listMode = hasMiniCartRail(variant);
  const held = FIXED_COUNTS[useControl("toastState")] !== undefined;
  const count = useBoxCount();
  const lines = useWebCartStore((s) => s.lines);
  const drawerOpen = useWebCartStore((s) => s.isOpen);
  const toggleCart = useWebCartStore((s) => s.toggleCart);
  const [message, setMessage] = useState<Message | null>(null);
  const previous = useRef<number>(count);

  // Going up across a tier is the moment for a message; taking a meal out puts it away.
  useEffect(() => {
    const was = previous.current;
    previous.current = count;
    const hit = pickTierState(count, was);
    // A tier reached waits for the added meal's flight into the box to land before its message shows
    if (count > was && (hit.kind === "unlocked" || hit.kind === "max")) {
      const wait = window.setTimeout(() => setMessage({ id: count, state: hit, count, open: true }), flightDelay());
      return () => window.clearTimeout(wait);
    }
    // The nudge never takes the place of the first tier's message while it waits for "Got it"
    else if (count > was && NUDGE_POINTS.includes(count)) setMessage((now) => (now?.open && isFirstTier(now.state) ? now : { id: count, state: nudge, count, open: true }));
    // Any other change puts the nudge away: another add would make it read wrong ("2 more" under a bubble for "3"), and a removal too
    else setMessage((now) => (now && count !== was && (count < was || now.state.kind === "nudge") ? { ...now, open: false } : now));
  }, [count]);

  const sticky = message ? isFirstTier(message.state) : false;
  useEffect(() => {
    // The first tier's message (free shipping too) stays until "Got it"; every later one leaves by itself
    if (!message?.open || held || sticky) return;
    const timer = window.setTimeout(() => setMessage((now) => (now ? { ...now, open: false } : now)), message.state.kind === "nudge" ? STAY_MS : CELEBRATE_MS);
    return () => window.clearTimeout(timer);
  }, [message?.id, message?.open, message?.state.kind, held, sticky]);

  const state = pickTierState(count, count - 1);
  const reached = state.kind === "unlocked" || state.kind === "max";
  // A state the studio holds shows the message as it rests; live, it comes from the add that crossed the tier.
  const shown: Message | null = held ? (reached ? { id: count, state, count, open: true } : NUDGE_POINTS.includes(count) ? { id: count, state: nudge, count, open: true } : null) : message;
  // TODO(lift): fake — the studio's fixed states have no cart, so every slot shows the sample meal
  const meals: SlotMeal[] = held ? Array.from({ length: count }, () => ({ imageUrl: COPY.images.sampleMeal, title: COPY.boxToast.sampleMeal, productId: null, handle: null })) : toSlotMeals(lines);
  // The portions of add-ons in the box, said apart from the meals in the heading
  // TODO(lift): fake — the sample shop sells only meals, so this is 0 until it has add-ons; production reads the product type from Shopify
  const addons = held ? 0 : lines.reduce((sum, line) => sum + (isAddonProduct(line.productId) ? line.quantity : 0), 0);
  const target = TIERS.find((tier) => tier.meals > count)?.meals ?? TIERS[TIERS.length - 1].meals;
  const current: Tier | undefined = [...TIERS].reverse().find((tier) => tier.meals <= count);
  const next: Tier | undefined = TIERS.find((tier) => tier.meals > count);

  return {
    active,
    empty: count === 0,
    listMode,
    held,
    count,
    addons,
    meals,
    slots: Math.max(target, count),
    current,
    next,
    toNext: next ? next.meals - count : 0,
    // A tier or the nudge: the bars draw the nudge as a bubble over their progress bar, the desktop rail as a card
    message: shown,
    dismiss: () => setMessage((now) => (now ? { ...now, open: false } : now)),
    hidden: drawerOpen,
    openBox: toggleCart,
  };
}
