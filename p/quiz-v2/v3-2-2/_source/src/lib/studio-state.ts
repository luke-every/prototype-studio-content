"use client";

import { useSyncExternalStore } from "react";

/**
 * Port of `useStudioState` from the starter's studio-controls.ts, which this prototype does not have: it reads the studio's
 * messages itself (see Prototype.tsx), so this keeps the values of its own keys instead of the starter's copy of the address.
 *
 * State that changes what is on screen (a sheet, a picker, a toast) kept in the address: the value names what is open
 * (`"swap:3"`), null that nothing is. The studio changes it live, so a flow screen with `"params": { "sheet": "swap" }`
 * shows it open, and what the page sets is written back, so a reload and a shared link land in the same place.
 */
const listeners = new Set<() => void>();
const values = new Map<string, string | null>();
/** What the studio last sent, so a key first read after that still starts from it. */
let sent: Record<string, string> | null = null;

const valueOf = (key: string) => {
  if (!values.has(key)) values.set(key, sent ? (sent[key] ?? null) : new URLSearchParams(window.location.search).get(key));
  return values.get(key) ?? null;
};

const notify = () => listeners.forEach((listener) => listener());

/** The studio sends a screen's whole address: the keys it has are set, and those an earlier screen set that this one lacks are cleared. Listened for from the start, as the first message comes before the page has read anything. */
if (typeof window !== "undefined") {
  window.addEventListener("message", (event) => {
    if (event.source !== window.parent || event.data?.type !== "studio:controls") return;
    sent = (event.data.params ?? {}) as Record<string, string>;
    for (const key of values.keys()) values.set(key, key in sent ? String(sent[key]) : null);
    notify();
  });
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** The key's value, and a setter that keeps it in the address (other parameters stay as they are). */
export function useStudioState(key: string): [string | null, (value: string | null) => void] {
  const value = useSyncExternalStore(subscribe, () => valueOf(key), () => null);
  const set = (next: string | null) => {
    if (valueOf(key) === next) return;
    values.set(key, next);
    const search = new URLSearchParams(window.location.search);
    if (next === null) search.delete(key);
    else search.set(key, next);
    const query = search.toString();
    window.history.replaceState(window.history.state, "", window.location.pathname + (query ? `?${query}` : "") + window.location.hash);
    notify();
  };
  return [value, set];
}
