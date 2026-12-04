"use client"

import { animate, useReducedMotion } from "motion/react"
import { useEffect, useState } from "react"

export const frNumber = new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 1 })

export function useCountUp(
  target: number,
  active: boolean,
  {
    duration = 1.6,
    delay = 0,
    linear = false,
  }: { duration?: number; delay?: number; linear?: boolean } = {},
) {
  const reduce = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    if (reduce) {
      setValue(target)
      return
    }
    const controls = animate(0, target, {
      duration,
      delay,
      ease: linear ? "linear" : [0.2, 0.8, 0.2, 1],
      onUpdate: setValue,
    })
    return () => controls.stop()
  }, [active, target, duration, delay, linear, reduce])

  return value
}
