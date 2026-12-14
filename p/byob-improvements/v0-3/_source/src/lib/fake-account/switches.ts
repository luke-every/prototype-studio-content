// The customer switches the studio shows beside the prototype (public/studio.json): who the fake customer is. The
// studio sets them as URL parameters on the prototype's first address, and sends each change after that as a message,
// which FakeAccountRuntime writes into the address before drawing the account again. The start page (app/page.tsx) remembers them for the tab with rememberSwitches(), so they
// hold as the person clicks between account pages (whose links carry no parameters) and across a reload of one.
// Opened directly with none, the customer is the default one.

export const STATUSES = ["active", "paused", "cancelled", "none", "payment-failed"] as const;
export const ORDER_STAGES = ["none", "first", "repeat"] as const;
export const NEXT_DELIVERIES = ["soon", "two-days", "on-its-way", "skipped"] as const;

export type Switches = {
  /** The subscription: running, paused by the customer, cancelled in the account, none at all, or its last charge failed. */
  status: (typeof STATUSES)[number];
  /** Orders before the next box: none yet, just the first one, or a fifth or later. */
  orders: (typeof ORDER_STAGES)[number];
  /** The next box: on the first date that can still be changed, charged and coming in two days, with the courier, or skipped a week. */
  delivery: (typeof NEXT_DELIVERIES)[number];
};

/** Today's customer: an active subscriber with a few orders behind them and a box coming in a few days. */
export const DEFAULT_SWITCHES: Switches = { status: "active", orders: "repeat", delivery: "soon" };

const KEY = "fake-account-switches";
const pick = <T extends readonly string[]>(options: T, value: string | null, fallback: T[number]): T[number] =>
  options.find((option) => option === value) ?? fallback;

export function parseSwitches(search: string): Switches {
  const params = new URLSearchParams(search);
  return {
    status: pick(STATUSES, params.get("status"), DEFAULT_SWITCHES.status),
    orders: pick(ORDER_STAGES, params.get("orders"), DEFAULT_SWITCHES.orders),
    delivery: pick(NEXT_DELIVERIES, params.get("delivery"), DEFAULT_SWITCHES.delivery),
  };
}

const hasSwitch = (search: string) => ["status", "orders", "delivery"].some((key) => new URLSearchParams(search).has(key));

/** Called where the studio opens the prototype: what its address says, defaults included, becomes the customer for this tab. */
export function rememberSwitches(search: string): Switches {
  const switches = parseSwitches(search);
  try { sessionStorage.setItem(KEY, JSON.stringify(switches)); } catch { /* storage off: each page reads its own address */ }
  return switches;
}

/** The customer the page is showing: its own address if it names one, else what the start page remembered, else the default. */
export function readSwitches(): Switches {
  if (typeof window === "undefined") return DEFAULT_SWITCHES;
  if (hasSwitch(window.location.search)) return rememberSwitches(window.location.search);
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) return parseSwitches(new URLSearchParams(JSON.parse(saved) as Record<string, string>).toString());
  } catch { /* nothing saved, or not readable */ }
  return DEFAULT_SWITCHES;
}
