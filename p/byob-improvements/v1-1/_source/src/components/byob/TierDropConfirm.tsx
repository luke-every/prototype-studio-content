"use client";

import { useControl } from "@/lib/studio-controls";
import { clearTierDrop, useTierDrop } from "@/lib/tierDrop";
import { RemoveSheet } from "./RemoveSheet";

/**
 * The one confirm dialog for taking a meal out of the box when that would drop it below a tier, whichever variant or place the
 * removal came from (the page's stepper, the mini cart, the meal modal). Shows the tier bar with the box as it would be, except on
 * the sticky card, which is already showing it. Mounted once on the page.
 * New: nothing in every-website does this. Extends RemoveSheet.
 */
export function TierDropConfirm() {
  const drop = useTierDrop();
  const showBar = useControl("variant") !== "card";
  if (!drop) return null;
  return (
    <RemoveSheet
      title={drop.title}
      drop={{ tier: drop.tier, count: drop.count, showBar }}
      onConfirm={() => {
        drop.confirm();
        clearTierDrop();
      }}
      onCancel={clearTierDrop}
    />
  );
}
