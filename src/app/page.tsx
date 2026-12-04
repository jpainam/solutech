import { CtaBand } from "@/components/cta-band"
import { Engagements } from "@/components/home/engagements"
import { Faq } from "@/components/home/faq"
import { Hero } from "@/components/home/hero"
import { Marquee } from "@/components/home/marquee"
import { Method } from "@/components/home/method"
import { Showcase } from "@/components/home/showcase"
import { SolutionsGrid } from "@/components/home/solutions-grid"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <SolutionsGrid />
      <Showcase />
      <Engagements />
      <Method />
      <Faq />
      <CtaBand />
    </>
  )
}
