import { ArrowRight } from "lucide-react"
import Link from "next/link"
import type { Solution } from "@/content/solutions"
import { cn } from "@/lib/cn"
import { SolutionPhoto } from "./solution-photo"

export function SolutionCard({
  solution,
  sizes,
  large = false,
  headingLevel: Heading = "h3",
}: {
  solution: Solution
  /** The card's width in its grid, for the photo's `sizes` attribute. */
  sizes: string
  large?: boolean
  headingLevel?: "h2" | "h3"
}) {
  return (
    <div className="group relative h-full overflow-hidden rounded-[1.75rem] bg-ink-900 ring-1 ring-ink-950/10 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_rgb(21_19_17/0.6)]">
      <Link
        href={`/solutions/${solution.slug}`}
        className="flex h-full flex-col rounded-[1.75rem] focus-visible:outline-offset-4"
      >
        <div className={cn("relative overflow-hidden", large ? "aspect-video" : "aspect-16/10")}>
          <SolutionPhoto
            photo={solution.cover}
            decorative
            sizes={sizes}
            className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex flex-1 flex-col border-t border-white/8 px-6 pt-6 pb-6 sm:px-7 sm:pb-7">
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-gold-300 uppercase">
            <solution.icon aria-hidden="true" className="size-3.5" />
            {solution.sector}
          </p>
          <Heading className="mt-3 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {solution.name}
          </Heading>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-white/65">
            {solution.summary}
          </p>
          <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-gold-300">
            Découvrir la solution
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    </div>
  )
}
