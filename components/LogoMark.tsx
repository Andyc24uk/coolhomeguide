export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <span className={`relative inline-grid place-items-center rounded-full bg-slate text-paper shadow-soft ${className}`} aria-hidden="true">
      <span className="absolute h-[78%] w-[78%] rounded-full bg-teal" />
      <span className="absolute h-[52%] w-[52%] rounded-full bg-paper" />
      <span className="relative h-[34%] w-[34%] rounded-full bg-coral shadow-[0_0_0_5px_rgba(229,111,88,0.22)]" />
    </span>
  );
}
