"use client";

import { useWebCartQuantity } from "@/hooks/useWebCartQuantity";
import { useWebCartStore } from "@/store/useWebCartStore";
import { Button } from "@/components/shared/Button";
import { COPY } from "@/lib/copy";
import { TIERS } from "@/lib/byob-tiers";
import { MiniCartHeading } from "./MiniCartHeading";
import { MiniCartSlot } from "./MiniCartSlot";
import { MiniCartMessage } from "./MiniCartMessage";
import { isTierMessage, MiniCartCelebration, useKeptTier } from "./MiniCartCelebration";
import { useControl } from "@/lib/studio-controls";
import { MiniCartMealList } from "./MiniCartMealList";
import { TierBar } from "./TierBar";
import { useHeaderScrolls } from "@/lib/scrollsHeaderAway";
import { isFirstTier, useMiniCart } from "./useMiniCart";

/**
 * The mini cart on desktop: a rail that sticks beside the meals, in the page itself. Slots sit in a grid of large recipe
 * pictures, all the way to the last tier's, each tier slot saying its discount and free shipping. A message for a reached tier slides up from the bottom edge of the card over the meals, in view, and drops back the same way.
 * New: nothing in every-website does this. Reads production's cart store.
 */
export function MiniCartRail() {
  const cart = useMiniCart();
  const headerScrolls = useHeaderScrolls();
  const list = useControl("boxLayout") === "list";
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
    // Starts below the category bar (64px tall, plus 56px of air) and sticks just under it (136px with the sticky nav, 96px when the header scrolls away and the bar is at the very top), and never grows past the screen: the slots scroll instead
    <aside aria-label={COPY.miniCart.title} data-box-target="rail" className={`relative hidden self-start lg:sticky lg:z-56 lg:mt-38 lg:flex lg:flex-col ${headerScrolls ? "lg:top-24 lg:max-h-[calc(100dvh-7rem)]" : "lg:top-34 lg:max-h-[calc(100dvh-11rem)]"}`}>
      {/* Over the page, under the card, while a tier reached is shown: it sits behind the card inside the rail's own layer */}
      <div aria-hidden className={`fixed inset-0 -z-10 bg-dark/50 transition-opacity duration-500 ease-out motion-reduce:transition-none ${celebrating ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <section className={`relative z-0 flex min-h-0 flex-col overflow-hidden rounded-2xl border border-dark/10 p-6 transition-colors duration-300 motion-reduce:transition-none ${celebrating ? "bg-dark" : "bg-white"}`}>
        {/* The content stays where it is and fades, so the card keeps its height; the celebration is laid over it */}
        <div inert={Boolean(celebrating)} className={`flex min-h-0 flex-1 flex-col transition-opacity duration-300 motion-reduce:transition-none ${celebrating ? "opacity-0" : "opacity-100"}`}>
        <MiniCartHeading count={cart.count} current={cart.current} next={cart.next} stacked />
        {/* The scroller is its own box and the grid inside it is as tall as its slots, so slots keep their size and the box scrolls. Its height stops halfway through the fifth row of meals: the slots are square, three across with 8px gaps, so that is 150% of the wrapper's width (a container query unit, since a slot's size follows the card's width) */}
        {list ? (
          // The expanded mini cart's list: the same rows and dividers, stopping halfway through the fifth (72px each)
          <MiniCartMealList count={cart.count} meals={cart.meals} held={cart.held} className="mt-2 max-h-81 min-h-0 flex-1 divide-y divide-dark/10 overflow-y-auto border-t border-dark/10" />
        ) : (
        <div className="@container -mx-1 mt-2 flex min-h-0 flex-1 flex-col">
        <div className="max-h-[150cqw] min-h-0 overflow-y-auto p-1">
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
        </div>
        )}
        <Button variant="dark" className="mt-4 w-full shrink-0 justify-center text-sm font-medium" onClick={cart.openBox}>
          {COPY.miniCart.goToCart}
        </Button>
        </div>
        <div aria-live="polite" inert={!celebrating} className={`absolute inset-0 flex items-center justify-center p-6 transition-opacity duration-300 motion-reduce:transition-none ${celebrating ? "opacity-100" : "opacity-0"}`}>
          {kept ? <MiniCartCelebration state={kept} count={cart.count} onDismiss={isFirstTier(kept) ? cart.dismiss : undefined} /> : null}
        </div>
        {/* Slides up from the card's bottom edge over the meals (the card clips it), and drops back the same way: it moves, the card never resizes */}
        <div
          aria-live="polite"
          inert={!nudge?.open}
          className={`pointer-events-auto absolute inset-x-3 bottom-3 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${nudge?.open ? "translate-y-0 opacity-100" : "translate-y-[calc(100%+12px)] opacity-0"}`}
        >
          {nudge ? <MiniCartMessage state={nudge.state} open={nudge.open} /> : null}
        </div>
      </section>
      {/* The page's tier bar card under the mini cart card, not inside it: it sticks with the rail and always shows every tier */}
      <div className="mt-2 shrink-0">
        <TierBar always />
      </div>
    </aside>
  );
}
