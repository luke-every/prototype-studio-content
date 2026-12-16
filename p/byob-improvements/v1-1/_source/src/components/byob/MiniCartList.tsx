"use client";

import { useEffect, useRef, useState } from "react";
import { COPY } from "@/lib/copy";
import { Button } from "@/components/shared/Button";
import { useWebCartQuantity } from "@/hooks/useWebCartQuantity";
import { useWebCartStore } from "@/store/useWebCartStore";
import { useStudioState } from "@/lib/studio-controls";
import { BoxMealPopup } from "./BoxMealPopup";
import { MiniCartHeading } from "./MiniCartHeading";
import { FoldRow, isTierMessage, MiniCartCelebration, useKeptTier } from "./MiniCartCelebration";
import { MiniCartMealList } from "./MiniCartMealList";
import { MiniCartStack } from "./MiniCartStack";
import { fillCopy } from "@/lib/fillCopy";
import { formatPrice } from "@/lib/format";
import { useBoxTotal } from "./useBoxTotal";
import { TierBar } from "./TierBar";
import { isFirstTier, useMiniCart } from "./useMiniCart";
import { useLandedCount, useLandedMeals } from "./useLandedCount";
import { useTierHeading } from "./useTierHeading";

/**
 * The mini cart's expandable alternative: a bar at the bottom with a stack of the latest recipes beside "Your box" and what the
 * box saves. "View box" lifts it up to at most 75% of the screen as a list of meals, each with its portions, and a button to the
 * cart. Reaching a tier still raises its message from behind the bar.
 * New: nothing in every-website does this. Reads production's cart store.
 */
export function MiniCartList() {
  const cart = useMiniCart();
  const lines = useWebCartStore((s) => s.lines);
  const { cartMap } = useWebCartQuantity();
  // Kept in the address so the studio's screens, a reload and a link all show it open.
  const [sheet, setSheet] = useStudioState("sheet");
  const open = sheet === "box";
  const headRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const footRef = useRef<HTMLDivElement | null>(null);
  // How tall the opened panel is: its content, but never more than 75% of the screen with the heading above it.
  const [panelHeight, setPanelHeight] = useState<number>(0);
  const { message } = cart;
  const total = useBoxTotal(cart.count, cart.held);
  // A tier reached: the card turns green and swaps its heading for the discount, growing to 35% of the screen (the open list folds away meanwhile), then goes back
  const celebrating = isTierMessage(message) ? message : null;
  const kept = useKeptTier(celebrating);
  // Within three meals of a tier, a line folds open at the top of the card and the card grows to fit it. It waits for the added meal's picture to land
  const landedCount = useLandedCount(cart.count, cart.held);
  // The picture stack also waits for the flight to land
  const landedMeals = useLandedMeals(cart.meals, cart.held);
  const { shown: near, open: nearOpen } = useTierHeading(landedCount, false, 0);

  // Holds the page still behind the open box. Only <html> is locked, not <body> as useBodyScrollLock does: with the site's overflow-x-clip
  // on <html>, a hidden <body> becomes its own scroll box and the sticky category bar stops sticking and scrolls out of view.
  const locked = open && cart.listMode;
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const before = root.style.overflowY;
    root.style.overflowY = "hidden";
    return () => {
      root.style.overflowY = before;
    };
  }, [locked]);
  // Escape folds it away, as it closes a modal.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setSheet(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, setSheet]);

  // Measured while closed too, so the height is ready the moment it opens and the move starts at once.
  useEffect(() => {
    function measure() {
      const wanted = (listRef.current?.scrollHeight ?? 0) + (footRef.current?.offsetHeight ?? 0);
      const room = window.innerHeight * 0.75 - (headRef.current?.offsetHeight ?? 0);
      setPanelHeight(Math.max(0, Math.min(wanted, room)));
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [open, cart.count, lines, cartMap, cart.listMode]);

  if (!cart.listMode) return null;

  return (
    <>
      <BoxMealPopup />
      {/* Behind the open box and behind a tier reached, like a modal's: tapping it folds the box away. Above the page and its header, below the box */}
      <div
        aria-hidden
        onClick={() => setSheet(null)}
        className={`fixed inset-0 z-55 bg-dark/50 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none lg:hidden ${open || celebrating ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <div className={`fixed inset-x-0 bottom-2 z-56 flex justify-center px-2 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none lg:hidden ${cart.hidden || cart.empty ? "pointer-events-none opacity-0" : "opacity-100"} ${cart.empty ? "translate-y-6" : "translate-y-0"}`}>
        <div inert={cart.empty} className="relative w-full max-w-124">
          <section
            aria-label={COPY.miniCart.title}
            // Anywhere on the shut card opens it, as the button does; the button stays the keyboard way in
            onClick={() => {
              if (!open && !celebrating) setSheet("box");
            }}
            className={`relative z-10 flex flex-col overflow-hidden rounded-2xl ${open || celebrating ? "" : "cursor-pointer"} border border-dark/20 shadow-xl shadow-dark/30 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${celebrating ? "bg-dark" : "bg-white"}`}>
            {/* Full width, above the heading's padding, so its divider runs edge to edge */}
            <FoldRow open={nearOpen && !celebrating && !open} className="shrink-0">
              <p role="status" className="border-b border-dark/10 bg-dark/15 px-3 pt-2 pb-1.5 text-center text-xs font-medium text-dark">{near.text}</p>
            </FoldRow>
            {/* While the box is open the whole heading row closes it, as it opens it when shut (the chevron says the same, and stays the keyboard way) */}
            <div ref={headRef} onClick={() => { if (open && !celebrating) setSheet(null); }} className={`shrink-0 p-3 ${open && !celebrating ? "cursor-pointer" : ""}`}>
              <FoldRow box open={!celebrating}>
              <MiniCartHeading
                count={cart.count}
                addons={cart.addons}
                current={cart.current}
                next={cart.next}
                onView={() => setSheet(open ? null : "box")}
                leading={<MiniCartStack meals={landedMeals} />}
                buttonLabel={open ? COPY.miniCart.hideBox : COPY.miniCart.viewBox}
                expanded={open}
                controls="mini-cart-list"
              />
              </FoldRow>
              <FoldRow box open={Boolean(celebrating)}><div aria-live="polite">{kept ? <MiniCartCelebration state={kept} count={cart.count} onDismiss={isFirstTier(kept) ? cart.dismiss : undefined} tall /> : null}</div></FoldRow>
            </div>
            {/* The panel is clipped and its height animates; the content inside keeps one fixed height and only fades in, so nothing reflows as it opens */}
            <div id="mini-cart-list" inert={!open || Boolean(celebrating)} style={{ height: open && !celebrating ? panelHeight : 0 }} className="overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none">
              <div style={{ height: panelHeight }} className={`flex flex-col transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "opacity-100 delay-150" : "opacity-0"}`}>
                <MiniCartMealList count={cart.count} meals={cart.meals} held={cart.held} listRef={listRef} className="min-h-0 flex-1 divide-y divide-dark/10 overflow-y-auto border-t border-dark/10 px-3" />
                <div ref={footRef} className="flex shrink-0 flex-col gap-3 border-t border-dark/10 p-3">
                  {/* The page's tier bar card without its headline, where the total used to be, just above the button */}
                  <TierBar always />
                  <Button variant="dark" className="w-full justify-center text-sm font-medium" onClick={cart.openBox}>
                    {fillCopy(COPY.miniCart.goToCartPrice, { price: formatPrice(total, "EUR") })}
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
