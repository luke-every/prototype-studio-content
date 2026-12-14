"use client";

import { useRef } from "react";
import { COPY } from "@/lib/copy";
import { TIERS } from "@/lib/byob-tiers";
import { BoxMealPopup } from "./BoxMealPopup";
import { MiniCartHeading } from "./MiniCartHeading";
import { MiniCartProgress } from "./MiniCartProgress";
import { MiniCartSlot } from "./MiniCartSlot";
import { FoldRow, isTierMessage, MiniCartCelebration, useKeptTier } from "./MiniCartCelebration";
import { MiniCartNudge } from "./MiniCartNudge";
import { useMiniCart } from "./useMiniCart";
import { useSlotReveal } from "./useSlotReveal";

/**
 * The mini cart on small screens: a bar floating at the bottom. Its slots scroll sideways at a size that shows the recipe. A
 * message for a reached tier rises out from behind it as its own card: it is clipped at the bar's top edge, so it slides out
 * from under the bar, and leaves the same way.
 * New: nothing in every-website does this. Reads production's cart store.
 */
export function MiniCartBar() {
  const cart = useMiniCart();
  const listRef = useRef<HTMLOListElement | null>(null);
  const { message } = cart;
  // The nudge is the bubble over the bar; only a tier is raised from behind it as a card (the desktop rail draws both as cards)
  const nudge = message?.state.kind === "nudge" ? message : null;
  // A tier reached: the card itself turns green and swaps its content for the discount, then goes back
  const celebrating = isTierMessage(message) ? message : null;
  const kept = useKeptTier(celebrating);

  // Always four empty slots after the box's meals, so there is plainly room to keep adding. If the fourth is a tier's, one more follows it,
  // so the tier slot is never the one that fades out.
  const slots = cart.count + 4 + (TIERS.some((tier) => tier.meals === cart.count + 4) ? 1 : 0);

  // Scrolls the row to the meal being added when it is out of view, and holds its fill until the scroll settles
  const filledCount = useSlotReveal(listRef, cart.count, cart.active, cart.held);

  if (!cart.active) return null;

  return (
    <>
    <BoxMealPopup />
    <div className={`fixed inset-x-0 bottom-2 z-40 flex justify-center px-2 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none lg:hidden ${cart.hidden || cart.empty ? "pointer-events-none opacity-0" : "opacity-100"} ${cart.empty ? "translate-y-6" : "translate-y-0"}`}>
      <div inert={cart.empty} className="relative w-full max-w-124">
        {cart.next ? <MiniCartNudge show={Boolean(nudge?.open)} count={nudge?.count ?? cart.count} current={cart.current} next={cart.next} /> : null}

        <section aria-label={COPY.miniCart.title} className={`relative z-10 overflow-hidden rounded-2xl border border-dark/10 p-3 shadow-xl transition-colors duration-300 motion-reduce:transition-none ${celebrating ? "bg-pastel-green" : "bg-white"}`}>
          {cart.next ? <MiniCartProgress count={cart.count} from={cart.current?.meals ?? 0} to={cart.next.meals} /> : null}
          <FoldRow open={!celebrating}>
          <MiniCartHeading count={cart.count} current={cart.current} next={cart.next} toNext={cart.toNext} onView={cart.openBox} />
          <ol ref={listRef} className="scrollbar-hide -mx-1 mt-2 flex gap-2 overflow-x-auto p-1">
            {Array.from({ length: slots }, (_, index) => {
              const filled = index < filledCount;
              return (
                <MiniCartSlot
                  key={`${index}:${filled}`}
                  number={index + 1}
                  filled={filled}
                  meal={cart.meals[index]}
                  tier={TIERS.find((one) => one.meals === index + 1)}
                  isNext={index === cart.count}
                  fade={index === slots - 1}
                  className="size-14 shrink-0"
                />
              );
            })}
          </ol>
          </FoldRow>
          <FoldRow open={Boolean(celebrating)}><div aria-live="polite">{kept ? <MiniCartCelebration state={kept} tall /> : null}</div></FoldRow>
        </section>
      </div>
    </div>
    </>
  );
}
