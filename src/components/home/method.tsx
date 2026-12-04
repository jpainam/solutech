"use client"

import { FlaskConical, GraduationCap, LifeBuoy, Rocket, SearchCheck } from "lucide-react"
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react"
import { useRef } from "react"
import { SectionHeading } from "../section-heading"

const steps = [
  {
    icon: SearchCheck,
    title: "Diagnostic",
    text: "Analyse des besoins, de l'existant et des contraintes du terrain, avec vos équipes.",
  },
  {
    icon: FlaskConical,
    title: "Projet pilote",
    text: "Un périmètre limité, une province, un hôpital ou une coopérative, pour valider la solution.",
  },
  {
    icon: Rocket,
    title: "Déploiement national",
    text: "Extension progressive, reprise des données et intégration aux systèmes existants.",
  },
  {
    icon: GraduationCap,
    title: "Formation",
    text: "Formation des utilisateurs et des équipes techniques, documentation en français et en arabe.",
  },
  {
    icon: LifeBuoy,
    title: "Exploitation et support",
    text: "Maintenance, supervision et évolutions, avec un engagement de service.",
  },
]

function Step({
  step,
  index,
  progress,
}: {
  step: (typeof steps)[number]
  index: number
  progress: MotionValue<number>
}) {
  const start = index / steps.length
  const lit = useTransform(progress, [start, start + 0.12], [0, 1])
  const fade = useTransform(lit, [0, 1], [0.6, 1])
  return (
    <li className="relative pl-16 lg:pt-20 lg:pl-0">
      <div className="absolute top-0 left-0 grid size-12 place-items-center">
        <span className="absolute inset-0 rounded-2xl border border-ink-950/10 bg-white" />
        <motion.span
          className="absolute inset-0 rounded-2xl bg-ink-950"
          style={{ opacity: lit }}
        />
        <step.icon aria-hidden="true" className="relative size-5 text-gold-500" />
      </div>
      <motion.div style={{ opacity: fade }}>
        <p className="font-display text-sm font-semibold text-gold-700">
          {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-1.5 font-display text-lg font-semibold text-ink-950">{step.title}</h3>
        <p className="mt-2 leading-relaxed text-ink-700/80">{step.text}</p>
      </motion.div>
    </li>
  )
}

export function Method() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 55%"],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })

  return (
    <section id="methode" className="bg-sand-50 py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Notre méthode"
          title="Du diagnostic au déploiement national, pas à pas"
          intro="Chaque projet commence petit, se mesure sur le terrain, puis s'étend. Une démarche éprouvée pour réussir des projets publics d'envergure."
        />
        <div className="relative mt-16">
          <span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-px bg-ink-950/10 lg:right-6 lg:bottom-auto lg:h-px lg:w-auto"
          />
          <motion.span
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-6 w-px origin-top bg-gold-500 lg:hidden"
            style={{ scaleY: progress }}
          />
          <motion.span
            aria-hidden="true"
            className="absolute top-6 right-6 left-6 hidden h-px origin-left bg-gold-500 lg:block"
            style={{ scaleX: progress }}
          />
          <ol ref={ref} className="relative grid gap-12 lg:grid-cols-5 lg:gap-8">
            {steps.map((step, index) => (
              <Step key={step.title} step={step} index={index} progress={progress} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
