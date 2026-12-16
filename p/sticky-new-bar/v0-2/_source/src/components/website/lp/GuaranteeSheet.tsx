"use client";

import { useRef } from "react";
import { CloseFilledIcon } from "@/components/icons";
import { useBodyScrollLock } from "@/hooks/useBodyScrollLock";
import { useModalFocusTrap } from "@/hooks/useModalFocusTrap";

type Props = {
  open: boolean;
  title: string;
  sections: { heading: string; body: string }[];
  onClose: () => void;
};

/**
 * The guarantee's small print. A sheet from the bottom on mobile, centred from lg, animating in like the recipe modal.
 * Extends: QuizFactsSheet in every-website (same shell, backdrop and `drawer-*` enter animations), with plain text sections.
 */
export function GuaranteeSheet({ open, title, sections, onClose }: Props) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useModalFocusTrap(open, dialogRef, onClose);
  useBodyScrollLock(open);

  if (!open) return null;

  return (
    <div className="drawer-backdrop-enter fixed inset-0 z-[70] bg-[rgba(30,30,30,0.55)] backdrop-blur-[2px]" onClick={onClose}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        className="drawer-panel-enter fixed inset-x-0 bottom-0 flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-[28px] bg-white outline-none lg:inset-0 lg:m-auto lg:h-fit lg:w-140 lg:rounded-[28px]"
      >
        <button
          type="button"
          onClick={onClose}
          // TODO(lift): replace with translation key
          aria-label="Close"
          className="absolute top-6 right-6 z-10 flex size-8 cursor-pointer items-center justify-center rounded-2xl bg-dark/6"
        >
          <CloseFilledIcon size={10} />
        </button>

        <div className="flex min-h-0 flex-col gap-8 overflow-y-auto overscroll-contain px-6 pt-14 pb-8">
          <h2 className="font-book text-[28px] leading-8 tracking-[-0.56px] text-dark">{title}</h2>
          {sections.map((section) => (
            <div key={section.heading} className="flex flex-col gap-2">
              <h3 className="font-sans text-lg font-medium leading-[22px] tracking-[-0.36px] text-dark">{section.heading}</h3>
              <p className="font-sans text-base leading-[22px] tracking-[-0.32px] text-dark/70">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
