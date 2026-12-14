"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useParams, usePathname } from "next/navigation";
import dynamic from "next/dynamic";
import { isLocale, DEFAULT_LOCALE } from "@/lib/locale";
import { useStudioState } from "@/lib/studio-controls";

const MealDetailModal = dynamic(
  () => import("@/components/shared/modals/MealDetailModal").then((m) => ({ default: m.MealDetailModal })),
  { ssr: false }
);

export type MealDetailOpts = {
  price?: string;
  strikethroughPrice?: string;
  cartQty?: number;
  isOneTime?: boolean;
  onQuantityChange?: (id: string, qty: number, meta: { title: string; image: string }) => void;
  /** When true, hides the quantity button in the meal detail modal. Defaults to false. */
  hideQuantityButton?: boolean;
  /**
   * The photo the card that opened the modal was already showing. Painted immediately so the panel
   * opens with its image rather than a grey pulse while the story request is in flight, and it is
   * normally the same URL the modal resolves anyway, so the browser has it (PRODUCT-815).
   */
  heroImage?: string;
  /** PROTOTYPE DEVIATION: a photo that replaces the story's own in the modal, not just until it loads. */
  imageOverride?: string;
  /** PROTOTYPE DEVIATION: CSS aspect-ratio for the modal's photo, e.g. "393/360"; the default is the fixed heights. */
  imageRatio?: string;
  /** PROTOTYPE DEVIATION: replaces the story's description text in the modal. */
  descriptionOverride?: string;
  /** PROTOTYPE DEVIATION: text colour class for the description, e.g. "text-light-text" for grey. Defaults to dark. */
  descriptionClassName?: string;
};

type MealDetailContextValue = {
  openMeal: (productId: string, slug: string, opts?: MealDetailOpts) => void;
};

const MealDetailContext = createContext<MealDetailContextValue | null>(null);

type OpenMealState = { id: string; slug: string } | null;

export function MealDetailProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const params = useParams<{ locale?: string }>();
  const locale = isLocale(params.locale ?? "") ? (params.locale as string) : DEFAULT_LOCALE;
  // PROTOTYPE DEVIATION: production moves the address to /products/<slug>, a page a prototype doesn't have, so a reload would 404 (in the studio too).
  // Here the page stays where it is and ?meal=<slug> is the open meal, kept with useStudioState: a reload, a link and a studio screen with
  // `"params": { "meal": "<slug>" }` open it (on the screens page, in that screen only), and the studio closes it live. Other parameters are kept.
  const [mealKey, setMealKey] = useStudioState("meal");
  // A meal opened on an account page stays out of the address, and is kept here instead.
  const [unkeyed, setUnkeyed] = useState<OpenMealState>(null);
  // What the card that opened a meal knew (its id, its options): used while that meal is the one open.
  const [opened, setOpened] = useState<{ id: string; slug: string; opts?: MealDetailOpts } | null>(null);
  const keyed = mealKey ? { id: opened?.slug === mealKey ? opened.id : "", slug: mealKey } : null;
  const meal = unkeyed ?? keyed;
  const opts = meal && opened?.slug === meal.slug ? opened.opts : undefined;
  const openedOnRef = useRef<string | null>(null);

  const openMeal = useCallback((id: string, slug: string, options?: MealDetailOpts) => {
    setOpened({ id, slug, opts: options });
    openedOnRef.current = pathname;
    if (pathname.includes('/account/')) setUnkeyed({ id, slug });
    else setMealKey(slug);
  }, [pathname, setMealKey]);

  const closeModal = useCallback(() => {
    setOpened(null);
    if (unkeyed) setUnkeyed(null);
    else setMealKey(null);
  }, [unkeyed, setMealKey]);

  // This provider sits above every route, so a client-side navigation never unmounts it: an account page's open meal is closed when the page
  // changes. One in the address closes by itself, since a new page's address has no ?meal.
  useEffect(() => {
    if (!unkeyed || pathname === openedOnRef.current) return;
    setUnkeyed(null);
  }, [pathname, unkeyed]);

  return (
    <MealDetailContext.Provider value={{ openMeal }}>
      {children}
      <MealDetailModal productId={meal?.id ?? null} slug={meal?.slug ?? null} opts={opts} locale={locale} onClose={closeModal} />
    </MealDetailContext.Provider>
  );
}

export function useMealDetail(): MealDetailContextValue {
  const ctx = useContext(MealDetailContext);
  if (!ctx) throw new Error("useMealDetail must be used within MealDetailProvider");
  return ctx;
}
