import { cn } from "@/lib/cn"

export function FlagBar({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn("flex h-2 w-full", className)}>
      <span className="flex-1 bg-flag-blue" />
      <span className="flex-1 bg-flag-yellow" />
      <span className="flex-1 bg-flag-red" />
    </div>
  )
}
