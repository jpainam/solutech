import { solutions } from "@/content/solutions"
import { cn } from "@/lib/cn"
import { Reveal } from "../reveal"
import { SectionHeading } from "../section-heading"
import { SolutionCard } from "../solution-card"

const half = "(min-width: 768px) 50vw, 100vw"
const third = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"

// One entry per solution, in order: on large screens, two half-width cards,
// three thirds, then two halves again. The last card spans both columns on
// medium screens, where seven cards leave it alone on its row.
const layout = [
  { span: "lg:col-span-3", sizes: half, large: true },
  { span: "lg:col-span-3", sizes: half, large: true },
  { span: "lg:col-span-2", sizes: third },
  { span: "lg:col-span-2", sizes: third },
  { span: "lg:col-span-2", sizes: third },
  { span: "lg:col-span-3", sizes: half, large: true },
  { span: "md:col-span-2 lg:col-span-3", sizes: "(min-width: 1024px) 50vw, 100vw", large: true },
]

export function SolutionsGrid() {
  return (
    <section id="solutions" className="bg-sand-50 py-24 sm:py-32">
      <div className="shell">
        <SectionHeading eyebrow="Nos solutions" title="Sept domaines d'intervention" />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {solutions.map((solution, index) => (
            <Reveal key={solution.slug} delay={(index % 3) * 0.08} className={cn("h-full", layout[index].span)}>
              <SolutionCard solution={solution} large={layout[index].large} sizes={layout[index].sizes} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
