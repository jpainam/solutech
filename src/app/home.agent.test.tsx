import { render, screen } from "@testing-library/react"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, test } from "vitest"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { faq } from "@/content/faq"
import HomePage from "./page"

const agent = createAgent()

test("an agent finds every control on the home page by name", async () => {
  render(
    <>
      <SiteHeader />
      <main>
        <HomePage />
      </main>
      <SiteFooter />
    </>,
  )

  const components = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== "more" && entry.component !== "closed")
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  }
  const labels = components.map((entry) => entry.label)
  for (const label of [
    "Navigation principale",
    "Ouvrir le menu",
    "Demander une démo",
    "Découvrir nos solutions",
    "Demander une démonstration",
    "Choisir un domaine",
    "Questions fréquentes",
    "Poser une autre question",
    "Planifier une démonstration",
  ]) {
    expect(labels, `${label} is missing from the snapshot`).toContain(label)
  }

  const prive = faq.find((item) => item.id === "prive")!
  const questions = components.find((entry) => entry.label === "Questions fréquentes")
  const item = questions?.items?.find((entry) => entry.label.includes("secteur privé"))
  expect(item, "the FAQ lists its questions").toBeDefined()

  const result = await agent.act({
    steps: [
      { ref: "Choisir un domaine", action: "setValue", args: ["Santé"] },
      { ref: "Questions fréquentes", action: "setValue", args: [[item!.value]] },
    ],
  })
  expect(result.ok, result.error?.message).toBe(true)
  expect(screen.getByRole("tab", { name: "Santé" })).toHaveAttribute("aria-selected", "true")
  expect(screen.getByRole("button", { name: prive.question })).toHaveAttribute("aria-expanded", "true")
})
