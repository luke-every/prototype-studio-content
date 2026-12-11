"use client";

import { useEffect, useLayoutEffect, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { useLanguage } from "./studio-lang";

const subscribe = () => () => {};

/** How many times the page has been asked to draw itself again from scratch (see `redrawPage`). */
let draws = 0;
const drawn = new Set<() => void>();
/** When a page drawn again is ready to be shown: by default once it has drawn; a page that fetches says when its data is in (`whenRedrawn`). */
let ready: () => Promise<void> = () => new Promise((done) => requestAnimationFrame(() => done()));

/**
 * Draws the page again from scratch, for a change the studio makes that the page's own code reads only once (the account's customer). The new page
 * is drawn out of sight while the one on screen stays, and takes its place once it is ready, scrolled where the old one was: no blank, no jump.
 */
export function redrawPage() {
  draws++;
  drawn.forEach((listener) => listener());
}

/** What a page drawn again waits for before it is shown (the account: its requests answered). */
export function whenRedrawn(wait: () => Promise<void>) {
  ready = wait;
}

const HIDDEN: CSSProperties = { position: "fixed", inset: 0, overflow: "hidden", visibility: "hidden", pointerEvents: "none", zIndex: -1 };

/**
 * Draws its children once the page is in the browser, and nothing on the server: the language is read from the address, which the server can't see
 * (see `studio-lang.ts`). When the studio changes the language, the page is drawn again in it (the copy is read anew), scrolled where it was.
 */
export function StudioClientOnly({ children }: { children: ReactNode }) {
  const inBrowser = useSyncExternalStore(subscribe, () => true, () => false);
  const language = useLanguage();
  const draw = useSyncExternalStore(
    (listener) => {
      drawn.add(listener);
      return () => void drawn.delete(listener);
    },
    () => draws,
    () => 0,
  );
  // The page on screen, and the one being drawn out of sight to take its place.
  const [shown, setShown] = useState({ draw, y: 0 });
  const incoming = draw !== shown.draw ? draw : null;
  useEffect(() => {
    if (incoming === null) return;
    let gone = false;
    void ready().then(() => {
      if (!gone) setShown({ draw: incoming, y: window.scrollY });
    });
    return () => {
      gone = true;
    };
  }, [incoming]);
  useLayoutEffect(() => {
    if (shown.y) window.scrollTo(0, shown.y);
  }, [shown]);
  // A new language is drawn at once (its copy is there already), scrolled where the page was.
  const [scrolled, setScrolled] = useState({ language, y: 0 });
  if (scrolled.language !== language) setScrolled({ language, y: window.scrollY });
  useLayoutEffect(() => {
    if (scrolled.y) window.scrollTo(0, scrolled.y);
  }, [scrolled]);
  if (!inBrowser) return null;
  // Keyed, so the page drawn out of sight is the same one when it is shown: it isn't drawn a second time.
  return (
    <>
      <div key={`${language}-${shown.draw}`} style={{ display: "contents" }}>
        {children}
      </div>
      {incoming !== null ? (
        <div key={`${language}-${incoming}`} style={HIDDEN} aria-hidden inert>
          {children}
        </div>
      ) : null}
    </>
  );
}
