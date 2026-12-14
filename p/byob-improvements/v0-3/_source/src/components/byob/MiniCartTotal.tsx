import { useWebCartStore } from "@/store/useWebCartStore";
import { formatPrice } from "@/lib/format";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import type { Tier } from "@/lib/byob-tiers";

// TODO(lift): sample data — the studio's fixed box sizes have no cart, so each meal costs this much
const SAMPLE_UNIT_PRICE = 9.49;

type Props = {
  count: number;
  /** The tier the box has reached (none before the first): its percent comes off the box. */
  current: Tier | undefined;
  /** The studio holds the box at a fixed size with no cart lines. */
  held: boolean;
};

/**
 * The row above "go to cart" in the expanded mini cart: "Total Price" on the left; on the right, "Saving …" in green text once a discount applies, beside
 * the box's price after the discount.
 * New: nothing in every-website does this.
 */
export function MiniCartTotal({ count, current, held }: Props) {
  const lines = useWebCartStore((s) => s.lines);
  // TODO(lift): fake discount math — production prices the box (and its tier discount) in Shopify; here the tier's percent comes off the lines' retail price
  const retail = held ? count * SAMPLE_UNIT_PRICE : lines.reduce((sum, line) => sum + Number(line.unitPrice) * line.quantity, 0);
  const saved = retail * ((current?.percent ?? 0) / 100);
  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-base leading-none font-medium text-dark">{COPY.miniCart.totalPrice}</p>
      <div className="flex min-w-0 items-center gap-2">
        {saved > 0 ? <p className="text-sm leading-none whitespace-nowrap text-savings-green">{fillCopy(COPY.miniCart.youSave, { amount: formatPrice(saved, "EUR") })}</p> : null}
        <p aria-live="polite" className="shrink-0 text-xl leading-none font-medium text-dark">{formatPrice(retail - saved, "EUR")}</p>
      </div>
    </div>
  );
}
