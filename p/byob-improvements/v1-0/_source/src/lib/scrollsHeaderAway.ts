import { useControl } from "@/lib/studio-controls";

/** True on every variant except "Current day", which keeps the sticky nav and the old UI. */
export const useImprovedUI = () => useControl("variant") !== "current";

/** True when the site header scrolls off with the page and the category bar then sticks at the very top (every variant except "Current day", which keeps a sticky nav). */
export const useHeaderScrolls = useImprovedUI;

/**
 * True on the tier bar variants ("Tier bar on the page", "Your benefits"), where the cart is how a box is reached and the nav has scrolled away: scrolling up
 * brings the nav back, one pixel for each pixel scrolled (HeaderV2). How much of it is showing is `--header-reveal` on the page, and what sticks under it sticks that far down.
 */
export const useHeaderReveals = () => {
  const variant = useControl("variant");
  return variant === "tier-bar" || variant === "tier-bar-v2";
};

/** True on the tier bar variants whose right-hand rail sits beside the whole page (MiniCartLayout). "Your Benefits" has its rail inside the meals' own grid (AllMealsClient) so it lines up with the first category title. */
export const hasTierRail = (variant: string) => variant === "tier-bar";

/** True on the variants that put the mini cart in a rail beside the meals at desktop width. */
export const hasMiniCartRail = (variant: string) => variant === "mini-cart-list";
