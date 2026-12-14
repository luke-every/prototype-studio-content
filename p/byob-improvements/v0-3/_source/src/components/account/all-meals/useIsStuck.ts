import { useEffect, useState, type RefObject } from "react";

/**
 * True while the nearest sticky element at or above `ref` is pinned at its `top` offset. Read from layout on scroll,
 * so it holds whichever element carries `sticky` (here the bar itself, or the wrapper production puts around it).
 */
export function useIsStuck(ref: RefObject<HTMLElement | null>, layout: string): boolean {
  const [stuck, setStuck] = useState<boolean>(false);

  useEffect(() => {
    let el: HTMLElement | null = ref.current;
    while (el && getComputedStyle(el).position !== "sticky") el = el.parentElement;
    if (!el) return;
    const sticky = el;
    function update() {
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      // Stuck once it has scrolled up to its offset (and the page has actually moved)
      setStuck(window.scrollY > 0 && sticky.getBoundingClientRect().top <= top + 0.5);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
    // `layout` changes when the studio swaps which element is sticky, so the search starts over
  }, [ref, layout]);

  return stuck;
}
