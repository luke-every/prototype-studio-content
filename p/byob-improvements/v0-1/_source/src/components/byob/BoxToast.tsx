"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { CloseIcon } from "@/components/icons";
import { useWebCartStore } from "@/store/useWebCartStore";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { pickTierState } from "@/lib/byob-tiers";
import { useControl } from "@/lib/studio-controls";
import { MiniCartMessage } from "./MiniCartMessage";
import { TierCard } from "./TierCard";

type Added = { removed?: boolean; count: number; previous: number; title: string; imageUrl: string | null };
type Shown = Added & { open: boolean };

/** How long the toast stays up after the last meal is added. */
const STAY_MS = 6000;

// TODO(lift): fake sample meal and box sizes for the studio's fixed states
const FIXED: Record<string, Added> = {
  start: { count: 7, previous: 6, title: COPY.boxToast.sampleMeal, imageUrl: COPY.images.sampleMeal },
  tier10: { count: 10, previous: 9, title: COPY.boxToast.sampleMeal, imageUrl: COPY.images.sampleMeal },
  progress: { count: 12, previous: 11, title: COPY.boxToast.sampleMeal, imageUrl: COPY.images.sampleMeal },
  tier15: { count: 15, previous: 14, title: COPY.boxToast.sampleMeal, imageUrl: COPY.images.sampleMeal },
  max: { count: 27, previous: 26, title: COPY.boxToast.sampleMeal, imageUrl: COPY.images.sampleMeal },
};

/**
 * Watches the cart for a meal being added and says what happened: the meal, then what the box earns next. Slides up from the
 * bottom, stays a few seconds, and is replaced in place by the next add.
 * New: nothing in every-website does this. Reads production's cart store; production's add buttons are untouched.
 */
export function BoxToast() {
  const variant = useControl("variant");
  const fixed = FIXED[useControl("toastState")];
  const [shown, setShown] = useState<Shown | null>(null);
  const lines = useWebCartStore((s) => s.lines);
  const drawerOpen = useWebCartStore((s) => s.isOpen);
  const before = useRef<{ count: number; byId: Map<string, { quantity: number; title: string; imageUrl: string | null }> } | null>(null);

  // A meal was added or removed when the box has more or fewer meals than the last time the cart changed, and a line changed.
  useEffect(() => {
    const byId = new Map(lines.map((line) => [line.id, { quantity: line.quantity, title: line.title, imageUrl: line.imageUrl }]));
    const count = lines.reduce((sum, line) => sum + line.quantity, 0);
    const last = before.current;
    before.current = { count, byId };
    // The cart arriving from storage when the page loads is not an add, and nor is the first meal (the drawer opens for it).
    if (!last || last.count === 0 || count === last.count) return;
    if (count > last.count) {
      const line = [...lines].reverse().find((one) => one.quantity > (last.byId.get(one.id)?.quantity ?? 0));
      if (line) setShown({ count, previous: last.count, title: line.title, imageUrl: line.imageUrl, open: true });
      return;
    }
    // A removed line is gone from the cart, so its name and picture come from the cart as it was.
    const gone = [...last.byId].reverse().find(([id, one]) => one.quantity > (byId.get(id)?.quantity ?? 0));
    if (gone) setShown({ removed: true, count, previous: last.count, title: gone[1].title, imageUrl: gone[1].imageUrl, open: true });
  }, [lines]);

  useEffect(() => {
    if (!shown?.open || fixed) return;
    const timer = window.setTimeout(() => setShown((now) => (now ? { ...now, open: false } : now)), STAY_MS);
    return () => window.clearTimeout(timer);
  }, [shown, fixed]);

  if (variant !== "toast") return null;
  const content = fixed ?? shown;
  const open = Boolean(fixed) || (Boolean(shown?.open) && !drawerOpen);
  const tier = content ? pickTierState(content.count, content.previous) : null;
  const close = () => setShown((now) => (now ? { ...now, open: false } : now));

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div
        role="status"
        inert={!open}
        className={`pointer-events-auto flex w-full max-w-100 flex-col gap-2 transition-[opacity,translate] duration-300 ease-out motion-reduce:transition-none ${open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
      >
        {content ? (
          <>
            {tier && (tier.kind === "unlocked" || tier.kind === "max") ? <MiniCartMessage state={tier} open={open} /> : null}
            {tier ? <TierCard state={tier} count={content.count} /> : null}
            <div className="rounded-2xl border border-dark/10 bg-white p-2 shadow-xl">
            <div className="flex items-center gap-3 p-2">
              <div className="relative size-10 shrink-0 overflow-hidden rounded-lg bg-light-grey">
                {content.imageUrl ? <Image src={content.imageUrl} alt="" fill sizes="40px" className="object-cover" /> : null}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs text-light-text">
                  {content.removed ? COPY.boxToast.removed : COPY.boxToast.added} · {fillCopy(COPY.boxToast.boxCount, { count: content.count })}
                </p>
                <p className="truncate text-sm font-medium text-dark">{content.title}</p>
              </div>
              <button
                type="button"
                aria-label={COPY.boxToast.dismiss}
                onClick={close}
                className="flex size-8 shrink-0 items-center justify-center rounded-full text-dark transition-colors hover:bg-light-grey"
              >
                <CloseIcon size={16} />
              </button>
            </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
