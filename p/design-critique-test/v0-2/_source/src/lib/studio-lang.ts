/**
 * The language a prototype is shown in. English is the file `copy.ts`; every other language is a file of its own beside it (`copy.de.ts`, `copy.nl.ts`,
 * `copy.fr.ts`) with the same keys, holding only the lines it translates: a line it doesn't hold is shown in English. The language comes from the
 * address (`?lang=de`), read when the page loads: the studio changes it by loading the page again. On the server it is always English, which is why the
 * root layout draws nothing until the page is in the browser (see `studio-client-only.tsx`): the two would otherwise disagree.
 */
export const LANGUAGES = ["en", "de", "nl", "fr"] as const;
export type Language = (typeof LANGUAGES)[number];

export function currentLanguage(): Language {
  if (typeof window === "undefined") return "en";
  const asked = new URLSearchParams(window.location.search).get("lang");
  return LANGUAGES.find((one) => one === asked) ?? "en";
}
