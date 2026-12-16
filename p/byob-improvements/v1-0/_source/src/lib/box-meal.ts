"use client";

import { useSyncExternalStore } from "react";

/** A meal in the box that was tapped: what the meal modal needs to open it. */
export type BoxMeal = { productId: string; handle: string; title: string; imageUrl: string | null };

type State = { meal: BoxMeal | null; open: boolean };

let state: State = { meal: null, open: false };
const listeners = new Set<() => void>();

function set(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

/** Opens the meal modal for a meal in the box. */
export const openBoxMeal = (meal: BoxMeal) => set({ meal, open: true });

/** Closes it. The meal is kept so the modal can finish sliding away. */
export const closeBoxMeal = () => set({ ...state, open: false });

/** Which meal of the box the modal shows, and whether it is open. Shared by the slots that open it and the modal itself. */
export function useBoxMeal(): State {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
    () => state,
  );
}
