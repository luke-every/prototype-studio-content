/**
 * The language a prototype is shown in. English is the file `copy.ts`; every other language is a file of its own beside it (`copy.de.ts`, `copy.nl.ts`,
 * `copy.fr.ts`) with the same keys, holding only the lines it translates: a line it doesn't hold is shown in English. The language comes from the
 * address (`?lang=de`) when the page loads. On the server it is always English, which is why the root layout draws nothing until the page is in the
 * browser (see `studio-client-only.tsx`): the two would otherwise disagree.
 *
 * The studio changes it while the page is showing, with no reload: it sends `studio:language`, the address takes the new `lang` (for a reload, a
 * link, a QR code), and the page is drawn again in it, scrolled where it was. A page whose language is in its path (the account, `/de/account/…`)
 * says how it changes instead, with `onLanguageChange`.
 */
import { useSyncExternalStore } from "react";

export const LANGUAGES = ["en", "de", "nl", "fr"] as const;
export type Language = (typeof LANGUAGES)[number];

const isLanguage = (value: unknown): value is Language => LANGUAGES.some((one) => one === value);

let language: Language | null = null;
const listeners = new Set<() => void>();
let change: ((next: Language) => void) | null = null;

export function currentLanguage(): Language {
  if (typeof window === "undefined") return "en";
  if (!language) {
    const asked = new URLSearchParams(window.location.search).get("lang");
    language = isLanguage(asked) ? asked : "en";
  }
  return language;
}

/** The language, for a component that draws again when it changes (the root, see `studio-client-only.tsx`). */
export const useLanguage = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    currentLanguage,
    () => "en" as Language,
  );

/** For a page whose language is in its path: what it does when the studio changes the language, in place of drawing the page again. */
export function onLanguageChange(handler: ((next: Language) => void) | null) {
  change = handler;
}

if (typeof window !== "undefined" && window.parent !== window) {
  window.addEventListener("message", (event) => {
    if (event.source !== window.parent || event.data?.type !== "studio:language") return;
    const next = isLanguage(event.data.value) ? event.data.value : "en";
    if (next === currentLanguage()) return;
    language = next;
    const at = new URL(window.location.href);
    if (next === "en") at.searchParams.delete("lang");
    else at.searchParams.set("lang", next);
    // history.state is kept: Next keeps its own bookkeeping there.
    window.history.replaceState(window.history.state, "", at);
    // studio-controls.ts keeps its own copy of the address: it reads it again, so its next write keeps the language.
    window.dispatchEvent(new Event("studio:address"));
    if (change) change(next);
    else listeners.forEach((listener) => listener());
  });
  // "*": a dev server runs on its own port, so the studio is not on this origin; the message carries nothing.
  window.parent.postMessage({ type: "studio:can", what: "language" }, "*");
}
