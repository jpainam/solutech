"use client"

import { DatabaseBackup, KeyRound, Server, ShieldCheck } from "lucide-react"
import { motion, useInView } from "motion/react"
import { useRef } from "react"
import { MockWindow } from "./mock-window"
import { frNumber, useCountUp } from "./use-count-up"

const services = [
  { name: "Messagerie gouvernementale", status: "Opérationnel" },
  { name: "Plateforme éducation", status: "Opérationnel" },
  { name: "Dossier patient unique", status: "Opérationnel" },
  { name: "Assistant IA souverain", status: "Opérationnel" },
  { name: "Sauvegarde nocturne", status: "Terminée · 02:00" },
]

const traffic =
  "M0 38 C12 34 18 22 30 24 S48 36 60 30 78 12 90 16 108 30 120 26 138 10 150 14 168 28 180 22 198 8 210 12 228 24 240 20"

export function CloudConsole() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const machines = useCountUp(148, inView)
  const storage = useCountUp(412, inView, { delay: 0.2 })

  return (
    <MockWindow
      ref={ref}
      title="Cloud souverain · console d'exploitation"
      label="Aperçu de la console d'un cloud souverain hébergé au Tchad, avec des données de démonstration"
    >
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-white/4 p-3 ring-1 ring-white/6">
          <Server className="size-4 text-gold-300" />
          <p className="mt-1.5 text-lg font-semibold text-white tabular-nums">{Math.round(machines)}</p>
          <p className="text-[0.66rem] text-white/55">Machines virtuelles</p>
        </div>
        <div className="rounded-xl bg-white/4 p-3 ring-1 ring-white/6">
          <DatabaseBackup className="size-4 text-gold-300" />
          <p className="mt-1.5 text-lg font-semibold text-white">3 sites</p>
          <p className="text-[0.66rem] text-white/55">Copies de sauvegarde</p>
        </div>
        <div className="rounded-xl bg-white/4 p-3 ring-1 ring-white/6">
          <ShieldCheck className="size-4 text-olive-300" />
          <p className="mt-1.5 text-lg font-semibold text-white">0</p>
          <p className="text-[0.66rem] text-white/55">Alerte de sécurité</p>
        </div>
      </div>

      <div className="mt-3 rounded-xl bg-white/4 p-3.5 ring-1 ring-white/6">
        <div className="flex items-baseline justify-between text-[0.72rem]">
          <span className="font-medium text-white/70">Stockage chiffré</span>
          <span className="text-white/60 tabular-nums">{frNumber.format(Math.round(storage))} To sur 1 Po</span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full origin-left rounded-full bg-gold-400"
            initial={{ scaleX: 0 }}
            animate={inView ? { scaleX: 0.41 } : undefined}
            transition={{ duration: 1.6, delay: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
          />
        </div>
        <p className="mt-3 text-[0.72rem] font-medium text-white/70">Trafic réseau · 24 h</p>
        <svg viewBox="0 0 240 44" className="mt-1.5 h-11 w-full" preserveAspectRatio="none">
          <motion.path
            d={`${traffic} V44 H0 Z`}
            fill="#f2b544"
            fillOpacity={0.12}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : undefined}
            transition={{ delay: 1, duration: 0.8 }}
          />
          <motion.path
            d={traffic}
            fill="none"
            stroke="#f8d27a"
            strokeWidth="1.8"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={inView ? { pathLength: 1 } : undefined}
            transition={{ duration: 1.6, delay: 0.3 }}
          />
        </svg>
      </div>

      <ul className="mt-3 divide-y divide-white/6 rounded-xl bg-white/3 ring-1 ring-white/6">
        {services.map((service, index) => (
          <motion.li
            key={service.name}
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : undefined}
            transition={{ delay: 0.5 + index * 0.12 }}
            className="flex items-center justify-between gap-3 px-3.5 py-2 text-[0.75rem]"
          >
            <span className="truncate text-white/85">{service.name}</span>
            <span className="flex shrink-0 items-center gap-1.5 text-white/60">
              <span
                className={`size-1.5 rounded-full ${index === services.length - 1 ? "bg-gold-400" : "anim-blink bg-olive-400"}`}
                style={{ animationDelay: `${index * 0.3}s` }}
              />
              {service.status}
            </span>
          </motion.li>
        ))}
      </ul>

      <p className="mt-3 flex items-center gap-2 text-[0.7rem] text-white/55">
        <KeyRound className="size-3.5 text-gold-300" />
        Chiffrement AES-256 · clés gérées au Tchad
      </p>
    </MockWindow>
  )
}
