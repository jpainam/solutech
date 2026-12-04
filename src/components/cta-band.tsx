import { Button } from "@ui-sdk/react/button"
import { ArrowRight, Mail } from "lucide-react"
import Link from "next/link"
import { site } from "@/content/site"
import { buttonStyles } from "@/lib/styles"
import { Reveal } from "./reveal"

export function CtaBand({
  title = "Construisons ensemble le Tchad numérique.",
  text = "Présentez-nous votre besoin : nous vous proposons une démonstration sur vos propres cas d'usage et une première analyse de votre projet.",
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="bg-ink-950 py-20 sm:py-28">
      <div className="shell">
        <Reveal>
          <div className="rounded-[2rem] border border-white/10 bg-ink-900 px-6 py-14 sm:px-14 sm:py-20">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
                Parlons de votre projet
              </p>
              <h2 className="mt-4 font-display text-3xl leading-[1.1] font-semibold tracking-tight text-balance text-white sm:text-5xl">
                {title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-pretty text-white/70">{text}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button render={<Link href="/contact" />} className={`group ${buttonStyles.primary}`}>
                  Planifier une démonstration
                  <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
                <Button render={<a href={`mailto:${site.contact.email}`} />} className={buttonStyles.ghost}>
                  <Mail aria-hidden="true" className="size-4" />
                  Écrire à {site.contact.email}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
