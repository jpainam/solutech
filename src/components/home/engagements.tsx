import { Handshake, Languages, ShieldCheck, WifiOff } from "lucide-react"
import { Reveal } from "../reveal"
import { SectionHeading } from "../section-heading"

const engagements = [
  {
    icon: ShieldCheck,
    title: "Vos données restent au Tchad",
    text: "Hébergées dans le pays et chiffrées, elles ne dépendent d'aucun service étranger.",
  },
  {
    icon: WifiOff,
    title: "Utilisable hors ligne",
    text: "Les écoles et les centres de santé continuent la saisie sans réseau.",
  },
  {
    icon: Languages,
    title: "En français et en arabe",
    text: "Les interfaces et les formations existent dans les deux langues officielles.",
  },
  {
    icon: Handshake,
    title: "Une équipe sur place",
    text: "Vos interlocuteurs et nos techniciens travaillent dans le pays.",
  },
]

export function Engagements() {
  return (
    <section id="engagements" className="bg-white py-24 sm:py-32">
      <div className="shell">
        <SectionHeading eyebrow="Nos engagements" title="Ce qui ne change pas d'un projet à l'autre" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {engagements.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <article className="group h-full rounded-3xl border border-ink-950/8 bg-sand-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-ink-950/15 hover:shadow-[0_24px_50px_-30px_rgb(21_19_17/0.35)]">
                <span className="grid size-12 place-items-center rounded-2xl bg-ink-950 text-gold-300 transition-transform duration-300 group-hover:-rotate-6">
                  <item.icon aria-hidden="true" className="size-5.5" />
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold text-balance text-ink-950">
                  {item.title}
                </h3>
                <p className="mt-2.5 leading-relaxed text-ink-700/80">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
