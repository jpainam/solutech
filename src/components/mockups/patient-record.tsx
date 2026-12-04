"use client"

import { BellRing, Check, LockKeyhole } from "lucide-react"
import { motion, useInView } from "motion/react"
import { useRef } from "react"
import { MockWindow } from "./mock-window"

const vitals = [
  { label: "Tension", value: "12/8", trend: "M0 14 8 12 16 13 24 9 32 11 40 8 48 10" },
  { label: "Température", value: "37,2 °C", trend: "M0 9 8 10 16 8 24 11 32 9 40 10 48 9" },
  { label: "SpO₂", value: "98 %", trend: "M0 8 8 7 16 9 24 7 32 8 40 6 48 7" },
  { label: "Pouls", value: "76 bpm", trend: "M0 10 6 10 10 3 14 16 18 10 30 10 34 4 38 15 42 10 48 10" },
]

const journey = [
  { time: "08:12", title: "Admission", detail: "Hôpital de district · Mongo" },
  { time: "08:40", title: "Consultation", detail: "Médecine générale" },
  { time: "09:25", title: "Laboratoire", detail: "Goutte épaisse : négatif" },
  { time: "10:05", title: "Pharmacie", detail: "Traitement délivré" },
]

export function PatientRecord() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })

  return (
    <MockWindow
      ref={ref}
      title="Dossier patient unique"
      label="Aperçu d'un dossier médical électronique, avec des données de démonstration"
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="grid size-11 place-items-center rounded-full bg-clay-400/20 text-sm font-semibold text-clay-300">
          HA
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-base font-semibold text-white">Halimé A.</p>
          <p className="text-[0.72rem] text-white/60">34 ans · Femme · N° DPU-2026-00481</p>
        </div>
        <div className="flex gap-1.5">
          <span className="rounded-full bg-white/8 px-2.5 py-1 text-[0.68rem] font-semibold text-white/80">Groupe O+</span>
          <span className="rounded-full bg-gold-400/15 px-2.5 py-1 text-[0.68rem] font-semibold text-gold-300">Allergie : pénicilline</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {vitals.map((vital, index) => (
          <div key={vital.label} className="rounded-xl bg-white/4 p-3 ring-1 ring-white/6">
            <p className="text-[0.7rem] text-white/60">{vital.label}</p>
            <p className="mt-1 text-[0.95rem] font-semibold text-white">{vital.value}</p>
            <svg viewBox="0 0 48 18" className="mt-1.5 h-4 w-full" preserveAspectRatio="none">
              <motion.path
                d={vital.trend}
                fill="none"
                stroke="#df9473"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : undefined}
                transition={{ duration: 1.2, delay: 0.2 + index * 0.12 }}
              />
            </svg>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl bg-white/3 p-3.5 ring-1 ring-white/6">
        <p className="text-[0.72rem] font-medium text-white/70">Parcours du jour</p>
        <ol className="relative mt-3 space-y-3 before:absolute before:top-2 before:bottom-2 before:left-[0.6875rem] before:w-px before:bg-white/10">
          {journey.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 6 }}
              animate={inView ? { opacity: 1, y: 0 } : undefined}
              transition={{ delay: 0.5 + index * 0.35, duration: 0.45 }}
              className="relative flex items-center gap-3"
            >
              <span className="relative grid size-[1.375rem] shrink-0 place-items-center rounded-full bg-olive-400 text-ink-950">
                <Check className="size-3" strokeWidth={3} />
              </span>
              <span className="w-10 shrink-0 text-[0.7rem] text-white/50 tabular-nums">{step.time}</span>
              <span className="min-w-0 text-[0.78rem]">
                <span className="font-medium text-white">{step.title}</span>
                <span className="text-white/60"> · {step.detail}</span>
              </span>
            </motion.li>
          ))}
          <motion.li
            initial={{ opacity: 0, y: 6 }}
            animate={inView ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.5 + journey.length * 0.35, duration: 0.45 }}
            className="relative flex items-center gap-3"
          >
            <span className="relative grid size-[1.375rem] shrink-0 place-items-center rounded-full bg-gold-400/20 text-gold-300 ring-1 ring-gold-400/40">
              <BellRing className="size-3" />
            </span>
            <span className="w-10 shrink-0 text-[0.7rem] text-white/50">J+14</span>
            <span className="text-[0.78rem] text-gold-300">Rappel SMS programmé · contrôle</span>
          </motion.li>
        </ol>
      </div>

      <p className="mt-3 flex items-center gap-2 text-[0.7rem] text-white/55">
        <LockKeyhole className="size-3.5 text-gold-300" />
        Accès journalisé · réservé aux soignants habilités
      </p>
    </MockWindow>
  )
}
