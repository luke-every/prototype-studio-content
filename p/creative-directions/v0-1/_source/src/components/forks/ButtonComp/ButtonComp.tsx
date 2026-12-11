// Drawn on the studio's canvas and written as code. The canvas draws what is here: change it there, here, or with Claude.

export type ButtonCompVariant = "default" | "variant2" | "variant3";

const VARIANTS: Record<ButtonCompVariant, string> = {
  default: "pl-20 pr-20",
  variant2: "pl-20 pr-20",
  variant3: "pl-20 pr-20",
};

export function ButtonComp({ className = "", variant = "default", buttonLabel = "Button label" }: { className?: string; variant?: ButtonCompVariant; buttonLabel?: string }) {
  return (
    <div className={`h-23 bg-light-grey-2 rounded-[999px] flex px-6 py-4 w-fit ${VARIANTS[variant]} ${className}`}>
      <p className="text-[40px] font-normal leading-[1.5] tracking-[-1px] font-sans text-foreground">{buttonLabel}</p>
    </div>
  );
}
