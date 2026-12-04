import Image from "next/image"
import type { Solution } from "@/content/solutions"
import { cn } from "@/lib/cn"
import { SolutionArt } from "./art/solution-art"

export function SolutionVisual({
  solution,
  variant = "card",
  sizes,
  decorative = false,
  eager = false,
  className,
}: {
  solution: Solution
  variant?: "card" | "hero"
  sizes: string
  decorative?: boolean
  eager?: boolean
  className?: string
}) {
  if (!solution.image) {
    return <SolutionArt tone={solution.tone} variant={variant} className={className} />
  }
  return (
    <Image
      src={solution.image.src}
      alt={decorative ? "" : solution.image.alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : undefined}
      fetchPriority={eager ? "high" : undefined}
      className={cn("object-cover", className)}
    />
  )
}
