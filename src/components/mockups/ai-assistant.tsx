"use client"

import { LockKeyhole, ScrollText, SendHorizontal, Sparkles } from "lucide-react"
import { motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { MockWindow } from "./mock-window"

const answer =
  "Voici l'essentiel :\n1. La réunion de coordination est fixée au 12 mars.\n2. Chaque direction transmet son budget avant le 5 mars.\n3. Les congés sont suspendus pendant les examens."

function useTyping(text: string, active: boolean, delay: number) {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!active) return
    if (reduce) {
      setCount(text.length)
      return
    }
    let interval: number | undefined
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((current) => {
          if (current >= text.length) {
            window.clearInterval(interval)
            return current
          }
          return current + 2
        })
      }, 28)
    }, delay * 1000)
    return () => {
      window.clearTimeout(start)
      window.clearInterval(interval)
    }
  }, [active, text, delay, reduce])

  return { shown: text.slice(0, count), done: count >= text.length }
}

function Bubble({
  from,
  show,
  delay,
  dir,
  children,
}: {
  from: "user" | "assistant"
  show: boolean
  delay: number
  dir?: "rtl"
  children: React.ReactNode
}) {
  const user = from === "user"
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={show ? { opacity: 1, y: 0 } : undefined}
      transition={{ delay, duration: 0.45 }}
      className={user ? "flex justify-end" : "flex gap-2.5"}
    >
      {user ? null : (
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300">
          <Sparkles className="size-3.5" />
        </span>
      )}
      <div
        dir={dir}
        lang={dir === "rtl" ? "ar" : undefined}
        className={
          user
            ? "max-w-[85%] rounded-2xl rounded-br-md bg-ink-700 px-3.5 py-2.5 text-[0.8rem] leading-relaxed text-white"
            : "max-w-[88%] rounded-2xl rounded-tl-md bg-white/6 px-3.5 py-2.5 text-[0.8rem] leading-relaxed whitespace-pre-line text-white/90 ring-1 ring-white/8"
        }
      >
        {children}
      </div>
    </motion.div>
  )
}

export function AiAssistant() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.35 })
  const typing = useTyping(answer, inView, 1.2)

  return (
    <MockWindow
      ref={ref}
      title="Assistant souverain · hébergé au Tchad"
      label="Aperçu d'un assistant d'intelligence artificielle souverain répondant en français et en arabe, avec des données de démonstration"
    >
      <div className="space-y-3">
        <Bubble from="user" show={inView} delay={0.2}>
          Résume cette note de service en trois points.
        </Bubble>
        <Bubble from="assistant" show={inView} delay={0.9}>
          <span className="grid">
            <span className="invisible col-start-1 row-start-1">{answer}</span>
            <span className="col-start-1 row-start-1">
              {typing.shown}
              {typing.done ? null : (
                <span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 animate-caret bg-gold-300" />
              )}
            </span>
          </span>
        </Bubble>
        <Bubble from="user" show={typing.done} delay={0.3} dir="rtl">
          ترجم هذا الملخص إلى العربية
        </Bubble>
        <Bubble from="assistant" show={typing.done} delay={1} dir="rtl">
          بالتأكيد، إليك الملخص باللغة العربية…
        </Bubble>
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/4 px-3.5 py-2.5 ring-1 ring-white/8">
        <span className="flex-1 text-[0.78rem] text-white/50">Posez votre question…</span>
        <span className="grid size-7 place-items-center rounded-lg bg-gold-400/15 text-gold-300">
          <SendHorizontal className="size-3.5" />
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[0.68rem] text-white/70 ring-1 ring-white/8">
          <LockKeyhole className="size-3 text-gold-300" />
          Aucune donnée ne quitte le Tchad
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[0.68rem] text-white/70 ring-1 ring-white/8">
          <ScrollText className="size-3 text-gold-300" />
          Journal d&apos;audit activé
        </span>
      </div>
    </MockWindow>
  )
}
