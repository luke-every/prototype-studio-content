// Drawn on the studio's canvas and written as code. The canvas draws what is here: change it there, here, or with Claude.

export function AutoLayout({ className = "" }: { className?: string }) {
  return (
    <div className={`w-[137px] h-[31px] flex ${className}`}>
      <p className="font-medium font-sans text-white">Test heading</p>
    </div>
  );
}
