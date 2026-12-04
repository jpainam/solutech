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

export function ChadNetwork() {
  const reduce = useReducedMotion()

  return (
    <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[25rem]">
      <svg
        viewBox={`0 0 ${chadMap.width} ${chadMap.height}`}
        role="img"
        aria-label="Carte du Tchad : un réseau national relie N'Djamena aux chefs-lieux des provinces"
        className="relative w-full overflow-visible"
      >
        <defs>
          <mask id="chad-reveal">
            <motion.circle
              cx={capital.x}
              cy={capital.y}
              fill="white"
              initial={{ r: reduce ? 760 : 0 }}
              animate={{ r: 760 }}
              transition={{ duration: 2.6, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
            />
          </mask>
          <clipPath id="chad-clip">
            <path d={chadMap.outline} />
          </clipPath>
        </defs>

        <path
          d={chadMap.outline}
          fill="rgb(255 255 255 / 0.03)"
          stroke="rgb(255 255 255 / 0.28)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        <g mask="url(#chad-reveal)">
          {chadMap.dots.map(([x, y, distance]) => (
            <circle
              key={`${x}-${y}`}
              cx={x}
              cy={y}
              r={1.8}
              fill="var(--color-sand-200)"
              opacity={0.14 + (1 - distance) * 0.26}
            />
          ))}
        </g>

        {reduce ? null : (
          <g clipPath="url(#chad-clip)">
            <motion.circle
              cx={capital.x}
              cy={capital.y}
              fill="none"
              stroke="var(--color-gold-300)"
              strokeWidth="1.5"
              initial={{ r: 8, opacity: 0 }}
              animate={{ r: [8, 560], opacity: [0.55, 0] }}
              transition={{
                duration: 5.5,
                delay: 3,
                repeat: Infinity,
                repeatDelay: 1.5,
                ease: "easeOut",
              }}
            />
          </g>
        )}

        <g fill="none" stroke="var(--color-gold-300)" strokeLinecap="round">
          {routes.map((route, index) => (
            <motion.path
              key={route.name}
              d={route.d}
              strokeWidth={route.label ? 1.6 : 1}
              initial={{ pathLength: reduce ? 1 : 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: route.label ? 0.95 : 0.45 }}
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
              .map((route, index) => (
                <circle key={route.name} r="2.8" fill="var(--color-gold-300)">
                  <animateMotion
                    dur={`${2.6 + index * 0.35}s`}
                    begin={`${3 + index * 0.45}s`}
                    repeatCount="indefinite"
                    path={route.d}
                  />
                </circle>
              ))}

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
                stroke="var(--color-gold-300)"
                className="anim-pulse-ring"
                style={{ animationDelay: `${index * 0.35}s` }}
              />
            ) : null}
            <circle
              cx={route.x}
              cy={route.y}
              r={route.label ? 3.8 : 2.4}
              fill={route.label ? "var(--color-gold-300)" : "var(--color-sand-100)"}
              fillOpacity={route.label ? 1 : 0.75}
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
            className="fill-white font-sans text-[11px] font-medium"
            fillOpacity={city.name === capital.name ? 1 : 0.75}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 + index * 0.12 }}
          >
            {city.name}
          </motion.text>
        ))}
      </svg>
    </div>
  )
}
