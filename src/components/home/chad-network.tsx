import type { CSSProperties } from "react"
import { chadMap } from "@/content/chad-map"
import { NetworkLayer } from "./network-layer"

// The flag's own blue (#002664) disappears on the dark hero, so the map uses a lighter tint of it.
const bands = ["#2c5fb4", "var(--color-flag-yellow)", "var(--color-flag-red)"]

const columns = new Map<number, number[]>()
for (const [x, y] of chadMap.dots) columns.set(x, [...(columns.get(x) ?? []), y])

export function ChadNetwork() {
  return (
    <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[25rem]">
      <svg
        viewBox={`0 0 ${chadMap.width} ${chadMap.height}`}
        role="img"
        aria-label="Carte du Tchad aux couleurs du drapeau : un réseau relie N'Djamena aux chefs-lieux des provinces"
        className="relative w-full overflow-visible"
      >
        <path
          d={chadMap.outline}
          fill="rgb(255 255 255 / 0.03)"
          stroke="rgb(255 255 255 / 0.28)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />

        <g strokeWidth="6" strokeLinecap="round">
          {[...columns].map(([x, ys]) => {
            const share = x / chadMap.width
            return (
              <path
                key={x}
                d={ys.map((y) => `M${x} ${y}h0`).join("")}
                stroke={bands[Math.min(2, Math.floor(share * 3))]}
                className="anim-unfurl"
                style={
                  {
                    "--delay": `${(0.2 + share * 1.1).toFixed(2)}s`,
                    "--wave": `${(Math.sin(x / 30) * 10).toFixed(1)}px`,
                  } as CSSProperties
                }
              />
            )
          })}
        </g>

        <NetworkLayer />
      </svg>
    </div>
  )
}
