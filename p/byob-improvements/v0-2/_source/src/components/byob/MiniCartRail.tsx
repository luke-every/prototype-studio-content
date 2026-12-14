"use client";

import { useWebCartQuantity } from "@/hooks/useWebCartQuantity";
import { useWebCartStore } from "@/store/useWebCartStore";
import { COPY } from "@/lib/copy";
import { TIERS } from "@/lib/byob-tiers";
import { MiniCartHeading } from "./MiniCartHeading";
import { MiniCartSlot } from "./MiniCartSlot";
import { MiniCartMessage } from "./MiniCartMessage";
import { FoldRow, isTierMessage, MiniCartCelebration, useKeptTier } from "./MiniCartCelebration";
import { useMiniCart } from "./useMiniCart";

/**
 * The mini cart on desktop: a rail that sticks beside the meals, in the page itself. Slots sit in a grid of large recipe
 * pictures, all the way to the last tier's, each tier slot saying its discount and free shipping. A message for a reached tier slides up from the bottom edge of the card over the meals, in view, and drops back the same way.
 * New: nothing in every-website does this. Reads production's cart store.
 */
export function MiniCartRail() {
  const cart = useMiniCart();
  const { message } = cart;
  // A tier reached: the card turns green and swaps its content for the discount, then goes back. The nudge is still a card that slides up.
  const celebrating = isTierMessage(message) ? message : null;
  const kept = useKeptTier(celebrating);
  const nudge = message?.state.kind === "nudge" ? message : null;
  const lines = useWebCartStore((s) => s.lines);
  const { cartMap, onQuantityChange } = useWebCartQuantity();

  // A slot is one portion, so removing it takes one off the meal (the last one takes the meal out).
  function removeOne(productId: string) {
    const quantity = cartMap.get(productId) ?? lines.find((line) => line.productId === productId)?.quantity ?? 0;
    onQuantityChange(productId, Math.max(0, quantity - 1));
  }

  return (
    // Starts below the category bar (64px tall, plus 24px of air) and sticks under it (136px), and never grows past the screen: the slots scroll instead
    <aside aria-label={COPY.miniCart.title} className="relative hidden self-start lg:sticky lg:top-34 lg:mt-30 lg:flex lg:max-h-[calc(100dvh-11rem)] lg:flex-col">
      <section className={`relative z-0 flex min-h-0 flex-col overflow-hidden rounded-2xl border border-dark/10 p-3 transition-colors duration-300 motion-reduce:transition-none ${celebrating ? "bg-pastel-green" : "bg-white"}`}>
        <FoldRow open={!celebrating} className="min-h-0 flex-1">
        <MiniCartHeading count={cart.count} current={cart.current} next={cart.next} toNext={cart.toNext} onView={cart.openBox} stacked />
        {/* The scroller is its own box and the grid inside it is as tall as its slots, so slots keep their size and the box scrolls */}
        <div className="-mx-1 mt-2 min-h-0 flex-1 overflow-y-auto p-1">
        <ol className="grid grid-cols-3 gap-2">
          {Array.from({ length: Math.max(TIERS[TIERS.length - 1].meals, cart.count) }, (_, index) => {
            const filled = index < cart.count;
            return (
              <MiniCartSlot
                key={`${index}:${filled}`}
                number={index + 1}
                filled={filled}
                meal={cart.meals[index]}
                tier={TIERS.find((one) => one.meals === index + 1)}
                onRemove={filled && cart.meals[index]?.productId ? () => removeOne(cart.meals[index].productId!) : undefined}
                detailed
                className="w-full"
              />
            );
          })}
        </ol>
        </div>
        </FoldRow>
        <FoldRow open={Boolean(celebrating)}><div aria-live="polite">{kept ? <MiniCartCelebration state={kept} /> : null}</div></FoldRow>
        {/* Slides up from the card's bottom edge over the meals (the card clips it), and drops back the same way: it moves, the card never resizes */}
        <div
          aria-live="polite"
          inert={!nudge?.open}
          className={`pointer-events-auto absolute inset-x-3 bottom-3 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${nudge?.open ? "translate-y-0 opacity-100" : "translate-y-[calc(100%+12px)] opacity-0"}`}
        >
          {nudge ? <MiniCartMessage state={nudge.state} open={nudge.open} /> : null}
        </div>
      </section>

    </aside>
  );
}
