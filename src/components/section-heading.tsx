import { cn } from "@/lib/cn"
import { Reveal } from "./reveal"

type SectionHeadingProps = {
  eyebrow?: string
  title: React.ReactNode
  intro?: React.ReactNode
  tone?: "dark" | "light"
  align?: "left" | "center"
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = "light",
  align = "left",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark"
  return (
    <Reveal
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]",
            dark ? "text-gold-300" : "text-gold-700",
          )}
        >
          <span className="h-px w-6 bg-current" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance sm:text-4xl lg:text-5xl",
          eyebrow && "mt-4",
          dark ? "text-white" : "text-ink-950",
        )}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed text-pretty",
            dark ? "text-white/70" : "text-ink-700/80",
          )}
        >
          {intro}
        </p>
      ) : null}
    </Reveal>
  )
}
