import { Button } from "@ui-sdk/react/button"
import { ArrowRight, Check, ChevronRight, Target } from "lucide-react"
import * as motion from "motion/react-client"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { CtaBand } from "@/components/cta-band"
import { mockups } from "@/components/mockups"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { SolutionCard } from "@/components/solution-card"
import { SolutionVisual } from "@/components/solution-visual"
import { getSolution, solutions, type Feature } from "@/content/solutions"
import { buttonStyles } from "@/lib/styles"

type Props = { params: Promise<{ slug: string }> }

const ease = [0.2, 0.8, 0.2, 1] as const

const chip = "bg-gold-400/15 text-gold-700"

export const dynamicParams = false

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const solution = getSolution((await params).slug)
  if (!solution) return {}
  return {
    title: solution.name,
    description: solution.summary,
    alternates: { canonical: `/solutions/${solution.slug}` },
    openGraph: {
      title: `${solution.name} · SoluTech TD`,
      description: solution.summary,
      url: `/solutions/${solution.slug}`,
    },
  }
}

function FeatureGrid({ features, columns }: { features: Feature[]; columns: string }) {
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${columns}`}>
      {features.map((feature, index) => (
        <Reveal key={feature.title} delay={(index % 4) * 0.06}>
          <article className="group h-full rounded-3xl border border-ink-950/8 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-ink-950/15 hover:shadow-[0_24px_50px_-30px_rgb(21_19_17/0.35)]">
            <span className={`grid size-11 place-items-center rounded-2xl ${chip}`}>
              <feature.icon aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-5 font-display text-[1.05rem] font-semibold text-ink-950">{feature.title}</h3>
            <p className="mt-2 leading-relaxed text-ink-700/80">{feature.text}</p>
          </article>
        </Reveal>
      ))}
    </div>
  )
}

export default async function SolutionPage({ params }: Props) {
  const solution = getSolution((await params).slug)
  if (!solution) notFound()

  const Mockup = mockups[solution.tone]
  const others = solutions.filter((other) => other.slug !== solution.slug)

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink-900 pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="shell grid items-center gap-14 lg:grid-cols-2">
          <div>
            <nav aria-label="Fil d'Ariane">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/60">
                <li>
                  <Link href="/" className="transition-colors hover:text-white">Accueil</Link>
                </li>
                <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
                <li>
                  <Link href="/#solutions" className="transition-colors hover:text-white">Solutions</Link>
                </li>
                <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
                <li aria-current="page" className="text-white/90">{solution.name}</li>
              </ol>
            </nav>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm font-medium text-white/85"
            >
              <solution.icon aria-hidden="true" className="size-4 text-gold-300" />
              {solution.sector}
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease }}
              className="mt-6 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl"
            >
              {solution.name}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease }}
              className="mt-5 font-display text-xl leading-snug font-medium text-balance text-gold-300 sm:text-2xl"
            >
              {solution.headline}
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.24, ease }}
              className="mt-5 max-w-xl text-lg leading-relaxed text-pretty text-white/70"
            >
              {solution.intro}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.32, ease }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <Button render={<Link href={`/contact?solution=${solution.slug}`} />} className={`group ${buttonStyles.primary}`}>
                Demander une démonstration
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Button>
              <Button render={<a href="#fonctionnalites" />} className={buttonStyles.ghost}>
                Voir les fonctionnalités
              </Button>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease }}
            className="relative"
          >
            <div className="relative aspect-16/11 overflow-hidden rounded-[2rem] border border-white/10 bg-ink-950">
              <SolutionVisual solution={solution} variant="hero" eager sizes="(min-width: 1024px) 40rem, 100vw" />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-sand-50 py-24 sm:py-28">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-3xl bg-white p-8 ring-1 ring-ink-950/6 sm:p-10">
              <h2 className="font-display text-sm font-semibold tracking-wide text-ember-500 uppercase">01 · Le défi</h2>
              <p className="mt-5 font-display text-lg leading-relaxed text-pretty text-ink-950 sm:text-xl">
                {solution.challenge}
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="relative h-full overflow-hidden rounded-3xl bg-ink-950 p-8 text-white sm:p-10">
              <h2 className="relative font-display text-sm font-semibold tracking-wide text-gold-300 uppercase">02 · Notre réponse</h2>
              <p className="relative mt-5 font-display text-lg leading-relaxed text-pretty sm:text-xl">{solution.approach}</p>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink-950 py-24 sm:py-32">
        <div className="shell relative grid items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              tone="dark"
              eyebrow="La plateforme en action"
              title="Ce que voient vos équipes au quotidien"
              intro="Un aperçu de l'interface. La démonstration se fait sur vos propres cas d'usage, avec vos équipes."
            />
            <Reveal delay={0.1}>
              <ul className="mt-8 space-y-3">
                {solution.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-white/85">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300">
                      <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Mockup />
          </Reveal>
        </div>
      </section>

      <section id="fonctionnalites" className="bg-sand-50 py-24 sm:py-32">
        <div className="shell">
          {solution.tracks ? (
            <>
              <SectionHeading
                eyebrow="Garanties de confidentialité"
                title="Une IA qui respecte la confidentialité des données publiques"
                intro="Quatre principes appliqués à chacun de nos projets d'intelligence artificielle."
              />
              <div className="mt-12">
                <FeatureGrid features={solution.features} columns="lg:grid-cols-4" />
              </div>
              <div className="mt-20 grid gap-6 lg:grid-cols-2">
                {solution.tracks.map((track, index) => (
                  <Reveal key={track.title} delay={index * 0.1}>
                    <article className="h-full rounded-[2rem] bg-white p-8 ring-1 ring-ink-950/6 sm:p-10">
                      <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950">{track.title}</h2>
                      <p className="mt-3 leading-relaxed text-ink-700/80">{track.lead}</p>
                      <ul className="mt-8 space-y-6">
                        {track.features.map((feature) => (
                          <li key={feature.title} className="flex gap-4">
                            <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${chip}`}>
                              <feature.icon aria-hidden="true" className="size-5" />
                            </span>
                            <span>
                              <span className="block font-semibold text-ink-950">{feature.title}</span>
                              <span className="mt-1 block leading-relaxed text-ink-700/80">{feature.text}</span>
                            </span>
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                ))}
              </div>
            </>
          ) : (
            <>
              <SectionHeading
                eyebrow="Fonctionnalités"
                title="Tout ce dont vos équipes ont besoin"
                intro="Des modules qui se déploient ensemble ou séparément, selon vos priorités."
              />
              <div className="mt-12">
                <FeatureGrid
                  features={solution.features}
                 
                  columns={solution.features.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}
                />
              </div>
            </>
          )}
        </div>
      </section>

      <section className="bg-white py-24 sm:py-32">
        <div className="shell grid gap-6 lg:grid-cols-2">
          <Reveal>
            <article className="h-full rounded-[2rem] border border-ink-950/8 bg-sand-50 p-8 sm:p-10">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950">Notre valeur ajoutée</h2>
              <ul className="mt-7 space-y-4">
                {solution.advantages.map((advantage) => (
                  <li key={advantage} className="flex items-start gap-3 leading-relaxed text-ink-800">
                    <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-ink-950 text-gold-300">
                      <Check aria-hidden="true" className="size-3" strokeWidth={3} />
                    </span>
                    {advantage}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="relative h-full overflow-hidden rounded-[2rem] bg-ink-950 p-8 text-white sm:p-10">
              <h2 className="relative font-display text-2xl font-semibold tracking-tight">Impact attendu</h2>
              <ul className="relative mt-7 space-y-4">
                {solution.impacts.map((impact) => (
                  <li key={impact} className="flex items-start gap-3 leading-relaxed text-white/85">
                    <Target aria-hidden="true" className="mt-1 size-4.5 shrink-0 text-gold-300" />
                    {impact}
                  </li>
                ))}
              </ul>
              <p className="relative mt-8 border-t border-white/10 pt-5 text-sm text-white/60">
                Des objectifs que nous mesurons avec vous dès le projet pilote.
              </p>
            </article>
          </Reveal>
        </div>

        <div className="shell mt-20">
          <Reveal>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-ink-950">Pour qui&nbsp;?</h2>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {solution.audiences.map((audience) => (
                <li
                  key={audience}
                  className="rounded-full border border-ink-950/10 bg-sand-50 px-4 py-2 text-sm font-medium text-ink-800"
                >
                  {audience}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand-50 py-24 sm:py-28">
        <div className="shell">
          <SectionHeading eyebrow="Nos autres solutions" title="Une offre complète pour le Tchad numérique" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((other, index) => (
              <Reveal key={other.slug} delay={index * 0.06} className="h-full">
                <SolutionCard solution={other} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Passons de l'idée au projet pilote."
        text={`Présentez-nous votre contexte : nous préparons une démonstration de la solution « ${solution.name} » sur vos propres cas d'usage.`}
      />
    </>
  )
}
