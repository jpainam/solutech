"use client"

import { BatteryMedium, CheckCircle2, Wind } from "lucide-react"
import { motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { MockWindow } from "./mock-window"
import { frNumber, useCountUp } from "./use-count-up"

const COLS = 12
const ROWS = 6
const DURATION = 7
const TOTAL = ROWS * (COLS - 1) + (ROWS - 1)

const palette = [
  { color: "#c4683f", label: "Stress élevé" },
  { color: "#e3a83a", label: "Stress modéré" },
  { color: "#a7b46f", label: "Végétation saine" },
  { color: "#6b8a42", label: "Très vigoureuse" },
]

const cells = Array.from({ length: ROWS * COLS }, (_, index) => {
  const row = Math.floor(index / COLS)
  const col = index % COLS
  const wave = 0.55 + 0.32 * Math.sin(col / 2.1 + 0.6) * Math.cos(row / 1.6 - 0.4)
  const grain = ((col * 37 + row * 91) % 17) / 17 - 0.5
  const value = wave + grain * 0.22
  const level = value < 0.34 ? 0 : value < 0.52 ? 1 : value < 0.72 ? 2 : 3
  const offset = row % 2 === 0 ? col : COLS - 1 - col
  const distance = row * COLS + offset
  return { id: `${row}-${col}`, color: palette[level].color, delay: (distance / TOTAL) * DURATION }
})

const waypoints = Array.from({ length: ROWS }, (_, row) =>
  row % 2 === 0
    ? [
        [0, row],
        [COLS - 1, row],
      ]
    : [
        [COLS - 1, row],
        [0, row],
      ],
).flat() as [number, number][]

const times = waypoints.map((_, index) => {
  const row = Math.floor(index / 2)
  return (row * COLS + (index % 2) * (COLS - 1)) / TOTAL
})
const lefts = waypoints.map(([col]) => `${((col + 0.5) / COLS) * 100}%`)
const tops = waypoints.map(([, row]) => `${((row + 0.5) / ROWS) * 100}%`)

export function DroneMission() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const reduce = useReducedMotion()
  const [done, setDone] = useState(false)
  const area = useCountUp(18, inView, { duration: DURATION, linear: true })
  const battery = 78 - useCountUp(17, inView, { duration: DURATION, linear: true })

  useEffect(() => {
    if (!inView) return
    const timer = window.setTimeout(() => setDone(true), reduce ? 0 : DURATION * 1000 + 300)
    return () => window.clearTimeout(timer)
  }, [inView, reduce])

  return (
    <MockWindow
      ref={ref}
      title="Mission A-12 · Sorgho · parcelle de 18 ha"
      label="Aperçu d'une mission de drone agricole avec carte de santé des cultures, avec des données de démonstration"
    >
      <div className="grid gap-4 sm:grid-cols-[1.55fr_1fr]">
        <div>
          <div className="relative grid grid-cols-12 gap-[3px] rounded-xl bg-white/3 p-2 ring-1 ring-white/6">
            {cells.map((cell) => (
              <span
                key={cell.id}
                className="aspect-square rounded-[3px] bg-white/5 transition-colors duration-500"
                style={
                  inView
                    ? {
                        backgroundColor: `${cell.color}a6`,
                        transitionDelay: reduce ? "0s" : `${cell.delay}s`,
                      }
                    : undefined
                }
              />
            ))}
            <div className="pointer-events-none absolute inset-2">
              <motion.div
                className="absolute size-9 -translate-x-1/2 -translate-y-1/2"
                initial={{ left: lefts[0], top: tops[0] }}
                animate={
                  inView
                    ? reduce
                      ? { left: lefts.at(-1), top: tops.at(-1) }
                      : { left: lefts, top: tops }
                    : undefined
                }
                transition={{ duration: reduce ? 0 : DURATION, times, ease: "linear" }}
              >
                <svg viewBox="0 0 36 36" className="size-full drop-shadow-[0_4px_10px_rgb(0_0_0/0.6)]">
                  <g stroke="#ebdfca" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M18 18 8 8M18 18 28 8M18 18 8 28M18 18 28 28" />
                  </g>
                  {[
                    [8, 8],
                    [28, 8],
                    [8, 28],
                    [28, 28],
                  ].map(([x, y]) => (
                    <g key={`${x}-${y}`}>
                      <circle cx={x} cy={y} r="6.5" fill="white" fillOpacity="0.15" />
                      <g className="anim-rotor">
                        <rect x={x - 6} y={y - 1} width="12" height="2" rx="1" fill="white" />
                      </g>
                    </g>
                  ))}
                  <rect x="13" y="13" width="10" height="10" rx="3" fill="#fbf8f3" />
                  <circle cx="18" cy="18" r="1.6" fill="#f2b544" />
                </svg>
              </motion.div>
            </div>
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5">
            {palette.map((entry) => (
              <li key={entry.label} className="flex items-center gap-1.5 text-[0.68rem] text-white/60">
                <span className="size-2.5 rounded-[3px]" style={{ backgroundColor: entry.color }} />
                {entry.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="rounded-xl bg-white/4 p-3 ring-1 ring-white/6">
            <p className="text-[0.7rem] text-white/60">Surface traitée</p>
            <p className="mt-1 text-xl font-semibold text-white tabular-nums">
              {frNumber.format(Math.round(area * 10) / 10)} <span className="text-sm text-white/60">ha</span>
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-olive-400"
                style={{ width: `${(area / 18) * 100}%` }}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-white/4 p-3 ring-1 ring-white/6">
              <BatteryMedium className="size-4 text-olive-300" />
              <p className="mt-1.5 text-[0.95rem] font-semibold text-white tabular-nums">{Math.round(battery)}&nbsp;%</p>
              <p className="text-[0.66rem] text-white/55">Batterie</p>
            </div>
            <div className="rounded-xl bg-white/4 p-3 ring-1 ring-white/6">
              <Wind className="size-4 text-sand-300" />
              <p className="mt-1.5 text-[0.95rem] font-semibold text-white">9 km/h</p>
              <p className="text-[0.66rem] text-white/55">Vent</p>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={done ? { opacity: 1, y: 0 } : undefined}
            className="flex items-center gap-2 rounded-xl bg-olive-400/10 p-3 text-[0.75rem] font-medium text-olive-300 ring-1 ring-olive-400/25"
          >
            <CheckCircle2 className="size-4 shrink-0" />
            Mission terminée · rapport NDVI généré
          </motion.div>
        </div>
      </div>
    </MockWindow>
  )
}
