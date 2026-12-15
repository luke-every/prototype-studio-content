import { useControl } from "@/lib/studio-controls";

/** True on every variant except "Current day", which keeps the sticky nav and the old UI. */
export const useImprovedUI = () => useControl("variant") !== "current";

/** True when the site header scrolls off with the page and the category bar then sticks at the very top (every variant except "Current day", which keeps a sticky nav). */
export const useHeaderScrolls = useImprovedUI;

/** True on the variants that put the mini cart in a rail beside the meals at desktop width. */
export const hasMiniCartRail = (variant: string) => variant === "mini-cart-list";
