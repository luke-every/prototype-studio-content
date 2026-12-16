/** The picture's size while it flies. */
const SIZE = 80;
/** A flight takes longer the further it goes: this long plus 0.7ms a pixel, never under the least or over the most. */
const FLIGHT_BASE_MS = 300;
const FLIGHT_MIN_MS = 400;
const FLIGHT_MAX_MS = 750;
/** How high the picture arcs above the straight line to the box: a third of the way there, between these. */
const ARC_MIN = 24;
const ARC_MAX = 72;
/** How long after a tap an added meal still counts as that tap's: adds reach the cart a moment after the tap. */
const TAP_WINDOW_MS = 1500;
/** How many points the path is sampled at: enough that straight pieces between them read as one smooth curve. */
const STEPS = 30;
/** The share of the flight the pop takes. */
const POP_SHARE = 0.2;

/** Slow start, soft landing. */
const smooth = (x: number) => x * x * (3 - 2 * x);
/** Rises past 1 a little, then settles on it. */
const overshoot = (x: number) => 1 + 2.70158 * (x - 1) ** 3 + 1.70158 * (x - 1) ** 2;

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
/** The box on screen that a picture flies to: the stack on mobile, the rail on desktop. */
const findTarget = () => [...document.querySelectorAll<HTMLElement>("[data-box-target]")].find((el) => el.getClientRects().length > 0);

let lastTap: { x: number; y: number; at: number } | null = null;
/** Remembers where the person last pressed, which is where an added meal's picture flies from. */
export function noteTap(x: number, y: number): void {
  lastTap = { x, y, at: Date.now() };
}
/** Forgets the last press, so nothing flies for it (a press inside the mini cart itself). */
export function forgetTap(): void {
  lastTap = null;
}
/** Where the person pressed within the last moment, or null. */
export function recentTap(): { x: number; y: number; at: number } | null {
  return lastTap && Date.now() - lastTap.at <= TAP_WINDOW_MS ? lastTap : null;
}

/** How long a flight from this point takes: longer the further it goes. */
function flightMs(from: { x: number; y: number }, to: { x: number; y: number }): number {
  return Math.min(FLIGHT_MAX_MS, Math.max(FLIGHT_MIN_MS, FLIGHT_BASE_MS + Math.hypot(to.x - from.x, to.y - from.y) * 0.7));
}
/** The middle of the box on screen, where a flight ends. */
function centreOf(target: HTMLElement): { x: number; y: number } {
  const box = target.getBoundingClientRect();
  return { x: box.left + box.width / 2, y: box.top + box.height / 2 };
}

/**
 * How long a message waits so the flight lands first: what is left of the flight from where the person pressed (it starts at the
 * press, so the time since then is already spent), or nothing when there is no flight (no recent press, no box on screen, or
 * reduced motion).
 */
export function flightDelay(): number {
  const from = recentTap();
  const target = findTarget();
  if (!from || !target || reducedMotion()) return 0;
  return Math.max(0, flightMs(from, centreOf(target)) - (Date.now() - from.at));
}

/**
 * Flies a meal's picture from where it was added (a point on the screen) into the box: it lifts off in an arc, shrinks to the
 * size of the box's stack, and the stack gives a small pop on arrival. The target is whichever element marked `data-box-target`
 * is on screen (the stack on mobile, the rail on desktop, the floating bar on the tier bar on the page variants, or the sticky bar on the top one, while it shows). Does nothing without one, or when reduced motion is asked for.
 * New: nothing in every-website does this.
 */
export function flyMealToBox(imageUrl: string, from: { x: number; y: number }): void {
  if (reducedMotion()) return;
  const target = findTarget();
  if (!target) return;
  const { x: toX, y: toY } = centreOf(target);
  const duration = flightMs(from, { x: toX, y: toY });
  const arc = Math.min(ARC_MAX, Math.max(ARC_MIN, Math.hypot(toX - from.x, toY - from.y) / 3));
  // The stack is 48px; the rail is a whole card, so the picture only shrinks a little there
  const kind = target.dataset.boxTarget;
  // The floating or sticky bar is a strip: the picture shrinks to about 32px, lands in its middle and melts into it
  const endScale = kind === "stack" ? 48 / SIZE : kind === "bar" ? 32 / SIZE : 0.75;

  const picture = document.createElement("img");
  picture.src = imageUrl;
  picture.alt = "";
  picture.setAttribute("aria-hidden", "true");
  Object.assign(picture.style, {
    position: "fixed",
    left: "0",
    top: "0",
    width: `${SIZE}px`,
    height: `${SIZE}px`,
    objectFit: "cover",
    borderRadius: "50%",
    border: "2px solid white",
    boxShadow: "0 12px 24px -8px rgba(55, 45, 39, 0.4)",
    pointerEvents: "none",
    zIndex: "200",
    willChange: "transform, opacity",
  });
  document.body.appendChild(picture);

  // One path, one animation: a curve from where it was added to the box, sampled so the pop (a scale that overshoots) and the
  // drift (a slow start along an arc that peaks `arc` above the line) are the same continuous motion, with no stop between them
  const peakY = Math.min(from.y, toY) - arc;
  const controlX = (from.x + toX) / 2;
  const controlY = 2 * peakY - (from.y + toY) / 2;
  const frames: Keyframe[] = Array.from({ length: STEPS + 1 }, (_, n) => {
    const t = n / STEPS;
    const u = smooth(t);
    const x = (1 - u) ** 2 * from.x + 2 * (1 - u) * u * controlX + u ** 2 * toX;
    const y = (1 - u) ** 2 * from.y + 2 * (1 - u) * u * controlY + u ** 2 * toY;
    const pop = 0.3 + 0.7 * overshoot(Math.min(1, t / POP_SHARE));
    const shrink = 1 + (endScale - 1) * smooth(Math.min(1, Math.max(0, (t - 0.35) / 0.65)));
    return { transform: `translate(${x - SIZE / 2}px, ${y - SIZE / 2}px) scale(${pop * shrink})`, opacity: Math.min(1, t / 0.08) * (kind === "bar" ? 1 - smooth(Math.min(1, Math.max(0, (t - 0.8) / 0.2))) : 1), offset: t };
  });
  const flight = picture.animate(frames, { duration, easing: "linear" });
  flight.onfinish = () => {
    picture.remove();
    if (kind === "stack") target.animate([{ transform: "scale(1)" }, { transform: "scale(1.15)" }, { transform: "scale(1)" }], { duration: 300, easing: "ease-out" });
    if (kind === "bar") target.animate([{ transform: "scale(1)" }, { transform: "scale(1.03)" }, { transform: "scale(1)" }], { duration: 300, easing: "ease-out" });
  };
}
