"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { useWebCartStore } from "@/store/useWebCartStore";
import { useControl } from "@/lib/studio-controls";
import { captureError } from "@/lib/error";
import { readVwoVariations } from "@/lib/vwo-variation";
import { usePublicTranslations } from "@/providers/PublicTranslationsProvider";
import type { CartLine } from "@/store/useWebCartStore";
import { pickDroppedTier } from "@/lib/byob-tiers";
import { askTierDrop } from "@/lib/tierDrop";

const DEBOUNCE_MS = 1500;
const FAST_DEBOUNCE_MS = 300;

type UseWebCartQuantityResult = {
  cartMap: Map<string, number>;
  onQuantityChange: (productId: string, qty: number) => void;
  /** True when taking this meal down to `qty` would drop the box below a tier (and so asks first). */
  willDropTier: (productId: string, qty: number) => boolean;
};

type UseWebCartQuantityOptions = {
  onAdded?: (productIds: string[]) => void;
  isOneTime?: boolean;
};

/**
 * Extends production's useWebCartQuantity (copied, then changed): with the studio's "Fast add to cart" control on, the
 * 1.5 s wait before sending is 0 for the first add into an empty cart and 300 ms after. Off, it is production's hook. On the mini cart
 * variants the first add no longer opens the cart drawer.
 */
export function useWebCartQuantity({ onAdded, isOneTime = false }: UseWebCartQuantityOptions = {}): UseWebCartQuantityResult {
  const fastAdd = useControl("fastAdd") === "on";
  const variant = useControl("variant");
  const stayClosed = variant === "mini-cart" || variant === "mini-cart-list";
  const lines = useWebCartStore((s) => s.lines);
  const openCart = useWebCartStore((s) => s.openCart);
  const setLines = useWebCartStore((s) => s.setLines);
  const params = useParams();
  const locale = (params.locale as string) ?? "en";
  const t = usePublicTranslations();

  const incrementSyncing = useWebCartStore((s) => s.incrementSyncing);
  const decrementSyncing = useWebCartStore((s) => s.decrementSyncing);

  const [optimisticQty, setOptimisticQty] = useState<Map<string, number>>(new Map());

  // Single shared timer — all pending changes flush together in one request.
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pendingQtyRefs = useRef<Map<string, number>>(new Map());
  // Holds the in-flight flush so the next one waits for it. Without this a second flush reads the
  // store before the first response has landed, decides "add" for a product already being added,
  // and duplicates it — or calls /cart/create twice and orphans the first cart.
  const flushRef = useRef<Promise<void> | null>(null);
  // True while this hook holds a syncingCount increment on the cart's behalf.
  const syncHeldRef = useRef<boolean>(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      // Release the checkout gate taken when the change was queued, or it stays disabled for good.
      if (syncHeldRef.current) {
        syncHeldRef.current = false;
        useWebCartStore.getState().decrementSyncing();
      }
    };
  }, []);

  // Merge server lines with optimistic overrides so buttons respond instantly.
  // Filter by isOneTime so B2B and regular pages don't share quantities for the same product.
  const cartMap = useMemo(() => {
    const map = new Map(
      lines.filter((l) => l.productId && l.isOneTime === isOneTime).map((l) => [l.productId as string, l.quantity])
    );
    for (const [id, qty] of optimisticQty) map.set(id, qty);
    return map;
  }, [lines, optimisticQty, isOneTime]);

  const applyChange = useCallback(
    (productId: string, qty: number) => {
      setOptimisticQty((prev) => new Map(prev).set(productId, qty));
      pendingQtyRefs.current.set(productId, qty);

      // Hold the checkout gate from the moment the change is queued, not from when it is sent.
      // Checkout rebuilds the order from Shopify's own copy of the cart, so a change still sitting
      // in this debounce is simply absent from what the customer pays for.
      if (!syncHeldRef.current) {
        syncHeldRef.current = true;
        incrementSyncing();
      }

      // TODO(lift): fake — the studio's "Fast add to cart" control: the first add into an empty cart is sent at once, later presses wait 300 ms
      const firstAdd = !useWebCartStore.getState().cartId && !timerRef.current && pendingQtyRefs.current.size === 1;
      const delay = !fastAdd ? DEBOUNCE_MS : firstAdd ? 0 : FAST_DEBOUNCE_MS;

      // Reset the shared timer — all changes since the last interaction flush together.
      if (timerRef.current) clearTimeout(timerRef.current);

      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        const previous = flushRef.current;

        const run = (async () => {
          // Serialise: read the store only after any in-flight flush has written its response.
          if (previous) await previous.catch(() => {});

          const pending = new Map(pendingQtyRefs.current);
          pendingQtyRefs.current.clear();

        try {
          if (pending.size === 0) return;
          const { cartId, lines: currentLines } = useWebCartStore.getState();
          const vwoVariations = readVwoVariations();

          const updates: { lineId: string; quantity: number }[] = [];
          const adds: string[] = [];

          for (const [pid, finalQty] of pending) {
            const existingLine = currentLines.find((l) => l.productId === pid && l.isOneTime === isOneTime);
            if (existingLine) {
              updates.push({ lineId: existingLine.id, quantity: finalQty });
            } else if (finalQty > 0) {
              adds.push(pid);
            }
          }

          // Batch-update existing lines in one request
          if (updates.length > 0) {
            const res = await fetch("/api/shopify/cart/lines", {
              method: "PATCH",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ cartId, lines: updates, locale, vwoVariations }),
            });
            if (!res.ok) {
              captureError(new Error(`Cart batch update failed: ${res.status}`), { tags: { hook: "useWebCartQuantity" } });
              useWebCartStore.getState().setCartError(t.error.tryAgainLater);
              return;
            }
            const data = await res.json() as { checkoutUrl: string; lines: CartLine[]; discountCodes?: string[] };
            setLines(data.lines, data.checkoutUrl, data.discountCodes);
          }

          // New products — batch all adds into one request with per-item quantities.
          if (adds.length > 0) {
            const currentCartId = useWebCartStore.getState().cartId;
            const endpoint = currentCartId ? "/api/shopify/cart/lines" : "/api/shopify/cart/create";
            const addLines = adds.map((pid) => ({ productId: pid, quantity: pending.get(pid) ?? 1 }));
            const res = await fetch(endpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ cartId: currentCartId, lines: addLines, isOneTime, locale, vwoVariations }),
            });
            if (!res.ok) {
              captureError(new Error(`Cart batch add failed: ${res.status}`), { tags: { hook: "useWebCartQuantity" } });
              useWebCartStore.getState().setCartError(t.error.tryAgainLater);
              return;
            }
            const data = await res.json() as { cartId: string; checkoutUrl: string; lines: CartLine[]; discountCodes?: string[] };
            if (!data.cartId || !data.checkoutUrl || !data.lines) return;
            if (currentCartId) {
              setLines(data.lines, data.checkoutUrl, data.discountCodes);
            } else {
              openCart({ cartId: data.cartId, checkoutUrl: data.checkoutUrl, lines: data.lines, discountCodes: data.discountCodes });
              // TODO(lift): fake — on the mini cart variants the first meal fills the box without opening the cart drawer
              if (stayClosed) useWebCartStore.getState().closeCart();
            }
            onAdded?.(adds);
          }
        } catch (err) {
          captureError(err instanceof Error ? err : new Error(String(err)), { tags: { hook: "useWebCartQuantity" } });
          useWebCartStore.getState().setCartError(t.error.tryAgainLater);
        } finally {
          // Only release the gate once nothing is queued — a click during the request re-queues,
          // and letting go here would open checkout while that click is still unsent.
          if (pendingQtyRefs.current.size === 0 && syncHeldRef.current) {
            syncHeldRef.current = false;
            decrementSyncing();
          }
          setOptimisticQty((prev) => {
            const next = new Map(prev);
            for (const pid of pending.keys()) {
              // Keep a product the user re-queued while this flush was in flight. Dropping it
              // would fall back to the server quantity this response just wrote, rolling the
              // counter backwards and making the next click recompute from a stale base.
              if (!pendingQtyRefs.current.has(pid)) next.delete(pid);
            }
            return next;
          });
        }
        })();

        flushRef.current = run;
        void run;
      }, delay);
    },
    [fastAdd, stayClosed, openCart, setLines, onAdded, isOneTime, locale, t, incrementSyncing, decrementSyncing],
  );

  // TODO(lift): fake — taking a meal out that would drop the box below a tier asks first, in one dialog on this page (TierDropConfirm), from every place a meal can be taken out
  const tierDropFor = useCallback(
    (productId: string, qty: number) => {
      const current = cartMap.get(productId) ?? 0;
      if (isOneTime || qty >= current) return null;
      const total = [...cartMap.values()].reduce((sum, one) => sum + one, 0);
      const count = total - (current - qty);
      const tier = pickDroppedTier(total, count);
      return tier ? { tier, count } : null;
    },
    [cartMap, isOneTime],
  );

  const willDropTier = useCallback((productId: string, qty: number) => tierDropFor(productId, qty) !== null, [tierDropFor]);

  const onQuantityChange = useCallback(
    (productId: string, qty: number) => {
      const drop = tierDropFor(productId, qty);
      if (!drop) return applyChange(productId, qty);
      const title = useWebCartStore.getState().lines.find((line) => line.productId === productId)?.title ?? "";
      askTierDrop({ title, tier: drop.tier, count: drop.count, confirm: () => applyChange(productId, qty) });
    },
    [tierDropFor, applyChange],
  );

  return { cartMap, onQuantityChange, willDropTier };
}
