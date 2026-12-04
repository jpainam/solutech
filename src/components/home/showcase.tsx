import { Button } from "@ui-sdk/react/button"
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs"
import { ArrowRight, Check } from "lucide-react"
import Link from "next/link"
import { solutions } from "@/content/solutions"
import { Reveal } from "../reveal"
import { SectionHeading } from "../section-heading"
import { SolutionPhoto } from "../solution-photo"

const order = [
  "gestion-scolaire",
  "gestion-hospitaliere",
  "drones-agricoles",
  "gestion-domaniale",
  "gestion-douaniere",
  "intelligence-artificielle",
  "cloud-souverain",
]
const tabs = order.map((slug) => solutions.find((solution) => solution.slug === slug)!)

export function Showcase() {
  return (
    <section className="relative overflow-hidden bg-ink-950 py-24 sm:py-32">
      <div className="shell relative">
        <SectionHeading tone="dark" eyebrow="En pratique" title="Ce que nous mettons en place" />

        <Reveal className="mt-12">
          <Tabs defaultValue={tabs[0].slug}>
            <div className="-mx-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0">
              <TabsList
                aria-label="Choisir un domaine"
                className="relative inline-flex gap-1 rounded-full border border-white/10 bg-ink-900 p-1.5"
              >
                <TabsIndicator className="absolute top-(--active-tab-top) left-(--active-tab-left) h-(--active-tab-height) w-(--active-tab-width) rounded-full bg-gold-400 transition-[left,width] duration-300 ease-out not-data-visible:opacity-0 data-[activation-direction=none]:transition-none" />
                {tabs.map((solution) => (
                  <TabsTab
                    key={solution.slug}
                    value={solution.slug}
                    className="relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium whitespace-nowrap text-white/70 transition-colors duration-300 hover:text-white data-selected:text-ink-950"
                  >
                    <solution.icon aria-hidden="true" className="size-4" />
                    {solution.sector}
                  </TabsTab>
                ))}
              </TabsList>
            </div>

            {tabs.map((solution) => (
              <TabsPanel
                key={solution.slug}
                value={solution.slug}
                className="mt-10 grid items-center gap-10 focus-visible:outline-offset-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16"
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-balance text-white sm:text-3xl">
                    {solution.headline}
                  </h3>
                  <ul className="mt-7 space-y-3">
                    {solution.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3 text-white/85">
                        <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300">
                          <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                        </span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <Button
                    render={<Link href={`/solutions/${solution.slug}`} />}
                    className="group mt-9 inline-flex items-center gap-2 text-sm font-semibold text-white underline decoration-white/30 underline-offset-8 transition hover:decoration-gold-300"
                  >
                    En savoir plus&nbsp;: {solution.name}
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
                <div className="relative aspect-4/3 overflow-hidden rounded-[1.75rem] bg-ink-900 ring-1 ring-white/10">
                  <SolutionPhoto photo={solution.scene} sizes="(min-width: 1024px) 44rem, 100vw" />
                </div>
              </TabsPanel>
            ))}
          </Tabs>
        </Reveal>
      </div>
    </section>
  )
}
