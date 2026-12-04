import { Button } from "@ui-sdk/react/button"
import { ArrowDown, ArrowRight } from "lucide-react"
import Link from "next/link"
import type { CSSProperties } from "react"
import { Fragment } from "react"
import { buttonStyles } from "@/lib/styles"
import { ChadNetwork } from "./chad-network"
import { SahelHorizon } from "./sahel-horizon"

const lead = ["Nous", "équipons", "l'État", "et", "les", "entreprises"]
const accent = ["du", "Tchad."]

const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as CSSProperties

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-24 lg:pt-32">
      <SahelHorizon />

      <div className="shell grid items-center gap-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        <div>
          <p className="anim-rise inline-flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            Entreprise tchadienne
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
                <span className="anim-rise inline-block text-gold-400" style={delay(0.46 + index * 0.06)}>
                  {text}
                </span>{" "}
              </Fragment>
            ))}
          </h1>

          <p
            className="anim-rise mt-7 max-w-xl text-lg leading-relaxed text-pretty text-white/75"
            style={delay(0.6)}
          >
            Drones agricoles, gestion scolaire, hospitalière, domaniale et
            douanière, intelligence artificielle et cloud privé&nbsp;: nous
            déployons tout sur place, et vos données ne quittent pas le pays.
          </p>

          <div className="anim-rise mt-10 flex flex-wrap gap-3" style={delay(0.75)}>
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
        </div>

        <ChadNetwork />
      </div>

      <a
        href="#solutions"
        aria-label="Faire défiler vers les solutions"
        className="anim-rise absolute bottom-7 left-1/2 hidden -translate-x-1/2 rounded-full border border-white/15 p-2.5 text-white/60 transition-colors hover:text-white lg:block"
        style={delay(1.4)}
      >
        <ArrowDown aria-hidden="true" className="size-4" />
      </a>
    </section>
  )
}
