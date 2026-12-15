"use client";

import { memo, useCallback, useEffect, useRef } from "react";
import { FilterIcon } from "@/components/icons/FilterIcon";
import { Button } from "@/components/shared/Button";
import { SearchInput } from "@/components/shared/SearchInput";
import { MobileSearchOverlay } from "@/components/shared/MobileSearchOverlay";
import { useTranslations } from "@/providers/TranslationsProvider";
import { TabButton } from "@/components/account/all-meals/TabButton";
import { useControl } from "@/lib/studio-controls";
import { toCategoryIcon } from "@/lib/categoryIcons";
import { COPY } from "@/lib/copy";
import { SearchButton } from "@/components/byob/SearchButton";
import { StickyTierBar } from "@/components/byob/StickyTierBar";
import { hasMiniCartRail, useHeaderScrolls, useImprovedUI } from "@/lib/scrollsHeaderAway";
import { useIsStuck } from "./useIsStuck";

type Tab = {
  id: string;
  label: string;
  count: number;
};

type CategoryTabBarProps = {
  tabs: Tab[];
  activeId: string;
  onSelect: (id: string) => void;
  onFilterOpen: () => void;
  selectedFilterCount?: number;
  hideTabs?: boolean;
  onSearchChange?: (value: string) => void;
  mobileSearchOverlayContent?: React.ReactNode;
};

/**
 * Extends production's CategoryTabBar (copied, then changed): with the studio's "Improved UI" control on, the page title with search at its right sits above the bar, the
 * categories are bordered pills with a count, an icon-only filter button sits fixed to their left, and search moves below.
 * Off, it is production's bar unchanged.
 */
export const CategoryTabBar = memo(function CategoryTabBar({
  tabs,
  activeId,
  onSelect,
  onFilterOpen,
  selectedFilterCount = 0,
  hideTabs = false,
  onSearchChange,
  mobileSearchOverlayContent,
}: CategoryTabBarProps) {
  const t = useTranslations();
  // The improved UI (every variant but "Current day") brings the category pills
  const pills = useImprovedUI();
  const variant = useControl("variant");
  const headerScrolls = useHeaderScrolls();
  const listRef = useRef<HTMLDivElement | null>(null);
  const rowRef = useRef<HTMLDivElement | null>(null);
  const stuck = useIsStuck(rowRef, `${pills}`);
  // On desktop the hairline under the bar shows only once it sticks. A soft, wide shadow under the bar once it sticks (long blur, pulled in at the sides); it fades in from the same shape, so only its colour changes
  const edge = `shadow-[0_16px_40px_-16px] transition-[box-shadow,border-color] duration-300 motion-reduce:transition-none ${stuck ? "border-dark/10 shadow-dark/20" : "border-dark/10 shadow-dark/0 lg:border-transparent"}`;
  // With a rail beside the meals (the mini cart's, or the tier card's on the tier bar on the page variant; a quarter of the width plus
  // the 32px gap and page padding, i.e. a third of this column + 64px), the bar runs on across it to the edge of the view
  const rail = hasMiniCartRail(variant) || variant === "tier-bar" ? "lg:-mr-[calc(100%/3+4rem)]" : "";
  const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const registerRef = useCallback((id: string, el: HTMLButtonElement | null) => {
    if (el) buttonRefs.current.set(id, el);
    else buttonRefs.current.delete(id);
  }, []);

  useEffect(() => {
    const list = listRef.current;
    const btn = buttonRefs.current.get(activeId);
    if (!list || !btn) return;
    const listRect = list.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const btnLeftRelative = btnRect.left - listRect.left + list.scrollLeft;
    const btnRightRelative = btnLeftRelative + btnRect.width;
    if (btnRect.left < listRect.left) {
      list.scrollTo({ left: btnLeftRelative - 16, behavior: "smooth" });
    } else if (btnRect.right > listRect.right) {
      list.scrollTo({ left: btnRightRelative - list.clientWidth + 16, behavior: "smooth" });
    }
  }, [activeId]);

  if (pills) {
    return (
      // Bleeds past the page's own side padding so the pills run to the screen edge; 16px inside it
      // On "header scrolls away" the wrapper and this root are `display: contents`, so only the pill row sticks and search scrolls off
      <div className="contents">
        {/* The page title with search at its far right (with a rail, the far right of the view, above the rail, level with where the bar ends). The -mt cancels the page's own top padding and the -mb the meal list's gap, so the title sits above the sticky row with no space between */}
        <div className={`-mt-4 -mb-6 flex items-center justify-between gap-4 pt-6 lg:-mt-6 lg:-mb-12 lg:pt-8 ${rail}`}>
          <h1 className="font-sans text-[34px] leading-10.5 tracking-[-0.68px] text-dark">{COPY.allProducts.title}</h1>
          <SearchButton onChange={onSearchChange}>{mobileSearchOverlayContent}</SearchButton>
        </div>
        <div ref={rowRef} className={`sticky ${headerScrolls ? "top-0" : "top-[70px]"} group z-10 -mx-4 flex flex-col bg-white border-b md:-mx-8 ${rail} ${edge}`}>
          {/* While the tier bar below celebrates a tier (it marks itself data-celebrating), this row folds shut and fades, so the message has the bar to itself */}
          <div className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none group-has-[[data-celebrating]]:pointer-events-none group-has-[[data-celebrating]]:grid-rows-[0fr] group-has-[[data-celebrating]]:opacity-0">
          <div className="min-h-0 overflow-hidden">
          <div className="flex items-center gap-2 py-3 pl-4 md:pl-8">
          {/* Fixed: stays put while the categories scroll */}
          <div className="relative shrink-0">
            <button
              type="button"
              aria-label={t.allMeals.filter}
              onClick={onFilterOpen}
              className="flex size-10 lg:size-12 cursor-pointer items-center justify-center rounded-2xl border border-dark/10 bg-white text-dark transition-colors duration-200 hover:border-dark/30"
            >
              <FilterIcon />
            </button>
            {selectedFilterCount > 0 && (
              <span className="text-xs pointer-events-none absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-dark px-1 text-white">
                {selectedFilterCount}
              </span>
            )}
          </div>
          {!hideTabs && (
            <div ref={listRef} role="tablist" className="scrollbar-hide flex min-w-0 flex-1 items-center gap-2 overflow-x-scroll pr-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  ref={(el) => registerRef(tab.id, el)}
                  role="tab"
                  type="button"
                  aria-selected={activeId === tab.id}
                  onClick={() => onSelect(tab.id)}
                  className={`flex h-10 lg:h-12 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-2xl border bg-white px-4 text-dark transition-colors duration-200 ${
                    // The active pill is only marked once the bar is stuck; before that, nothing is scrolled into a category yet
                    stuck && activeId === tab.id ? "border-dark" : "border-dark/10 hover:border-dark/30"
                  }`}
                >
                  {toCategoryIcon(tab.id) ? <span aria-hidden className="text-base lg:text-xl">{toCategoryIcon(tab.id)}</span> : null}
                  {/* TODO(lift): fake label fix — the CMS title reads "Bestseller"; change it there */}
                  <span className="text-sm font-medium lg:text-base">{tab.id === "bestsellers" ? "Bestsellers" : tab.label}</span>
                  <span className="text-sm text-dark/50 lg:text-base">{tab.count}</span>
                </button>
              ))}
            </div>
          )}
          </div>
          </div>
          </div>
          {/* The tier bar on the "sticky at top" variant, inside this sticky box so the two share one background, line and shadow */}
          <StickyTierBar />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col-reverse gap-2 md:flex-row md:gap-4 md:items-center md:justify-between px-2 md:mt-5">
      {/* Scrollable tabs */}
      {!hideTabs ? (
        <div ref={listRef} role="tablist" className="flex items-center gap-6 overflow-x-scroll py-2 md:py-4 scrollbar-hide flex-1 min-w-0">
          {tabs.map((tab) => (
            <TabButton
              key={tab.id}
              tab={tab}
              isActive={activeId === tab.id}
              onSelect={onSelect}
              registerRef={registerRef}
            />
          ))}
        </div>
      ) : (
        <div className="flex-1" />
      )}

      {/* Actions */}
      <div className="flex items-center gap-2 py-1 md:py-2 shrink-0">
        <div className="relative w-full md:w-fit">
          <Button
            className="rounded-xl w-full md:w-fit whitespace-nowrap flex justify-center"
            variant="grey"
            icon={<FilterIcon />}
            iconPosition="left"
            onClick={onFilterOpen}
          >
            {t.allMeals.filter}
          </Button>
          {selectedFilterCount > 0 && (
            <span className="pointer-events-none absolute -top-2 -right-2 inline-flex items-center justify-center min-w-6 h-6 px-2 rounded-full bg-dark text-white text-xs border-2 border-white">
              {selectedFilterCount}
            </span>
          )}
        </div>
        {/* Mobile: full-screen overlay trigger */}
        <div className="lg:hidden w-full">
          <MobileSearchOverlay onChange={onSearchChange}>
            {mobileSearchOverlayContent}
          </MobileSearchOverlay>
        </div>
        {/* Desktop: inline collapsible input */}
        <div className="hidden lg:block ">
          <SearchInput onChange={onSearchChange} debounceMs={150} />
        </div>
      </div>
    </div>
  );
});
