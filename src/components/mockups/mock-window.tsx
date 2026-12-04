import { cn } from "@/lib/cn"

export function MockWindow({
  title,
  label,
  className,
  children,
  ref,
}: {
  title: string
  label: string
  className?: string
  children: React.ReactNode
  ref?: React.Ref<HTMLDivElement>
}) {
  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900 text-left shadow-[0_30px_80px_-40px_rgb(0_0_0/0.7)]",
        className,
      )}
    >
      <div aria-hidden="true" className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="size-2.5 rounded-full bg-white/15" />
        <span className="ml-2 truncate text-xs font-medium text-white/75">{title}</span>
        <span className="ml-auto shrink-0 rounded-full bg-white/6 px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-wide text-white/70 uppercase ring-1 ring-white/10">
          Données fictives
        </span>
      </div>
      <div aria-hidden="true" className="p-4 sm:p-5">
        {children}
      </div>
    </div>
  )
}
