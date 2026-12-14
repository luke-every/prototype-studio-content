import { useControl } from "@/lib/studio-controls";

/** True when the studio's "Sticky nav" toggle is off: the site header scrolls off with the page and the category bar then sticks at the very top. */
export const useHeaderScrolls = () => useControl("stickyNav") === "off";

/** True on the variants that put the mini cart in a rail beside the meals at desktop width. */
export const hasMiniCartRail = (variant: string) => variant === "mini-cart" || variant === "mini-cart-list";
