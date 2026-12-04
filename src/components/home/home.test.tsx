import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"
import { faq } from "@/content/faq"
import { solutions } from "@/content/solutions"
import { Faq } from "./faq"
import { Showcase } from "./showcase"

const bySlug = (slug: string) => solutions.find((solution) => solution.slug === slug)!

test("the showcase has a tab per sector, each showing its own solution", async () => {
  const user = userEvent.setup()
  render(<Showcase />)
  const list = screen.getByRole("tablist", { name: "Choisir un domaine" })
  const tabs = within(list).getAllByRole("tab")
  expect(tabs.map((tab) => tab.textContent)).toEqual([
    "Éducation",
    "Santé",
    "Agriculture",
    "Foncier",
    "Douanes",
    "IA",
    "Cloud",
  ])
  expect(tabs[0]).toHaveAttribute("aria-selected", "true")

  for (const [sector, slug] of [
    ["Éducation", "gestion-scolaire"],
    ["Santé", "gestion-hospitaliere"],
    ["Agriculture", "drones-agricoles"],
    ["Foncier", "gestion-domaniale"],
    ["Douanes", "gestion-douaniere"],
    ["IA", "intelligence-artificielle"],
    ["Cloud", "cloud-souverain"],
  ]) {
    const solution = bySlug(slug)
    await user.click(within(list).getByRole("tab", { name: sector }))
    const panel = screen.getByRole("tabpanel", { name: sector })
    expect(within(panel).getByRole("heading", { level: 3 })).toHaveTextContent(solution.headline)
    expect(within(panel).getByRole("link", { name: `En savoir plus : ${solution.name}` })).toHaveAttribute(
      "href",
      `/solutions/${slug}`,
    )
    expect(within(panel).getByRole("img", { name: /.+/ })).toBeInTheDocument()
  }
  expect(screen.getAllByRole("tabpanel")).toHaveLength(1)
})

test("the FAQ opens on its first answer and opens the others on demand", async () => {
  const user = userEvent.setup()
  render(<Faq />)
  const panel = (answer: string) =>
    screen.getByText(answer.replace(/\s+/g, " ")).closest('[data-slot="accordion-panel"]')
  const first = screen.getByRole("button", { name: faq[0].question })
  const second = screen.getByRole("button", { name: faq[1].question })
  expect(first).toHaveAttribute("aria-expanded", "true")
  expect(panel(faq[0].answer)).not.toHaveAttribute("hidden")
  expect(second).toHaveAttribute("aria-expanded", "false")
  for (const item of faq.slice(1)) {
    expect(panel(item.answer), `${item.id} stays in the page for search engines`).toHaveAttribute("hidden")
  }

  await user.click(second)
  expect(second).toHaveAttribute("aria-expanded", "true")
  expect(panel(faq[1].answer)).not.toHaveAttribute("hidden")
  for (const item of faq) {
    expect(screen.getByRole("heading", { level: 3, name: item.question })).toBeInTheDocument()
  }
  expect(screen.getByRole("link", { name: "Poser une autre question" })).toHaveAttribute("href", "/contact")
})
