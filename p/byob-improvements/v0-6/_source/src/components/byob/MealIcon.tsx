import type { IconProps } from "@/components/icons/types";

/**
 * A bowl with steam. Follows the shape of CloseIcon (size, className, rest props, aria-hidden). Lives here, not in the shared icons,
 * because that folder is production's.
 * New: nothing in every-website does this.
 */
export function MealIcon({ size = 20, fill = "none", stroke = "currentColor", className, ...rest }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden {...rest}>
      <path d="M3 11h18c0 4.4-3.6 7.5-9 7.5S3 15.4 3 11Z" />
      <path d="M9 21h6M8.5 3.5c0 1.5 1 1.5 1 3M12 2.5c0 1.5 1 1.5 1 3M15.5 3.5c0 1.5 1 1.5 1 3" />
    </svg>
  );
}
