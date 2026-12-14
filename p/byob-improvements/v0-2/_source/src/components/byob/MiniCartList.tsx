"use client";

import { useEffect, useRef, useState } from "react";
import { COPY } from "@/lib/copy";
import { Button } from "@/components/shared/Button";
import { useWebCartQuantity } from "@/hooks/useWebCartQuantity";
import { useWebCartStore } from "@/store/useWebCartStore";
import { useStudioState } from "@/lib/studio-controls";
import { BoxMealPopup } from "./BoxMealPopup";
import { MiniCartHeading } from "./MiniCartHeading";
import { MiniCartProgress } from "./MiniCartProgress";
import { FoldRow, isTierMessage, MiniCartCelebration, useKeptTier } from "./MiniCartCelebration";
import { MiniCartRow } from "./MiniCartRow";
import { MiniCartStack } from "./MiniCartStack";
import { TierBar } from "./TierBar";
import { MiniCartTotal } from "./MiniCartTotal";
import { RemoveSheet } from "./RemoveSheet";
import { useMiniCart } from "./useMiniCart";
import { MiniCartNudge } from "./MiniCartNudge";

/**
 * The mini cart's expandable alternative: a bar at the bottom with a stack of the latest recipes beside "Your box" and what the
 * box saves. "View box" lifts it up to at most 75% of the screen as a list of meals, each with its portions, and a button to the
 * cart. Reaching a tier still raises its message from behind the bar.
 * New: nothing in every-website does this. Reads production's cart store.
 */
export function MiniCartList() {
  const cart = useMiniCart();
  const lines = useWebCartStore((s) => s.lines);
  const { cartMap, onQuantityChange, willDropTier } = useWebCartQuantity();
  // Kept in the address so the studio's screens, a reload and a link all show it open.
  const [sheet, setSheet] = useStudioState("sheet");
  const open = sheet === "box";
  const [removing, setRemoving] = useState<{ productId: string; title: string } | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);
  const footRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  // How tall the opened panel is: its content, but never more than 75% of the screen with the heading above it.
  const [panelHeight, setPanelHeight] = useState<number>(0);
  const { message } = cart;
  // The nudge is the bubble over the bar; only a tier is raised from behind it as a card
  const nudge = message?.state.kind === "nudge" ? message : null;
  // A tier reached: the card turns green and swaps its heading for the discount, growing to 35% of the screen (the open list folds away meanwhile), then goes back
  const celebrating = isTierMessage(message) ? message : null;
  const kept = useKeptTier(celebrating);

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
      const wanted = (listRef.current?.scrollHeight ?? 0) + (footRef.current?.offsetHeight ?? 0) + (barRef.current?.offsetHeight ?? 0);
      const room = window.innerHeight * 0.75 - (headRef.current?.offsetHeight ?? 0);
      setPanelHeight(Math.max(0, Math.min(wanted, room)));
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [open, cart.count, lines, cartMap, cart.listMode]);

  if (!cart.listMode) return null;

  // The cart's meals as rows, with the portions this page has just set (so a tap shows at once). A meal taken to 0 leaves the list.
  // TODO(lift): fake — the studio's fixed states have no cart, so they show one sample row with the box's count
  const rows = cart.held
    ? [{ id: "sample", productId: null as string | null, title: cart.meals[0]?.title ?? "", imageUrl: cart.meals[0]?.imageUrl ?? null, quantity: cart.count }].filter((row) => row.quantity > 0)
    : lines
        .filter((line) => line.productId)
        .map((line) => ({ id: line.id, productId: line.productId, title: line.title, imageUrl: line.imageUrl, quantity: cartMap.get(line.productId as string) ?? line.quantity }))
        .filter((row) => row.quantity > 0);

  return (
    <>
      <BoxMealPopup />
      {/* Behind the open box, like a modal's: tapping it folds the box away. Above the page and its header, below the box */}
      <div
        aria-hidden
        onClick={() => setSheet(null)}
        className={`fixed inset-0 z-55 bg-dark/50 transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <div className={`fixed inset-x-0 bottom-2 z-56 flex justify-center px-2 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none lg:hidden ${cart.hidden || cart.empty ? "pointer-events-none opacity-0" : "opacity-100"} ${cart.empty ? "translate-y-6" : "translate-y-0"}`}>
        <div inert={cart.empty} className="relative w-full max-w-124">
          {cart.next ? <MiniCartNudge show={Boolean(nudge?.open) && !open} count={nudge?.count ?? cart.count} current={cart.current} next={cart.next} /> : null}

          <section aria-label={COPY.miniCart.title} className={`relative z-10 flex flex-col overflow-hidden rounded-2xl border border-dark/10 shadow-xl transition-colors duration-300 motion-reduce:transition-none ${celebrating ? "bg-pastel-green" : "bg-white"}`}>
            {cart.next ? <MiniCartProgress count={cart.count} from={cart.current?.meals ?? 0} to={cart.next.meals} /> : null}
            <div ref={headRef} className="shrink-0 p-3">
              <FoldRow open={!celebrating}>
              <MiniCartHeading
                count={cart.count}
                current={cart.current}
                next={cart.next}
                toNext={cart.toNext}
                onView={() => setSheet(open ? null : "box")}
                leading={<MiniCartStack meals={cart.meals} />}
                buttonLabel={open ? COPY.miniCart.hideBox : COPY.miniCart.viewBox}
                expanded={open}
                controls="mini-cart-list"
              />
              </FoldRow>
              <FoldRow open={Boolean(celebrating)}><div aria-live="polite">{kept ? <MiniCartCelebration state={kept} tall /> : null}</div></FoldRow>
            </div>
            {/* The panel is clipped and its height animates; the content inside keeps one fixed height and only fades in, so nothing reflows as it opens */}
            <div id="mini-cart-list" inert={!open || Boolean(celebrating)} style={{ height: open && !celebrating ? panelHeight : 0 }} className="overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none">
              <div style={{ height: panelHeight }} className={`flex flex-col transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${open ? "opacity-100 delay-150" : "opacity-0"}`}>
                {/* The page's tier bar card without its headline, just above the meals */}
                <div ref={barRef} className="shrink-0 px-3 pb-3">
                  <TierBar always />
                </div>
                <ul ref={listRef} aria-label={COPY.miniCart.listLabel} className="min-h-0 flex-1 divide-y divide-dark/10 overflow-y-auto border-t border-dark/10 px-3">
                  {rows.map((row) => (
                    <MiniCartRow
                      key={row.id}
                      title={row.title}
                      imageUrl={row.imageUrl}
                      quantity={row.quantity}
                      onLess={
                        row.productId
                          ? () => {
                              const productId = row.productId as string;
                              // A removal that drops a tier asks in the tier dialog, so this one is skipped for it
                              if (row.quantity > 1 || willDropTier(productId, row.quantity - 1)) onQuantityChange(productId, row.quantity - 1);
                              else setRemoving({ productId, title: row.title });
                            }
                          : undefined
                      }
                      onMore={row.productId ? () => onQuantityChange(row.productId as string, row.quantity + 1) : undefined}
                    />
                  ))}
                </ul>
                <div ref={footRef} className="flex shrink-0 flex-col gap-3 border-t border-dark/10 p-3">
                  <MiniCartTotal count={cart.count} current={cart.current} held={cart.held} />
                  <Button variant="dark" className="w-full justify-center text-sm font-medium" onClick={cart.openBox}>
                    {COPY.miniCart.goToCart}
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
      {removing ? (
        <RemoveSheet
          title={removing.title}
          onConfirm={() => {
            onQuantityChange(removing.productId, 0);
            setRemoving(null);
          }}
          onCancel={() => setRemoving(null)}
        />
      ) : null}
    </>
  );
}
