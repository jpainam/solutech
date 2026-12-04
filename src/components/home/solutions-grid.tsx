import { solutions } from "@/content/solutions"
import { cn } from "@/lib/cn"
import { Reveal } from "../reveal"
import { SectionHeading } from "../section-heading"
import { SolutionCard } from "../solution-card"

const spans = [
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-2",
  "md:col-span-2 lg:col-span-2",
]

export function SolutionsGrid() {
  return (
    <section id="solutions" className="bg-sand-50 py-24 sm:py-32">
      <div className="shell">
        <SectionHeading eyebrow="Nos solutions" title="Cinq domaines d'intervention" />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6 lg:gap-6">
          {solutions.map((solution, index) => (
            <Reveal key={solution.slug} delay={(index % 3) * 0.08} className={cn("h-full", spans[index])}>
              <SolutionCard solution={solution} large={index < 2} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
