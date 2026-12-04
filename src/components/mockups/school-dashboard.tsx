"use client"

import { CloudUpload, FileCheck2, UserPlus } from "lucide-react"
import { motion, useInView } from "motion/react"
import { useRef } from "react"
import { MockWindow } from "./mock-window"
import { frNumber, useCountUp } from "./use-count-up"

const attendance = [86, 88, 85, 90, 91, 89, 92, 90, 93, 91, 94, 92]

const feed = [
  { icon: CloudUpload, place: "École primaire · Koumra", event: "Effectifs transmis", time: "il y a 2 min" },
  { icon: FileCheck2, place: "Lycée · Bol", event: "Notes du 1er trimestre", time: "il y a 9 min" },
  { icon: UserPlus, place: "CEG · Abéché", event: "3 enseignants affectés", time: "il y a 14 min" },
]

function Kpi({ label, value, suffix, active, delay }: { label: string; value: number; suffix?: string; active: boolean; delay: number }) {
  const current = useCountUp(value, active, { delay })
  return (
    <div className="rounded-xl bg-white/4 p-3 ring-1 ring-white/6">
      <p className="text-[0.7rem] text-white/60">{label}</p>
      <p className="mt-1 text-lg font-semibold text-white tabular-nums">
        {frNumber.format(Math.round(current))}
        {suffix}
      </p>
    </div>
  )
}

export function SchoolDashboard() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })

  return (
    <MockWindow
      ref={ref}
      title="Gestion scolaire · Vue nationale"
      label="Aperçu du tableau de bord national de gestion scolaire, avec des données de démonstration"
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        <Kpi label="Établissements" value={1248} active={inView} delay={0} />
        <Kpi label="Élèves" value={186420} active={inView} delay={0.1} />
        <Kpi label="Enseignants" value={4315} active={inView} delay={0.2} />
        <Kpi label="Présence" value={92} suffix=" %" active={inView} delay={0.3} />
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-[1.6fr_1fr]">
        <div className="rounded-xl bg-white/4 p-3.5 ring-1 ring-white/6">
          <p className="text-[0.72rem] font-medium text-white/70">Présence des élèves · 12 semaines</p>
          <div className="mt-3 flex h-28 items-end gap-1.5">
            {attendance.map((value, index) => (
              <motion.div
                key={`week-${index + 1}`}
                className="flex-1 origin-bottom rounded-t-[3px] bg-gold-400/85"
                style={{ height: `${(value - 70) * 3.4}%` }}
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : undefined}
                transition={{ duration: 0.8, delay: 0.25 + index * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
              />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-3 rounded-xl bg-white/4 p-3.5 ring-1 ring-white/6 sm:flex-col sm:justify-center">
          <svg viewBox="0 0 64 64" className="size-20 shrink-0 -rotate-90">
            <circle cx="32" cy="32" r="24" fill="none" stroke="rgb(255 255 255 / 0.1)" strokeWidth="8" />
            <motion.circle
              cx="32"
              cy="32"
              r="24"
              fill="none"
              stroke="#f2b544"
              strokeWidth="8"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={inView ? { pathLength: 0.48 } : undefined}
              transition={{ duration: 1.4, delay: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </svg>
          <div className="sm:text-center">
            <p className="text-lg font-semibold text-white">48&nbsp;%</p>
            <p className="text-[0.7rem] text-white/60">de filles scolarisées</p>
          </div>
        </div>
      </div>

      <ul className="mt-3 space-y-1.5">
        {feed.map((item, index) => (
          <motion.li
            key={item.place}
            initial={{ opacity: 0, x: -10 }}
            animate={inView ? { opacity: 1, x: 0 } : undefined}
            transition={{ delay: 0.8 + index * 0.18, duration: 0.5 }}
            className="flex items-center gap-3 rounded-lg px-2.5 py-2 odd:bg-white/3"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-gold-400/15 text-gold-300">
              <item.icon className="size-3.5" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.78rem] font-medium text-white">{item.place}</span>
              <span className="block truncate text-[0.7rem] text-white/60">{item.event}</span>
            </span>
            <span className="shrink-0 text-[0.68rem] text-white/50">{item.time}</span>
          </motion.li>
        ))}
      </ul>
    </MockWindow>
  )
}
