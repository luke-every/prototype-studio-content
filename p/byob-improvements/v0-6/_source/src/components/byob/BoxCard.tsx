"use client";

import { TagIcon } from "@/components/icons";
import { useWebCartStore } from "@/store/useWebCartStore";
import { FIXED_COUNTS } from "@/lib/byob-tiers";
import { useControl } from "@/lib/studio-controls";
import { TierBarCard } from "./TierBarCard";
import { useBoxCount } from "./useBoxCount";
import { useTierCelebration } from "./useTierCelebration";
import { useTierHeading } from "./useTierHeading";

/**
 * An always-on card floating at the bottom: the tier bar, with every marker saying its discount. Within three meals of the next
 * tier a centred line appears above it saying what is left, and the card grows to make room; further away, it is just the bar.
 * Reaching a tier turns the card green for three seconds, with a pop and a green outline that radiates out once, as the sticky
 * ring's does, and the line becomes "10% discount unlocked" under a big icon; then it goes back to normal.
 * New: nothing in every-website does this.
 */
export function BoxCard() {
  const variant = useControl("variant");
  const held = FIXED_COUNTS[useControl("toastState")] !== undefined;
  const count = useBoxCount();
  const drawerOpen = useWebCartStore((s) => s.isOpen);
  const { green, percent, burstId } = useTierCelebration(count, held);

  const { shown, open } = useTierHeading(count, green, percent);
  if (variant !== "card") return null;

  return (
    <div className={`pointer-events-none fixed inset-x-0 bottom-2 z-40 flex justify-center px-2 transition-opacity duration-300 motion-reduce:transition-none ${drawerOpen ? "opacity-0" : "opacity-100"}`}>
      <div role="status" className="pointer-events-auto relative w-full max-w-104">
        {burstId !== null ? <span key={burstId} aria-hidden className="animate-card-burst pointer-events-none absolute inset-0 rounded-2xl" /> : null}
        <TierBarCard count={count} title={shown.text} showTitle={open} icon={shown.celebrating ? <CelebrationIcon /> : undefined} rewards="discount" padding="tight" tone={green ? "green" : "white"} className="shadow-xl" />
      </div>
    </div>
  );
}

/** The big icon over the celebration line: a tag, tilted unless `tilted` is false, in the savings green (or orange, on a dark card). It pops in a beat after the card does. */
export function CelebrationIcon({ tone = "green", tilted = true }: { tone?: "green" | "orange"; tilted?: boolean }) {
  return (
    <span className={`animate-ring-pop flex size-16 ${tilted ? "-rotate-6" : ""} items-center justify-center rounded-2xl ${tone === "orange" ? "bg-signal-orange" : "bg-savings-green"} text-white [animation-delay:150ms]`}>
      <TagIcon size={32} />
    </span>
  );
}
