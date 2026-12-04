"use client"

import { motion, useReducedMotion } from "motion/react"
import { chadMap } from "@/content/chad-map"

type Point = { x: number; y: number }

const [capital, ...towns] = chadMap.cities
const labelled = chadMap.cities.filter((city) => city.label)

function arc(from: Point, to: Point) {
  const dx = to.x - from.x
  const dy = to.y - from.y
  const length = Math.hypot(dx, dy)
  let nx = -dy / length
  let ny = dx / length
  if (ny > 0) {
    nx = -nx
    ny = -ny
  }
  const bend = length * 0.2
  const cx = (from.x + to.x) / 2 + nx * bend
  const cy = (from.y + to.y) / 2 + ny * bend
  return `M${from.x} ${from.y}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x} ${to.y}`
}

const routes = towns.map((town) => ({ ...town, d: arc(capital, town) }))

export function NetworkLayer() {
  const reduce = useReducedMotion()

  return (
    <>
      <g fill="none" stroke="var(--color-sand-50)" strokeLinecap="round">
        {routes.map((route, index) => (
          <motion.path
            key={route.name}
            d={route.d}
            strokeWidth={route.label ? 1.6 : 1}
            initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: route.label ? 0.95 : 0.5 }}
            transition={{
              duration: 1.4,
              delay: 1.1 + index * 0.07,
              ease: "easeInOut",
            }}
          />
        ))}
      </g>

      {reduce
        ? null
        : routes
            .filter((route) => route.label)
            .map((route, index) => {
              const begin = `${3 + index * 0.45}s`
              return (
                <circle key={route.name} r="2.8" fill="var(--color-sand-50)" visibility="hidden">
                  <set attributeName="visibility" to="visible" begin={begin} />
                  <animateMotion dur={`${2.6 + index * 0.35}s`} begin={begin} repeatCount="indefinite" path={route.d} />
                </circle>
              )
            })}

      {routes.map((route, index) => (
        <motion.g
          key={route.name}
          initial={{ opacity: 0, scale: reduce ? 1 : 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5 + index * 0.07, duration: 0.5 }}
        >
          {route.label ? (
            <circle
              cx={route.x}
              cy={route.y}
              r="4"
              fill="none"
              stroke="var(--color-sand-50)"
              className="anim-pulse-ring"
              style={{ animationDelay: `${index * 0.35}s` }}
            />
          ) : null}
          <circle
            cx={route.x}
            cy={route.y}
            r={route.label ? 4 : 2.6}
            fill="var(--color-sand-50)"
            stroke="var(--color-ink-900)"
            strokeWidth="1.5"
          />
        </motion.g>
      ))}

      <circle
        cx={capital.x}
        cy={capital.y}
        r="7"
        fill="none"
        stroke="var(--color-gold-400)"
        strokeWidth="1.5"
        className="anim-pulse-ring"
      />
      <circle
        cx={capital.x}
        cy={capital.y}
        r="6"
        fill="var(--color-gold-400)"
        stroke="white"
        strokeWidth="2"
      />

      {labelled.map((city, index) => (
        <motion.text
          key={city.name}
          x={city.x + 10}
          y={city.y + 4}
          className="fill-white font-sans text-[11px] font-semibold"
          stroke="var(--color-ink-900)"
          strokeWidth={3}
          strokeLinejoin="round"
          paintOrder="stroke"
          fillOpacity={city.name === capital.name ? 1 : 0.85}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 + index * 0.12 }}
        >
          {city.name}
        </motion.text>
      ))}
    </>
  )
}
