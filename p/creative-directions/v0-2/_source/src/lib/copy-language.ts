import { COPY_DE } from "@/lib/copy.de";
import { COPY_FR } from "@/lib/copy.fr";
import { COPY_NL } from "@/lib/copy.nl";
import { currentLanguage, type Language } from "@/lib/studio-lang";

const FILES: Record<Exclude<Language, "en">, unknown> = { de: COPY_DE, nl: COPY_NL, fr: COPY_FR };

/** The English copy with the current language's lines put over it. The English shape rules: a list is as long as the English one, a line the language lacks stays English. */
function overlay(english: unknown, other: unknown): unknown {
  if (typeof english === "string") return typeof other === "string" ? other : english;
  if (Array.isArray(english)) return english.map((item, index) => overlay(item, Array.isArray(other) ? other[index] : undefined));
  if (english && typeof english === "object") return Object.fromEntries(Object.entries(english).map(([key, item]) => [key, overlay(item, other && typeof other === "object" ? (other as Record<string, unknown>)[key] : undefined)]));
  return english;
}

export function inCurrentLanguage<T>(english: T): T {
  const language = currentLanguage();
  return language === "en" ? english : (overlay(english, FILES[language]) as T);
}
