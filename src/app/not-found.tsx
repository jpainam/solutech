import { Button } from "@ui-sdk/react/button"
import { ArrowLeft, ArrowRight } from "lucide-react"
import Link from "next/link"
import { solutions } from "@/content/solutions"
import { buttonStyles } from "@/lib/styles"

export default function NotFound() {
  return (
    <section className="bg-ink-900 pt-40 pb-28 sm:pt-48 sm:pb-36">
      <div className="shell max-w-3xl text-center">
        <p className="font-display text-7xl font-semibold tracking-tight sm:text-8xl">
          <span className="text-gold-400">404</span>
        </p>
        <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
          Cette page est introuvable
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-pretty text-white/70">
          Le lien est peut-être incomplet, ou la page a été déplacée. Nos solutions restent à portée de clic.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button render={<Link href="/" />} className={`group ${buttonStyles.primary}`}>
            <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-0.5" />
            Retour à l&apos;accueil
          </Button>
          <Button render={<Link href="/contact" />} className={buttonStyles.ghost}>
            Nous contacter
          </Button>
        </div>
        <nav aria-label="Nos solutions" className="mt-16 border-t border-white/10 pt-10">
          <ul className="flex flex-wrap justify-center gap-2.5">
            {solutions.map((solution) => (
              <li key={solution.slug}>
                <Link
                  href={`/solutions/${solution.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 transition-colors hover:border-white/35 hover:text-white"
                >
                  {solution.name}
                  <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}
