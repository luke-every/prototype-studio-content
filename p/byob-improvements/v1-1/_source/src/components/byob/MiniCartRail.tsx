"use client";

import { useWebCartQuantity } from "@/hooks/useWebCartQuantity";
import { useWebCartStore } from "@/store/useWebCartStore";
import { Button } from "@/components/shared/Button";
import { COPY } from "@/lib/copy";
import { TIERS } from "@/lib/byob-tiers";
import { MiniCartHeading } from "./MiniCartHeading";
import { MiniCartSlot } from "./MiniCartSlot";
import { useLandedCount } from "./useLandedCount";
import { useTierHeading } from "./useTierHeading";
import { isTierMessage, MiniCartCelebration, useKeptTier } from "./MiniCartCelebration";
import { useControl } from "@/lib/studio-controls";
import { MiniCartMealList } from "./MiniCartMealList";
import { fillCopy } from "@/lib/fillCopy";
import { formatPrice } from "@/lib/format";
import { useBoxTotal } from "./useBoxTotal";
import { TierBar } from "./TierBar";
import { useHeaderScrolls } from "@/lib/scrollsHeaderAway";
import { isFirstTier, useMiniCart } from "./useMiniCart";

/**
 * The mini cart on desktop: a rail that sticks beside the meals, in the page itself. Slots sit in a grid of large recipe
 * pictures, all the way to the last tier's, each tier slot saying its discount and free shipping. A tier reached swaps the card's content for its celebration; within three meals of one, a line folds open in the progress card under the mini cart saying what is left. Both wait for the added meal's picture to land.
 * New: nothing in every-website does this. Reads production's cart store.
 */
export function MiniCartRail() {
  const cart = useMiniCart();
  const headerScrolls = useHeaderScrolls();
  const list = useControl("boxLayout") === "list";
  const { message } = cart;
  const total = useBoxTotal(cart.count, cart.held);
  // Nothing in the box: the card stays the height it has with one meal, and the button to the cart is hidden
  const empty = cart.count === 0;
  // A tier reached: the card turns green and swaps its content for the discount, then goes back.
  const celebrating = isTierMessage(message) ? message : null;
  const kept = useKeptTier(celebrating);
  const hideBar = Boolean(celebrating && isFirstTier(celebrating.state));
  // Within three meals of a tier, a line folds open in the progress card under this one. It waits for the added meal's picture to land, as does the saving under the title
  const landedCount = useLandedCount(cart.count, cart.held);
  const { shown: near, open: nearOpen } = useTierHeading(landedCount, false, 0);
  const landedCurrent = [...TIERS].reverse().find((tier) => tier.meals <= landedCount);
  const landedNext = TIERS.find((tier) => tier.meals > landedCount);
  const lines = useWebCartStore((s) => s.lines);
  const { cartMap, onQuantityChange } = useWebCartQuantity();

  // A slot is one portion, so removing it takes one off the meal (the last one takes the meal out).
  function removeOne(productId: string) {
    const quantity = cartMap.get(productId) ?? lines.find((line) => line.productId === productId)?.quantity ?? 0;
    onQuantityChange(productId, Math.max(0, quantity - 1));
  }

  return (
    // Sits in the meals' own grid (AllMealsClient), so its top is the first category title's top, and sticks just under the category bar (136px with the sticky nav, 96px when the header scrolls away and the bar is at the very top), and never grows past the screen: the slots scroll instead
    <aside aria-label={COPY.miniCart.title} data-box-target="rail" className={`relative hidden self-start lg:sticky lg:z-56 lg:flex lg:flex-col ${headerScrolls ? "lg:top-24 lg:max-h-[calc(100dvh-7rem)]" : "lg:top-34 lg:max-h-[calc(100dvh-11rem)]"}`}>
      {/* Over the page, under the card, while a tier reached is shown: it sits behind the card inside the rail's own layer */}
      <div aria-hidden className={`fixed inset-0 -z-10 bg-dark/50 transition-opacity duration-500 ease-out motion-reduce:transition-none ${celebrating ? "opacity-100" : "pointer-events-none opacity-0"}`} />
      <section className={`relative z-0 flex min-h-0 flex-col overflow-hidden rounded-2xl border border-dark/20 p-6 transition-colors duration-300 motion-reduce:transition-none ${celebrating ? "bg-dark" : "bg-white"}`}>
        {/* The content stays where it is and fades, so the card keeps its height; the celebration is laid over it */}
        <div inert={Boolean(celebrating)} className={`flex min-h-0 flex-1 flex-col transition-opacity duration-300 motion-reduce:transition-none ${celebrating ? "opacity-0" : "opacity-100"}`}>
        <MiniCartHeading count={landedCount} current={landedCurrent} next={landedNext} stacked />
        {/* The scroller is its own box and the grid inside it is as tall as its slots, so slots keep their size and the box scrolls. Its height stops halfway through the fifth row of meals: the slots are square, three across with 8px gaps, so that is 150% of the wrapper's width (a container query unit, since a slot's size follows the card's width) */}
        {list ? (
          // The expanded mini cart's list: the same rows and dividers, stopping halfway through the fifth (72px each)
          <MiniCartMealList count={cart.count} meals={cart.meals} held={cart.held} animateIn className={`mt-2 max-h-81 ${empty ? "min-h-18" : "min-h-0"} flex-1 divide-y divide-dark/10 overflow-y-auto border-t border-dark/10`} />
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
        {/* Empty: the button is hidden but keeps its room, so the card is the height it is with one meal in it, and nothing jumps when the first is added */}
        <Button variant="dark" inert={empty} aria-hidden={empty} className={`mt-4 w-full shrink-0 justify-center text-sm font-medium ${empty ? "invisible" : ""}`} onClick={cart.openBox}>
          {fillCopy(COPY.miniCart.goToCartPrice, { price: formatPrice(total, "EUR") })}
        </Button>
        </div>
        <div aria-live="polite" inert={!celebrating} className={`absolute inset-0 flex items-center justify-center p-6 transition-opacity duration-300 motion-reduce:transition-none ${celebrating ? "opacity-100" : "opacity-0"}`}>
          {kept ? <MiniCartCelebration state={kept} count={cart.count} onDismiss={isFirstTier(kept) ? cart.dismiss : undefined} /> : null}
        </div>
      </section>
      {/* The page's tier bar card under the mini cart card, not inside it: it sticks with the rail and always shows every tier */}
      {/* While the first discount is unlocked, the mini cart card shows the bar itself, so this one folds away until it is dismissed */}
      <div inert={hideBar} className={`grid shrink-0 transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${hideBar ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"}`}>
        <div className="min-h-0 overflow-hidden">
          <div className="pt-2">
            <TierBar always near={{ text: near.text, open: nearOpen && !hideBar }} />
          </div>
        </div>
      </div>
    </aside>
  );
}
