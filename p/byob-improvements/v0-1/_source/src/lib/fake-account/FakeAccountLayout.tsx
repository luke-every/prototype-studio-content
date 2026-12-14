"use client";
// Production's account layout, handed the customer's subscription as it is drawn, as production's server hands it over,
// so it starts with it and shows no loading state: not when the account opens, not when the studio changes the customer
// or the language. The subscription is worked out in the browser (its dates are from today), so this is a client part.
import { useState, type ComponentProps } from "react";
import { AccountLayoutClient } from "@/app/[locale]/(account)/AccountLayoutClient";
import type { InitialSubscription } from "@/hooks/useSubscription";
import { subscriptionNow } from "./api";

export function FakeAccountLayout(props: Omit<ComponentProps<typeof AccountLayoutClient>, "initialSubscription">) {
  const [subscription] = useState(() => subscriptionNow() as InitialSubscription);
  return <AccountLayoutClient {...props} initialSubscription={subscription} />;
}
