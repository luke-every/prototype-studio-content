import type { ReactNode } from "react";
import { DeliveryBoxIcon, PanIcon, PointerIcon } from "@/components/icons";
import { MerchantRating } from "@/components/website/homepage/MerchantRating";

type Props = {
  rating?: { label: string; average: number };
  headline: string;
  subheadline: string;
  bullets?: string[];
  ctaLabel: string;
  ctaFootnote?: string;
  onCtaClick?: () => void;
  /** Drawn between the headline and the subheadline (the "lead with the number" stat) */
  children?: ReactNode;
};

const BULLET_ICONS = [DeliveryBoxIcon, PanIcon, PointerIcon];

/**
 * Extends the text half of `ProductHeroV2` (rating, headline, subheadline, bullets, mobile CTA) so the explored hero variants share it.
 * Same type roles and spacing as the port.
 */
export function HeroCopy({ rating, headline, subheadline, bullets = [], ctaLabel, ctaFootnote, onCtaClick, children }: Props) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-start gap-3">
        {rating && <MerchantRating label={rating.label} average={rating.average} />}
        <h1 className="font-book text-[34px] leading-8.5 tracking-[-0.68px] text-dark lg:text-[48px] lg:leading-12.5 lg:tracking-[-0.96px]">{headline}</h1>
      </div>

      {children}

      <div className="flex flex-col gap-4">
        <p className="max-w-125 font-sans text-sm leading-4.75 tracking-[-0.28px] text-dark lg:max-w-172 lg:text-lg lg:leading-[1.4] lg:tracking-[-0.36px]">{subheadline}</p>
        {bullets.length > 0 && (
          <ul className="flex flex-col gap-2">
            {bullets.map((bullet, index) => {
              const Icon = BULLET_ICONS[index];
              return (
                <li key={bullet} className="flex items-center gap-2">
                  {Icon && <Icon size={24} className="shrink-0" />}
                  <span className="font-sans text-sm leading-4.75 tracking-[-0.28px] text-dark lg:leading-4.5">{bullet}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      {/* Mobile only: on desktop the sticky bundle card carries the CTA. data-hero-cta is what the sticky bar watches. */}
      <div data-hero-cta className="w-full lg:hidden">
        <button
          type="button"
          onClick={onCtaClick}
          aria-label={ctaLabel}
          className="w-full cursor-pointer rounded-[24px] bg-dark px-9 pt-[18px] pb-4 text-center font-sans text-[14px] leading-[14px] uppercase tracking-[2px] text-white"
        >
          {ctaLabel}
        </button>
        {ctaFootnote && <p className="mt-4 text-center font-sans text-xs leading-4 tracking-[-0.24px] text-dark">{ctaFootnote}</p>}
      </div>
    </div>
  );
}
