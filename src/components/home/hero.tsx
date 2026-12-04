import { Button } from "@ui-sdk/react/button"
import { ArrowDown, ArrowRight, Languages, ShieldCheck, WifiOff } from "lucide-react"
import Link from "next/link"
import type { CSSProperties } from "react"
import { Fragment } from "react"
import { buttonStyles } from "@/lib/styles"
import { ChadNetwork } from "./chad-network"
import { SahelHorizon } from "./sahel-horizon"

const lead = ["Bâtir", "le", "Tchad", "numérique,"]
const accent = ["en", "toute", "souveraineté."]

const promises = [
  { icon: ShieldCheck, label: "Données hébergées au Tchad" },
  { icon: Languages, label: "Interfaces en français et en arabe" },
  { icon: WifiOff, label: "Conçu pour le terrain, même hors ligne" },
]

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-24 lg:pt-32">
      <SahelHorizon />

      <div className="shell grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div>
          <p className="anim-rise inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            Tchad · Solutions technologiques souveraines
          </p>

          <h1 className="mt-7 font-display text-[2.7rem] leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-6xl xl:text-7xl">
            {lead.map((text, index) => (
              <Fragment key={text}>
                <span className="anim-rise inline-block" style={delay(0.1 + index * 0.06)}>
                  {text}
                </span>{" "}
              </Fragment>
            ))}
            {accent.map((text, index) => (
              <Fragment key={text}>
                <span className="anim-rise inline-block text-gold-400" style={delay(0.34 + index * 0.06)}>
                  {text}
                </span>{" "}
              </Fragment>
            ))}
          </h1>

          <p
            className="anim-rise mt-7 max-w-xl text-lg leading-relaxed text-pretty text-white/75"
            style={delay(0.55)}
          >
            Drones agricoles, gestion scolaire et hospitalière à l&apos;échelle
            nationale, intelligence artificielle confidentielle et cloud
            gouvernemental&nbsp;: SoluTech TD conçoit, déploie et opère des
            technologies sécurisées pour l&apos;État et les entreprises.
          </p>

          <div className="anim-rise mt-10 flex flex-wrap gap-3" style={delay(0.7)}>
            <Button render={<Link href="/#solutions" />} className={`group ${buttonStyles.primary}`}>
              Découvrir nos solutions
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5"
              />
            </Button>
            <Button render={<Link href="/contact" />} className={buttonStyles.ghost}>
              Demander une démonstration
            </Button>
          </div>

          <ul className="mt-12 grid max-w-xl gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
            {promises.map((promise, index) => (
              <li
                key={promise.label}
                className="anim-rise flex items-start gap-3 text-sm leading-snug text-white/75"
                style={delay(0.85 + index * 0.1)}
              >
                <promise.icon aria-hidden="true" className="mt-0.5 size-4.5 shrink-0 text-gold-300" />
                {promise.label}
              </li>
            ))}
          </ul>
        </div>

        <ChadNetwork />
      </div>

      <a
        href="#solutions"
        aria-label="Faire défiler vers les solutions"
        className="anim-rise absolute bottom-7 left-1/2 hidden -translate-x-1/2 rounded-full border border-white/15 p-2.5 text-white/60 transition-colors hover:text-white lg:block"
        style={delay(1.6)}
      >
        <ArrowDown aria-hidden="true" className="size-4" />
      </a>
    </section>
  )
}
