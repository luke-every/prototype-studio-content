"use client";

import { Fragment, useEffect, useMemo, useRef } from "react";
import { CloseIcon } from "@/components/icons/CloseIcon";
import { FilterIcon } from "@/components/icons/FilterIcon";
import { Button } from "@/components/shared/Button";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useModalFocusTrap } from "@/hooks/useModalFocusTrap";
import { useTranslations } from "@/providers/TranslationsProvider";
import { interpolate } from "@/lib/translations";
import { COPY } from "@/lib/copy";
import { fillCopy } from "@/lib/fillCopy";
import { useControl, useStudioState } from "@/lib/studio-controls";
import { type FilterOption, type FilterSection } from "@/app/[locale]/(account)/account/all-meals/types";

export type { FilterOption, FilterSection };

type DrawerProps = {
  open: boolean;
  sections: readonly FilterSection[];
  draftSelected: Set<string>;
  productCount: number;
  onToggle: (optionId: string) => void;
  onClose: () => void;
  onApply: () => void;
  onReset: () => void;
};

function CurrentDrawer({ open, sections, draftSelected, productCount, onToggle, onClose, onApply, onReset }: DrawerProps) {
  const t = useTranslations();
  const selectedSpiciness = useMemo(
    () => new Set([...draftSelected].filter((id) => id.startsWith("spiciness:"))),
    [draftSelected],
  );
  const hasSelectedSpiciness = selectedSpiciness.size > 0;

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t.allMeals.filterSortDrawer.ariaLabel}
        className={`fixed top-0 right-0 z-50 h-full w-full max-w-sm bg-white flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-light-grey">
          <div className="flex items-center gap-3">
            <FilterIcon size={18} className="text-dark" />
            <span className=" font-regular text-dark">{t.allMeals.filterSortDrawer.header}</span>
          </div>
          <button type="button" onClick={onClose} aria-label={t.allMeals.filterSortDrawer.closeAriaLabel} className="p-1 text-dark cursor-pointer">
            <CloseIcon size={22} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-scroll overscroll-contain px-5 py-4 flex flex-col gap-6">
          {sections.map((section) => (
            <div key={section.id}>
              <p className="font-regular text-dark mb-3">{section.label}</p>
              <div className="flex flex-wrap gap-2">
                {section.options.map((opt) => {
                  const isActive = draftSelected.has(opt.id);
                  const isSpiciness = section.id === "spiciness-filter";
                  const disabled = isSpiciness && hasSelectedSpiciness && !isActive;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onToggle(opt.id)}
                      disabled={disabled}
                      className={`px-4 py-1 rounded-full text-base font-regular transition-colors duration-150 border ${
                        isActive
                          ? "bg-dark text-white border-dark"
                          : "bg-white text-dark border-light-grey"
                      } ${disabled ? "bg-light-grey text-light-grey-3 border-light-grey cursor-not-allowed" : "cursor-pointer"}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {section.footnote && (
                <p className="mt-3 text-xs text-light-text">
                  {section.footnote}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="border-t border-light-grey">
          <div className="flex items-center flex-col gap-3 px-5 py-4 mx-auto w-fit">
          <span className="text-sm text-dark">{interpolate(t.allMeals.filterSortDrawer.showProducts, { productCount })}</span>
          <Button onClick={onApply} className="bg-signal-orange border-none font-regular rounded-full px-6 py-2 text-dark w-full">
            {t.allMeals.filterSortDrawer.apply}
          </Button>
          <Button
            onClick={onReset}
            variant="grey"
            disabled={draftSelected.size === 0}
            className="font-regular rounded-full px-6 py-2 w-full"
          >
            {t.allMeals.filterSortDrawer.reset}
          </Button>
          </div>
        </div>
      </div>
    </>
  );
}

/**
 * The filters as a sheet rising from the bottom, like the meal modal, above the mini cart (z-[90]; the cart's list sits at z-56).
 * Section headings are larger, spiciness is a segmented toggle, and the foot has "Clear" and "Show N recipes" side by side.
 * New: nothing in every-website does this.
 */
function FilterSheet({ open, sections, draftSelected, productCount, onToggle, onClose, onApply, onReset }: DrawerProps) {
  const t = useTranslations();
  const ref = useRef<HTMLDivElement>(null);
  useModalFocusTrap(open, ref, onClose);
  useBodyScrollLock(open);

  return (
    <div className={`fixed inset-0 z-[90] flex items-end justify-center transition-opacity duration-300 motion-reduce:transition-none ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} inert={!open}>
      <div className="absolute inset-0 bg-dark/50" onClick={onClose} aria-hidden="true" />
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={t.allMeals.filterSortDrawer.ariaLabel}
        className={`relative flex max-h-[90dvh] w-full flex-col rounded-t-[28px] bg-white outline-none transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none lg:max-w-[560px] ${open ? "translate-y-0" : "translate-y-full"}`}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <span className="text-lg font-medium text-dark">{t.allMeals.filterSortDrawer.header}</span>
          <button type="button" onClick={onClose} aria-label={t.allMeals.filterSortDrawer.closeAriaLabel} className="-mr-2 flex size-10 cursor-pointer items-center justify-center rounded-full text-dark transition-colors hover:bg-dark/6">
            <CloseIcon size={22} />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-8 overflow-y-auto overscroll-contain px-6 pb-6">
          {sections.map((section) => (
            <div key={section.id} className="flex flex-col gap-3">
              <h3 className="text-lg font-medium text-dark">{section.label}</h3>
              {section.id === "spiciness-filter" ? (
                <SpicinessToggle options={section.options} selected={draftSelected} onToggle={onToggle} />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {section.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={draftSelected.has(opt.id)}
                      onClick={() => onToggle(opt.id)}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors duration-150 ${draftSelected.has(opt.id) ? "border-dark bg-dark text-white" : "border-light-grey bg-white text-dark"}`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
              {section.footnote && <p className="text-xs text-light-text">{section.footnote}</p>}
            </div>
          ))}
        </div>

        <div className="flex gap-3 border-t border-light-grey px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Button variant="grey" onClick={onReset} disabled={draftSelected.size === 0} className="justify-center text-sm font-medium">
            {COPY.filterSheet.clear}
          </Button>
          <Button variant="primary" onClick={onApply} className="flex-1 justify-center text-sm font-medium">
            {fillCopy(COPY.filterSheet.show, { count: productCount })}
          </Button>
        </div>
      </div>
    </div>
  );
}

/** Single choice, as a row of segments with none chosen to start: tapping the chosen one clears it, and choosing another swaps the one before it out. */
function SpicinessToggle({ options, selected, onToggle }: { options: readonly FilterOption[]; selected: Set<string>; onToggle: (id: string) => void }) {
  const current = options.find((opt) => selected.has(opt.id))?.id ?? null;
  const SEGMENT = "h-12 flex-1 cursor-pointer rounded-xl border-2 text-sm transition-colors duration-150";

  function choose(id: string) {
    if (current) onToggle(current);
    if (id !== current) onToggle(id);
  }

  return (
    <div role="group" className="flex items-center rounded-2xl border border-light-grey p-1">
      {options.map((opt, index) => (
        <Fragment key={opt.id}>
          {/* Hairline between segments, hidden beside the chosen one so its border stays clean */}
          {index > 0 && <span aria-hidden="true" className={`h-6 w-px shrink-0 bg-dark/10 transition-opacity duration-150 ${opt.id === current || options[index - 1].id === current ? "opacity-0" : "opacity-100"}`} />}
          <button
            type="button"
            aria-pressed={opt.id === current}
            onClick={() => choose(opt.id)}
            className={`${SEGMENT} ${opt.id === current ? "border-dark bg-white text-dark" : "border-transparent text-dark hover:bg-dark/6"}`}
          >
            {opt.label}
          </button>
        </Fragment>
      ))}
    </div>
  );
}

/**
 * Extends production's FilterSortDrawer (copied, then changed): the "Current" variant keeps the side drawer as it is,
 * every other variant opens FilterSheet. The studio's `sheet=filter` address opens the sheet for its canvas screen.
 */
export function FilterSortDrawer(props: DrawerProps) {
  const current = useControl("variant") === "current";
  const [sheet, setSheet] = useStudioState("sheet");
  if (current) return <CurrentDrawer {...props} />;
  const open = props.open || sheet === "filter";
  return (
    <FilterSheet
      {...props}
      open={open}
      onClose={() => {
        props.onClose();
        if (sheet === "filter") setSheet(null);
      }}
    />
  );
}
