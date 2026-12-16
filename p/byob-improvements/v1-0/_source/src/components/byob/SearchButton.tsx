"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { SearchIcon } from "@/components/icons/SearchIcon";
import { useTranslations } from "@/providers/TranslationsProvider";

type Props = {
  onChange?: (value: string) => void;
  /** What shows under the input in the search view: the results. */
  children?: ReactNode;
};

/**
 * An icon-only search button that opens production's full-screen search view (input, Cancel, results), at every width.
 * Extends production's MobileSearchOverlay: same view and behaviour, with a bare icon as the trigger instead of a labelled field.
 */
export function SearchButton({ onChange, children }: Props) {
  const t = useTranslations();
  const placeholder = t.shared.search.placeholder;
  const [open, setOpen] = useState<boolean>(false);
  const [value, setValue] = useState<string>("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!open) return;
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setValue("");
    if (timer.current) clearTimeout(timer.current);
    onChange?.("");
  }, [onChange]);

  return (
    <>
      <button
        type="button"
        aria-label={t.shared.mobileSearch.openAriaLabel}
        onClick={() => setOpen(true)}
        className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-2xl border border-dark/10 bg-white text-dark transition-colors duration-200 hover:border-dark/30 lg:size-12"
      >
        <SearchIcon size={18} />
      </button>
      {open
        ? createPortal(
            <div className="fixed inset-0 z-50 flex flex-col bg-white px-4 pt-6">
              <div className="flex items-center gap-3">
                <div className="flex flex-1 items-center gap-2 rounded-xl bg-light-grey px-4 py-3">
                  <SearchIcon size={16} className="shrink-0 text-light-text" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={value}
                    placeholder={placeholder}
                    aria-label={placeholder}
                    onChange={(e) => {
                      const next = e.target.value;
                      setValue(next);
                      if (timer.current) clearTimeout(timer.current);
                      timer.current = setTimeout(() => onChange?.(next), 150);
                    }}
                    onKeyDown={(e) => e.key === "Escape" && close()}
                    className="flex-1 bg-transparent text-base text-dark outline-none placeholder:text-light-grey-3"
                  />
                </div>
                <button type="button" onClick={close} className="whitespace-nowrap text-sm text-dark">
                  {t.shared.mobileSearch.cancel}
                </button>
              </div>
              {children ? <div className="mt-4 flex-1 overflow-y-auto">{children}</div> : null}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
