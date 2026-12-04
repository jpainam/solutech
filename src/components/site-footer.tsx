import { Mail, MapPin, Phone } from "lucide-react"
import Link from "next/link"
import { mainNav, site } from "@/content/site"
import { solutions } from "@/content/solutions"
import { FlagBar } from "./flag-bar"
import { Logo } from "./logo"

export function SiteFooter() {
  const { email, phone, city } = site.contact
  return (
    <footer className="relative bg-ink-950 text-white">
      <FlagBar />
      <div className="shell grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div className="max-w-sm">
          <Link href="/" aria-label="SoluTech TD, retour à l'accueil" className="inline-block rounded-lg">
            <Logo />
          </Link>
          <p className="mt-5 text-sm leading-relaxed text-white/60">
            {site.tagline}. Drones agricoles, éducation, santé, intelligence
            artificielle et cloud, conçus pour les réalités du pays.
          </p>
        </div>

        <nav aria-label="Solutions">
          <p className="text-xs font-semibold tracking-[0.2em] text-white/55 uppercase">
            Solutions
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {solutions.map((solution) => (
              <li key={solution.slug}>
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {solution.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Entreprise">
          <p className="text-xs font-semibold tracking-[0.2em] text-white/55 uppercase">
            Entreprise
          </p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-white/55 uppercase">
            Contact
          </p>
          <ul className="mt-4 space-y-3 text-sm text-white/70">
            <li className="flex items-center gap-3">
              <Mail aria-hidden="true" className="size-4 text-gold-300" />
              <a href={`mailto:${email}`} className="transition-colors hover:text-white">
                {email}
              </a>
            </li>
            {phone ? (
              <li className="flex items-center gap-3">
                <Phone aria-hidden="true" className="size-4 text-gold-300" />
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="transition-colors hover:text-white">
                  {phone}
                </a>
              </li>
            ) : null}
            <li className="flex items-center gap-3">
              <MapPin aria-hidden="true" className="size-4 text-gold-300" />
              {city}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="shell flex flex-col gap-2 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SoluTech TD. Tous droits réservés.</p>
          <p>Solutions technologiques souveraines · Tchad</p>
        </div>
      </div>
    </footer>
  )
}
