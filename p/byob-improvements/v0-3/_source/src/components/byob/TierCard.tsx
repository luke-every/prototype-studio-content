import { type TierState } from "@/lib/byob-tiers";
import { TierBarCard } from "./TierBarCard";
import { toProgressLine } from "./toProgressLine";

type Props = {
  state: TierState;
  count: number;
};

/**
 * The card above the added meal in the box toast: the tier bar with the statement of what the box earns next. Reaching a tier is MiniCartMessage's job.
 * New: nothing in every-website does this.
 */
export function TierCard({ state, count }: Props) {
  if (state.kind !== "start" && state.kind !== "progress") return null;
  return <TierBarCard count={count} title={toProgressLine(state)} />;
}
