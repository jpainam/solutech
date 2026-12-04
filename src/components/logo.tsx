import { cn } from "@/lib/cn"

export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-[10px] bg-gold-400",
        className,
      )}
    >
      <svg viewBox="0 0 40 40" aria-hidden="true" className="size-full">
        <path
          d="M26.5 12.6C25 10.8 22.8 10 20.2 10c-3.9 0-6.7 2-6.7 5 0 3.2 2.8 4.3 6.7 5.1 4 .8 6.6 2 6.6 5.1 0 3-2.8 4.8-6.7 4.8-2.9 0-5.3-1-6.7-2.7"
          fill="none"
          stroke="var(--color-ink-950)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="26.6" cy="12.6" r="2.4" fill="var(--color-ink-950)" />
        <circle cx="13.4" cy="27.3" r="2.4" fill="var(--color-ink-950)" />
      </svg>
    </span>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-[1.2rem] font-semibold tracking-tight whitespace-nowrap text-white">
        SoluTech<span className="text-gold-400"> TD</span>
      </span>
    </span>
  )
}
