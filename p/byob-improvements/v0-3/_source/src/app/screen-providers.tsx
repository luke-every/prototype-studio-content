"use client";

import type { ReactNode } from "react";

/**
 * What each screen on the screens page (see app/screens) has of its own, round the page: a provider whose state is drawn on screen (a modal's) goes
 * here as well as in the layout, so a screen that opens it draws it inside that screen, not once for the whole page. A kit that brings such a provider
 * replaces this file (see optional-stubs/meals).
 */
export function ScreenProviders({ children }: { children: ReactNode }) {
  return children;
}
