import Image from "next/image";
import { MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";

type Props = {
  title: string;
  imageUrl: string | null;
  quantity: number;
  /** Left out for the studio's sample row, whose controls do nothing. */
  onLess?: () => void;
  onMore?: () => void;
};

const ROUND = "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-dark transition-colors hover:bg-dark/6 disabled:cursor-default disabled:opacity-40";

/**
 * One meal in the expanded mini cart: its picture, its name, and on the far right the portions (bin or minus, the count, plus).
 * New: nothing in every-website does this. The control is the meal modal bar's, smaller.
 */
export function MiniCartRow({ title, imageUrl, quantity, onLess, onMore }: Props) {
  return (
    <li className="flex items-center gap-3 py-2">
      <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-light-grey">{imageUrl ? <Image src={imageUrl} alt="" fill sizes="56px" className="object-cover" /> : null}</div>
      <p className="min-w-0 flex-1 truncate text-sm font-medium text-dark">{title}</p>
      <div className="flex shrink-0 items-center rounded-full bg-light-brown">
        <button type="button" disabled={!onLess} aria-label={quantity > 1 ? COPY.boxMeal.fewer : COPY.boxMeal.remove} onClick={onLess} className={ROUND}>
          {quantity > 1 ? <MinusIcon /> : <TrashIcon />}
        </button>
        <span className="min-w-5 text-center text-sm text-dark" aria-live="polite" aria-label={fillCopy(COPY.boxMeal.portions, { count: quantity })}>
          {quantity}
        </span>
        <button type="button" disabled={!onMore} aria-label={COPY.boxMeal.more} onClick={onMore} className={ROUND}>
          <PlusIcon size={12} />
        </button>
      </div>
    </li>
  );
}
