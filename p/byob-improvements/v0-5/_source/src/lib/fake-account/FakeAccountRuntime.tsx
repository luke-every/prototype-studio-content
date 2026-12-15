"use client";
// Installs the stand-in API as soon as this module loads in the browser, before any account hook's effect asks for
// data, and renders the toaster production's root layout renders (the account's actions confirm with sonner toasts).
//
// It also takes the studio's changes as the account shows, with no reload: a switch (`studio:controls`) becomes the
// customer, and the account is drawn again for them out of sight, taking the old one's place once its data is in, scrolled where it was; the language (the studio's dropdown, see
// studio-lang.ts) moves to the same page under the new one (/de/account/…), as the site's own language menu does.
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Toaster } from "sonner";
import { redrawPage, whenRedrawn } from "@/lib/studio-client-only";
import { onLanguageChange } from "@/lib/studio-lang";
import { installFakeAccountApi, settled } from "./api";
import { readSwitches } from "./switches";

installFakeAccountApi();
// The account drawn for a new customer is shown once its requests have been answered, so it never shows half loaded.
whenRedrawn(settled);

const SWITCHES = ["status", "orders", "delivery"];

if (typeof window !== "undefined" && window.parent !== window) {
  window.addEventListener("message", (event) => {
    if (event.source !== window.parent || event.data?.type !== "studio:controls") return;
    const before = JSON.stringify(readSwitches());
    const at = new URL(window.location.href);
    SWITCHES.forEach((key) => at.searchParams.delete(key));
    for (const [key, value] of Object.entries((event.data.params ?? {}) as Record<string, string>)) {
      if (SWITCHES.includes(key)) at.searchParams.set(key, String(value));
    }
    // The address says who the customer is (a reload, a link), and readSwitches remembers it for the tab.
    window.history.replaceState(window.history.state, "", at);
    if (JSON.stringify(readSwitches()) !== before) redrawPage();
  });
  // "*": a dev server runs on its own port, so the studio is not on this origin; the message carries nothing.
  window.parent.postMessage({ type: "studio:ready" }, "*");
}

export function FakeAccountRuntime() {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    onLanguageChange((next) => router.replace(`${pathname.replace(/^\/[a-z]{2}(?=\/|$)/, `/${next}`)}${window.location.search}`, { scroll: false }));
    return () => onLanguageChange(null);
  }, [router, pathname]);
  return <Toaster position="top-right" richColors />;
}
