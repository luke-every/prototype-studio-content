"use client";

import { useEffect, useState, useSyncExternalStore, type CSSProperties } from "react";
import Home from "../page";
import { ScreenProviders } from "../screen-providers";
import { ScreenScopeContext } from "@/lib/screen-scope";

/**
 * Every screen of this prototype drawn live on one page, by one running app, for Prototype Studio's canvas. The studio says which screens (each one
 * the page with its controls set, as a query) and where; each is a box of its own width, a container, so its breakpoints answer to that width
 * (see globals.css), and what is fixed in it is placed against it. When asked, a screen is read into a copy (`studio:snapshot:ask`) by the
 * studio's reader, and the studio draws the copy itself. Opened on its own, the page shows its first screen at a phone's width and a desktop's.
 */
type Placed = { id: string; x: number; y: number; width: number; height: number; search: string };
type Reader = (box: Element, options?: { components?: string[] | null }) => Promise<unknown>;

/** Each screen's settling is begun as it appears, so all of them settle side by side and the first read isn't waiting on the last. */
const settling = new Map<string, Promise<void>>();

/** A screen is settled when it has its content, nothing in it has changed for a moment, and nothing that will end is still moving; or after `most` ms, whatever it is doing. */
function settled(box: Element, most = 8000) {
  return new Promise<void>((resolve) => {
    const started = performance.now();
    let last = started;
    const watch = new MutationObserver(() => (last = performance.now()));
    watch.observe(box, { subtree: true, childList: true, attributes: true, characterData: true });
    const check = () => {
      const now = performance.now();
      const built = box.querySelectorAll("*").length > 40;
      const moving = box.getAnimations({ subtree: true }).some((one) => one.playState === "running" && one.effect?.getComputedTiming().iterations !== Infinity);
      if ((built && !moving && now - last > 500) || now - started > most) {
        watch.disconnect();
        resolve();
      } else window.setTimeout(check, 100);
    };
    check();
  });
}

/** One screen: the page with its own query, in a box of its own size. */
function Screen({ id, search, width, height }: { id: string; search: string; width: number; height: number }) {
  const [box, setBox] = useState<HTMLElement | null>(null);
  useEffect(() => {
    if (box) settling.set(id, settled(box));
  }, [box, id]);
  return (
    <div
      ref={setBox}
      data-studio-screen={id}
      style={{ width, height, "--dvh": `${height / 100}px` } as CSSProperties}
      // A container, so its breakpoints follow its width; `contain: layout` makes it, not the window, what a fixed bar inside it is placed against.
      className="relative overflow-hidden bg-white [container-type:inline-size] [contain:layout]"
    >
      <ScreenScopeContext.Provider value={{ search }}>
        <ScreenProviders>
          <Home />
        </ScreenProviders>
      </ScreenScopeContext.Provider>
    </div>
  );
}

function StudioWorld() {
  const [placed, setPlaced] = useState<Placed[]>([]);
  useEffect(() => {
    document.documentElement.style.background = "transparent";
    document.body.style.background = "transparent";
    document.documentElement.style.overflow = "hidden";
    let loading: Promise<void> | null = null;
    const reader = () => {
      loading ??= new Promise<void>((resolve, reject) => {
        const tag = document.createElement("script");
        tag.src = new URLSearchParams(window.location.search).get("snapshot") ?? "";
        tag.onload = () => resolve();
        tag.onerror = () => reject(new Error("Couldn't load the studio's reader."));
        document.head.appendChild(tag);
      });
      return loading;
    };
    const onMessage = async (event: MessageEvent) => {
      if (event.source !== window.parent) return;
      if (event.data?.type === "studio:screens") setPlaced(event.data.screens as Placed[]);
      if (event.data?.type !== "studio:snapshot:ask") return;
      const id = String(event.data.id);
      try {
        await reader();
        await document.fonts.ready;
        const box = document.querySelector(`[data-studio-screen="${CSS.escape(id)}"]`);
        const read = (window as unknown as { __studioSnapshot?: Reader }).__studioSnapshot;
        if (!box || !read) throw new Error("Not there.");
        await (settling.get(id) ?? settled(box));
        window.parent.postMessage({ type: "studio:snapshot:done", id, snapshot: await read(box, { components: Array.isArray(event.data.components) ? (event.data.components as string[]) : null }) }, "*");
      } catch (error) {
        window.parent.postMessage({ type: "studio:snapshot:done", id, error: error instanceof Error ? error.message : "Couldn't read." }, "*");
      }
    };
    window.addEventListener("message", onMessage);
    window.parent.postMessage({ type: "studio:screens:ready" }, "*");
    return () => window.removeEventListener("message", onMessage);
  }, []);
  return (
    <div className="pointer-events-none relative h-full w-full select-none">
      {placed.map((one) => (
        // Where it is laid out is the wrapper's: the box that is read has no place of its own, so its copy has none to carry along.
        <div key={one.id} className="absolute" style={{ left: one.x, top: one.y, width: one.width, height: one.height }}>
          <Screen id={one.id} search={one.search} width={one.width} height={one.height} />
        </div>
      ))}
    </div>
  );
}

const WIDTHS = [
  { name: "Phone", width: 390, height: 844 },
  { name: "Desktop", width: 1440, height: 900 },
];

export default function ScreensPage() {
  const studio = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).has("studio"),
    () => null,
  );
  if (studio === null) return null;
  if (studio) return <StudioWorld />;
  return (
    <main className="flex min-h-dvh flex-wrap items-start gap-10 bg-[#ececec] p-10">
      {WIDTHS.map((one) => (
        <figure key={one.name} className="m-0 shrink-0">
          <Screen id={one.name} search="" width={one.width} height={one.height} />
          <figcaption className="mt-2 text-[13px] text-black/60">
            {one.name} · {one.width}
          </figcaption>
        </figure>
      ))}
    </main>
  );
}
