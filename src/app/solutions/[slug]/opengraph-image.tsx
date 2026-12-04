import { notFound } from "next/navigation"
import { getSolution, solutions } from "@/content/solutions"
import { ogSize, renderOgImage } from "@/lib/og-image"

export const alt = "Solution SoluTech TD"
export const size = ogSize
export const contentType = "image/png"

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }))
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const solution = getSolution((await params).slug)
  if (!solution) notFound()
  return renderOgImage({ eyebrow: solution.sector, title: solution.name, text: solution.headline })
}
