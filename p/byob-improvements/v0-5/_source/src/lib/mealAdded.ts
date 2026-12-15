/**
 * "A meal was just added" the moment the person taps add, before the cart has answered. The flying picture listens, so it can start
 * at the tap and hide the wait. Plain window events, no store: nothing needs to remember it.
 * New: nothing in every-website does this.
 */
const EVENT = "byob:meal-added";

/** Says a meal has just been added to the box. */
export function announceMealAdded(productId: string): void {
  window.dispatchEvent(new CustomEvent<string>(EVENT, { detail: productId }));
}

/** Calls `listener` with the meal's product id on every add; returns the way to stop. */
export function onMealAdded(listener: (productId: string) => void): () => void {
  const handle = (event: Event) => listener((event as CustomEvent<string>).detail);
  window.addEventListener(EVENT, handle);
  return () => window.removeEventListener(EVENT, handle);
}
