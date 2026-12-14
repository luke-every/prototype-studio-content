"use client";

import { COPY } from "@/lib/copy";
import { useControl } from "@/lib/studio-controls";

/**
 * The title above the filters and categories, above the category bar, whose bottom border closes the top of the page off from the meals.
 * New: nothing in every-website does this. Only with the "Improved UI" toggle on.
 */
export function PageTitle() {
  const improved = useControl("improvedUI") === "on";
  // With category pills the title is drawn by the category bar, with search at its right
  const pills = useControl("pills") === "on";
  if (!improved || pills) return null;
  // The -mb-2 cancels the 8px the meal list adds above itself on small screens, so the bar meets the title
  return <h1 className="-mt-2 -mb-2 pt-6 font-sans text-[34px] leading-10.5 tracking-[-0.68px] text-dark lg:-mt-6 lg:mb-0 lg:pt-8">{COPY.allProducts.title}</h1>;
}
