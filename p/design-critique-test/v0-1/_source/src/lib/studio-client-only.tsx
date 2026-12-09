"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};

/** Draws its children once the page is in the browser, and nothing on the server: the language is read from the address, which the server can't see (see `studio-lang.ts`). */
export function StudioClientOnly({ children }: { children: ReactNode }) {
  const inBrowser = useSyncExternalStore(subscribe, () => true, () => false);
  return inBrowser ? <>{children}</> : null;
}
