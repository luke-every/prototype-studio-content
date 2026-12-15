import { DeliveryTruckIcon, TagIcon } from "@/components/icons";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { TIERS, type NudgeState, type TierState } from "@/lib/byob-tiers";

type Props = {
  state: TierState | NudgeState;
  /** Whether the message is up: its rows rise one after the other, bottom first, on opening, and drop together on closing. */
  open: boolean;
};

/** How long after the row below it each row starts to rise. */
const STAGGER_MS = 120;

const ROW = "flex items-center gap-3 rounded-2xl p-3";
const ICON = "flex size-8 shrink-0 items-center justify-center rounded-lg bg-savings-green text-white";

/**
 * The message raised above the mini cart when a tier is reached: one slim green row per thing unlocked, each an icon and a
 * line of text. No close button anywhere: it leaves on its own after a few seconds. The discount first, then free shipping when the first tier brings it (later tiers already had it).
 * New: nothing in every-website does this. Lighter than the toast's TierCard, which is a celebration.
 */
export function MiniCartMessage({ state, open }: Props) {
  if (state.kind !== "unlocked" && state.kind !== "max" && state.kind !== "nudge") return null;
  // Row by row, upwards: the lowest row comes first and each one above waits its turn when opening (a keyframe animation, since the rows mount already open and a transition would have nothing to run from), none waits when closing, when every row falls 16px as it fades
  const rise = (fromBottom: number, tone: string) => ({
    className: `${ROW} ${tone} ${open ? "animate-message-rise" : "animate-message-fall opacity-0"}`,
    style: { animationDelay: open ? `${fromBottom * STAGGER_MS}ms` : "0ms" },
  });
  // The nudge is neutral, not green: green is for what the box has already earned
  if (state.kind === "nudge") {
    return (
      <div {...rise(0, "bg-light-brown")}>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white text-dark">
          <DeliveryTruckIcon />
        </span>
        <p className="text-sm font-medium text-dark">{fillCopy(COPY.miniCart.nudge, { count: state.remaining })}</p>
      </div>
    );
  }
  const title = fillCopy(state.kind === "max" ? COPY.boxToast.maxTitle : COPY.boxToast.unlocked, { percent: state.tier.percent });
  const shipping = state.kind === "unlocked" && state.tier.freeShipping && state.tier.meals === TIERS[0].meals;
  return (
    <div className="flex flex-col gap-2">
      <div {...rise(shipping ? 1 : 0, "bg-pastel-green")}>
        <span className={ICON}>
          <TagIcon size={16} />
        </span>
        <p className="text-sm font-medium text-dark">{title}</p>
      </div>
      {shipping ? (
        <div {...rise(0, "bg-pastel-green")}>
          <span className={ICON}>
            <DeliveryTruckIcon />
          </span>
          <p className="text-sm font-medium text-dark">{COPY.miniCart.shippingUnlocked}</p>
        </div>
      ) : null}
    </div>
  );
}
