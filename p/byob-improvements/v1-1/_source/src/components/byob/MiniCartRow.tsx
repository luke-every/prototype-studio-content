import Image from "next/image";
import { MinusIcon, PlusIcon, TrashIcon } from "@/components/icons";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";

type Props = {
  title: string;
  imageUrl: string | null;
  /** One portion's regular price; the discounted price is shown beside it, struck through, when the box has a discount. */
  regularPrice?: number | null;
  /** The box's current discount, in percent. */
  percent?: number;
  quantity: number;
  /** Left out for the studio's sample row, whose controls do nothing. */
  onLess?: () => void;
  onMore?: () => void;
  /** True while the row asks whether to take the meal out: Cancel and Remove take over the row. */
  confirming?: boolean;
  onConfirm?: () => void;
  onCancel?: () => void;
  /** True once the meal is out of the box: the row folds shut and fades, so the rows below move up. */
  leaving?: boolean;
  /** Set for a meal just added: the row unfolds and fades in, after this many milliseconds (the picture's flight). Left out, it is just there. */
  enterDelay?: number;
};

const CHOICE = "flex h-10 flex-1 cursor-pointer items-center justify-center rounded-full px-4 text-xs font-medium tracking-[1.8px] uppercase";
const ROUND = "flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-dark transition-colors hover:bg-dark/6 disabled:cursor-default disabled:opacity-40";

/**
 * One meal in the expanded mini cart: its picture, its name, and on the far right the portions (bin or minus, the count, plus). When
 * `confirming`, Cancel and Remove slide in over the whole row, so the question is answered where it was asked.
 * New: nothing in every-website does this. The control is the meal modal bar's, smaller.
 */
const euro = (amount: number) => new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(amount);

export function MiniCartRow({ title, imageUrl, regularPrice = null, percent = 0, quantity, onLess, onMore, confirming = false, onConfirm, onCancel, leaving = false, enterDelay }: Props) {
  return (
    <li inert={leaving} style={enterDelay !== undefined ? { animationDelay: `${enterDelay}ms` } : undefined} className={`${enterDelay !== undefined ? "animate-row-in" : ""} grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${leaving ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100"}`}>
    {/* The padding is on the inner row: padding on the folding box would stop it short of zero and the row would jump out at the end */}
    <div className="min-h-0 overflow-hidden">
    <div className="relative flex items-center gap-3 py-2">
      {/* The row's own content steps back while the question is asked */}
      <div inert={confirming} className={`flex min-w-0 flex-1 items-center gap-3 transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${confirming ? "-translate-x-3 opacity-0" : "translate-x-0 opacity-100"}`}>
      <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-light-grey">{imageUrl ? <Image src={imageUrl} alt="" fill sizes="56px" className="object-cover" /> : null}</div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-dark">{title}</p>
        {regularPrice ? (
          <p className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5 text-xs text-dark">
            <span className="font-medium">{euro(regularPrice * (1 - percent / 100))}</span>
            {percent > 0 ? <s className="text-dark/60">{euro(regularPrice)}</s> : null}
          </p>
        ) : null}
      </div>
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
      </div>
      <div inert={!confirming} className={`absolute inset-0 flex items-center gap-2 bg-white transition-[opacity,translate] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none ${confirming ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-3 opacity-0"}`}>
        <button type="button" onClick={onCancel} className={`${CHOICE} border border-dark bg-white text-dark`}>
          {COPY.boxMeal.confirmKeep}
        </button>
        <button type="button" onClick={onConfirm} className={`${CHOICE} bg-chilli-red text-white`}>
          {COPY.boxMeal.confirmRemove}
          <span className="sr-only"> {title}</span>
        </button>
      </div>
    </div>
    </div>
    </li>
  );
}
