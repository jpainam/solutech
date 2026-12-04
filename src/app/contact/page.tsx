import { Mail, MapPin, Phone } from "lucide-react"
import type { Metadata } from "next"
import { ContactForm } from "@/components/contact-form"
import { Reveal } from "@/components/reveal"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Demandez une démonstration des solutions SoluTech TD : drones agricoles, gestion scolaire, hospitalière, domaniale et douanière, intelligence artificielle et cloud souverain.",
  alternates: { canonical: "/contact" },
}

const nextSteps = [
  "Nous étudions votre demande et revenons vers vous.",
  "Nous organisons une démonstration adaptée à votre contexte.",
  "Nous vous proposons une démarche, du diagnostic au projet pilote.",
]

export default function ContactPage() {
  const { email, phone, city } = site.contact
  return (
    <section className="bg-ink-900 pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="shell grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-gold-300 uppercase">
            <span aria-hidden="true" className="h-px w-6 bg-current" />
            Contact
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.05] font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            Parlons de votre projet
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-pretty text-white/70">
            Ministère, agence publique, entreprise ou partenaire&nbsp;: décrivez
            votre besoin. Nous revenons vers vous pour organiser une
            démonstration sur vos propres cas d&apos;usage.
          </p>

          <h2 className="mt-12 font-display text-lg font-semibold text-white">Et ensuite&nbsp;?</h2>
          <ol className="mt-5 space-y-4">
            {nextSteps.map((step, index) => (
              <li key={step} className="flex items-start gap-4 text-white/75">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/15 font-display text-sm font-semibold text-gold-300">
                  {index + 1}
                </span>
                <span className="pt-1">{step}</span>
              </li>
            ))}
          </ol>

          <ul className="mt-12 space-y-3 border-t border-white/10 pt-8 text-white/80">
            <li className="flex items-center gap-3">
              <Mail aria-hidden="true" className="size-4.5 text-gold-300" />
              <a href={`mailto:${email}`} className="transition-colors hover:text-white">
                {email}
              </a>
            </li>
            {phone ? (
              <li className="flex items-center gap-3">
                <Phone aria-hidden="true" className="size-4.5 text-gold-300" />
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="transition-colors hover:text-white">
                  {phone}
                </a>
              </li>
            ) : null}
            <li className="flex items-center gap-3">
              <MapPin aria-hidden="true" className="size-4.5 text-gold-300" />
              {city}
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[2rem] bg-sand-50 p-6 text-ink-950 sm:p-10">
            <h2 className="font-display text-2xl font-semibold tracking-tight">Demande de démonstration</h2>
            <p className="mt-2 text-sm text-ink-700/75">
              Les champs marqués d&apos;un astérisque (*) sont obligatoires.
            </p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
