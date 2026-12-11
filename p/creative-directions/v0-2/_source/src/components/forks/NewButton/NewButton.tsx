// Drawn on the studio's canvas and written as code. The canvas draws what is here: change it there, here, or with Claude.

export function NewButton({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-light-grey-2 rounded-[46px] flex px-20 py-4 ${className}`}>
      <div className="relative w-50 h-15">
        <p className="absolute left-[0px] top-[0px] text-[40px] font-normal leading-[1.5] tracking-[-1px] font-sans text-foreground">Button label</p>
      </div>
    </div>
  );
}
