import { Handshake, LockKeyhole, MapPinned, ShieldCheck, WifiOff } from "lucide-react"
import { Reveal } from "../reveal"
import { SectionHeading } from "../section-heading"

const engagements = [
  {
    icon: ShieldCheck,
    title: "Souveraineté des données",
    text: "Vos données restent au Tchad, sous votre contrôle, dans des formats ouverts et réversibles.",
  },
  {
    icon: MapPinned,
    title: "Échelle nationale",
    text: "Des plateformes pensées pour les 23 provinces, de la capitale jusqu'aux zones rurales.",
  },
  {
    icon: LockKeyhole,
    title: "Sécurité dès la conception",
    text: "Chiffrement, contrôle des accès et traçabilité intégrés à chaque solution.",
  },
  {
    icon: WifiOff,
    title: "Adaptées au terrain",
    text: "Mode hors ligne, faible consommation de données et interfaces en français et en arabe.",
  },
  {
    icon: Handshake,
    title: "Accompagnement local",
    text: "Formation des agents, support de proximité et transfert de compétences aux équipes tchadiennes.",
  },
]

export function Engagements() {
  return (
    <section id="engagements" className="bg-white py-24 sm:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Nos engagements"
          title="Une technologie conçue pour le Tchad, maîtrisée par ses institutions"
          intro="SoluTech TD est une entreprise tchadienne de solutions technologiques. Nos plateformes répondent aux réalités du pays, ses distances, sa connectivité et ses deux langues officielles, et restent sous le contrôle de ceux qui les utilisent."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {engagements.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 0.08}>
              <article className="group h-full rounded-3xl border border-ink-950/8 bg-sand-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-ink-950/15 hover:shadow-[0_24px_50px_-30px_rgb(21_19_17/0.35)]">
                <span className="grid size-12 place-items-center rounded-2xl bg-ink-950 text-gold-300 transition-transform duration-300 group-hover:-rotate-6">
                  <item.icon aria-hidden="true" className="size-5.5" />
                </span>
                <h3 className="mt-6 font-display text-lg font-semibold text-ink-950">
                  {item.title}
                </h3>
                <p className="mt-2.5 leading-relaxed text-ink-700/80">{item.text}</p>
              </article>
            </Reveal>
          ))}
          <Reveal delay={0.16}>
            <figure className="relative h-full overflow-hidden rounded-3xl bg-ink-950 p-7 text-white">
              <span aria-hidden="true" className="mb-6 block h-0.5 w-10 bg-gold-400" />
              <blockquote className="relative font-display text-xl leading-snug font-medium text-balance">
                «&nbsp;Les infrastructures numériques essentielles d&apos;un pays
                doivent être conçues pour ses réalités et maîtrisées par ses
                institutions.&nbsp;»
              </blockquote>
              <figcaption className="relative mt-6 text-sm text-gold-300">
                Notre conviction
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
