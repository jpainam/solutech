import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@ui-sdk/react/accordion"
import { Button } from "@ui-sdk/react/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { faq } from "@/content/faq"
import { buttonStyles } from "@/lib/styles"
import { Reveal } from "../reveal"
import { SectionHeading } from "../section-heading"

export function Faq() {
  return (
    <section id="faq" className="bg-white py-24 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="Questions fréquentes"
            title="Vos questions, nos réponses"
            intro="Souveraineté, déploiement, langues, propriété des données : l'essentiel de ce que nous demandent ministères et entreprises."
          />
          <Reveal className="mt-9" delay={0.1}>
            <Button render={<Link href="/contact" />} className={buttonStyles.dark}>
              Poser une autre question
            </Button>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Accordion
            aria-label="Questions fréquentes"
            defaultValue={[faq[0].id]}
            hiddenUntilFound
            className="divide-y divide-ink-950/10 border-y border-ink-950/10"
          >
            {faq.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionHeader>
                  <AccordionTrigger className="group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold text-ink-950 transition-colors hover:text-gold-700">
                    {item.question}
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-ink-950/10 transition duration-300 group-data-open:rotate-45 group-data-open:border-ink-950 group-data-open:bg-ink-950 group-data-open:text-white">
                      <Plus aria-hidden="true" className="size-4" />
                    </span>
                  </AccordionTrigger>
                </AccordionHeader>
                <AccordionPanel>
                  <p className="pr-12 pb-6 leading-relaxed text-ink-700/80">{item.answer}</p>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}
