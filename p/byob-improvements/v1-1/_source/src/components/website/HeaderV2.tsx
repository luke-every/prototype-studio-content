"use client";

import { useEffect, useState, useRef } from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { HeaderBar, type HeaderCustomer } from "@/components/website/HeaderBar";
import { GlobalPromoOfferBar } from "@/components/website/homepage/GlobalPromoOfferBar";
import { selectPromoBar } from "@/components/website/selectPromoBar";
import { useHeaderReveals, useHeaderScrolls } from "@/lib/scrollsHeaderAway";
import { useHeaderTone } from "@/hooks/useHeaderTone";
import { useLocalePath } from "@/hooks/useLocalePath";
import { isLocale, DEFAULT_LOCALE, type Locale } from "@/lib/locale";
import { filterVisibleNavItems, isStoryAtPathname } from "@/lib/storyblok/utils";

import type { SbHeaderV2, SbNavItem } from "@/lib/storyblok/types";
import type { SbResolvedLink } from "@/lib/storyblok/fetch";
import type { Market } from "@/lib/market";

const MobileNavDrawer = dynamic(
  () => import("@/components/website/MobileNavDrawer").then((m) => ({ default: m.MobileNavDrawer })),
  { ssr: false },
);

const CartDrawerV2 = dynamic(
  () => import("@/components/website/cart-v2/CartDrawerV2").then((m) => ({ default: m.CartDrawerV2 })),
  { ssr: false },
);

const SwapWatcher = dynamic(
  () => import("@/components/website/cart-v2/SwapWatcher").then((m) => ({ default: m.SwapWatcher })),
  { ssr: false },
);

/**
 * The bar over a page's dark strip (see useHeaderTone): see-through while the strip is under it, frosted
 * white once past. Read from the strip's data-header-overlay, so it is right from the first paint.
 */
const OVER_DARK_STRIP =
  "[body:has([data-header-overlay=light])_&]:border-transparent [body:has([data-header-overlay=light])_&]:bg-transparent [body:has([data-header-overlay=dark])_&]:bg-white/72 [body:has([data-header-overlay=dark])_&]:backdrop-blur-[16px]";

type Props = {
  blok: SbHeaderV2;
  market: Market;
  locale?: string;
  marketDefaultLocale?: Locale;
  customer?: HeaderCustomer | null;
  links?: Record<string, SbResolvedLink>;
};

/**
 * Extends production's HeaderV2 (copied, one class changed): on the "Sticky card, header scrolls away" variant the
 * site header is `relative` instead of `sticky top-0`, so it leaves with the page.
 */
export function Header({ blok, locale: localeProp, market, marketDefaultLocale: marketDefaultLocaleProp, customer, links = {} }: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const p = useLocalePath();
  const pathname = usePathname();

  const locale: Locale = isLocale(localeProp ?? "") ? (localeProp as Locale) : DEFAULT_LOCALE;
  const marketDefaultLocale: Locale = isLocale(marketDefaultLocaleProp ?? "") ? (marketDefaultLocaleProp as Locale) : DEFAULT_LOCALE;

  const navItems: SbNavItem[] = filterVisibleNavItems(blok.nav ?? [], market);

  const loginLabel = blok.login_label ?? "Login";

  // Two independent page lists, both matched with isStoryAtPathname (which handles the locale
  // prefix and the home story rendering at two URLs: the site root and its literal "/home-page"
  // slug, e.g. Storyblok's own preview URL):
  // - affected_pages: the header floats over the hero (no reserved space, scrolls away with the
  //   page) there, and stays pinned to the viewport everywhere else.
  // - each banner's own `pages`: which promo bar shows, on any page (PLA-1232).
  const isCurrentPage = (fullSlug: string) => isStoryAtPathname(fullSlug, p, pathname);
  const affectedPages = blok.affected_pages ?? [];
  const isAffectedPage = affectedPages.some((page) => isCurrentPage(page.full_slug));
  const banner = selectPromoBar(blok.banner, isCurrentPage);

  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const scrollsAway = useHeaderScrolls();
  const reveals = useHeaderReveals();
  // A page with a dark strip under the header (the quiz results' discount bar) lays the header over it,
  // white while the strip is under it and frosted white past it, as on the V1 quiz results. The space
  // and the transparent bar come from CSS (the strip's data-header-overlay), so the first paint is right;
  // the logo and icons turn white once the strip reports its tone.
  const pageTone = useHeaderTone();
  const overlayTone = isAffectedPage ? null : pageTone;

  const promoBarRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = promoBarRef.current;
    const whole = headerRef.current;
    const root = document.documentElement;
    if (!el || !whole || typeof ResizeObserver === "undefined") return;
    const publish = () => {
      // Both are zero when the header is in flow: it already takes its own space there (promo bar
      // included), so a page that compensates for it would end up spaced twice.
      const promoBar = isAffectedPage ? Math.round(el.getBoundingClientRect().height) : 0;
      root.style.setProperty("--promo-bar-h", `${promoBar}px`);
      const overlay = isAffectedPage ? Math.round(whole.getBoundingClientRect().height) : 0;
      root.style.setProperty("--header-overlay-h", `${overlay}px`);
    };
    publish();
    const observer = new ResizeObserver(publish);
    observer.observe(el);
    observer.observe(whole);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--promo-bar-h");
      root.style.removeProperty("--header-overlay-h");
    };
  }, [banner, isAffectedPage]);

  // Scrolled up, the header comes back in step with the scroll: how much of it is showing (0 to its own height) goes up by what was scrolled and down by what
  // is scrolled back, and is published as --header-reveal, which the header's sticky offset and what sticks under it (the category bar, the rail) are built on.
  // Written straight to the page, not through state, so nothing is drawn again for it.
  useEffect(() => {
    const whole = headerRef.current;
    if (!reveals || !whole || isAffectedPage) return;
    const root = document.documentElement;
    let height = whole.offsetHeight;
    let reveal = 0;
    let last = Math.max(0, window.scrollY);
    const show = (value: number) => {
      reveal = Math.min(height, Math.max(0, value));
      root.style.setProperty("--header-reveal", `${reveal}px`);
    };
    root.style.setProperty("--header-h", `${height}px`);
    show(0);
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      show(y === 0 ? 0 : reveal - (y - last));
      last = y;
    };
    const observer = new ResizeObserver(() => {
      height = whole.offsetHeight;
      root.style.setProperty("--header-h", `${height}px`);
      show(reveal);
    });
    observer.observe(whole);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
      root.style.removeProperty("--header-reveal");
      root.style.removeProperty("--header-h");
    };
  }, [reveals, isAffectedPage]);

  // Tracks scroll position for two purposes: the floating variant (isAffectedPage) uses it to
  // switch from absolute to fixed positioning, and the mobile backdrop-blur below uses it on every
  // variant — "sticky" itself can't replace the floating variant's positioning since it would push
  // the hero down.
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // "fixed" (unlike "sticky") never reserves space in the flow, so page content isn't pushed down —
  // it just gets covered by the header. "sticky" reserves its natural space (pushing content below it)
  // while still pinning to the viewport once scrolled past, which is what non-affected pages need.
  const isFixed = isAffectedPage && isScrolled;
  const positionClassName = isAffectedPage
    ? isFixed
      ? "fixed top-0 left-0 w-full"
      : "absolute top-0 left-0 w-full"
    : // over a page's dark strip: no space of its own (the strip leaves room for it), as V1's results do
      `${scrollsAway ? (reveals ? "sticky" : "relative") : "sticky top-0"} w-full [body:has([data-header-overlay])_&]:-mb-[72px] lg:[body:has([data-header-overlay])_&]:-mb-[90px]`;

  return (
    <>
      <div ref={headerRef} style={reveals && !isAffectedPage ? { top: "calc(var(--header-reveal, 0px) - var(--header-h, 0px))" } : undefined} className={`${positionClassName} z-50`}>
        {/* Two live heights are published on :root, because Figma keeps the promo bar and the nav
            in normal flow above the hero while this overlay does not, so anything underneath has
            to compensate for itself. --promo-bar-h is the bar alone (HeroV2 centres its copy in
            the space the bar leaves); --header-overlay-h is bar + nav together, which is what the
            PDP hero and its sticky rail offset themselves by, and 0 on the pages where the header
            sits in flow and needs no compensating for. Both follow the bar being dismissed, and
            reading the nav's real height rather than repeating 90px keeps them honest if it ever
            changes. On in-flow (sticky) pages the bar simply sits inside the sticky header. */}
        <div ref={promoBarRef}>
          {banner && <GlobalPromoOfferBar blok={banner} className="relative z-40 w-full pl-4 pr-14 text-center" />}
        </div>

        <HeaderBar
          blok={blok}
          navItems={navItems}
          links={links}
          locale={locale}
          market={market}
          marketDefaultLocale={marketDefaultLocale}
          customer={customer}
          loginLabel={loginLabel}
          barClassName={
            isAffectedPage
              ? `bg-transparent lg:backdrop-blur-[16px] ${isScrolled ? "border-b border-dark/6 backdrop-blur-[16px]" : "backdrop-blur-none"}`
              : `border-b border-dark/6 bg-white transition-colors duration-300 ${OVER_DARK_STRIP}`
          }
          tone={overlayTone === "light" ? "light" : "dark"}
          onOpenMenu={() => setIsMenuOpen(true)}
        />
      </div>

      <MobileNavDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        items={navItems}
        loginLabel={loginLabel}
        locale={locale}
        market={market}
        marketDefaultLocale={marketDefaultLocale}
        links={links}
      />

      <CartDrawerV2 market={market} />
      <SwapWatcher />
    </>
  );
}
