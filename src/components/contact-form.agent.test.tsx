import { render, screen } from "@testing-library/react"
import { createAgent } from "@ui-sdk/react/agent"
import { expect, test, vi } from "vitest"
import { openMailto } from "@/lib/contact"
import { ContactForm } from "./contact-form"

vi.mock("@/lib/contact", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/contact")>()),
  openMailto: vi.fn(),
}))

let approve = false
const agent = createAgent({ allow: (step) => !step.confirm || approve })

test("an agent can fill in the request, and sending it waits for the person", async () => {
  render(<ContactForm />)

  const components = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== "more" && entry.component !== "closed")
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy()
  }
  const labels = components.map((entry) => entry.label)
  for (const label of [
    "Nom complet",
    "Organisation",
    "Fonction",
    "Adresse e-mail",
    "Téléphone",
    "Domaine d'intérêt",
    "Votre projet",
    "Envoyer la demande",
  ]) {
    expect(labels, `${label} is missing from the snapshot`).toContain(label)
  }

  const found = await agent.query({ within: "Domaine d'intérêt", text: "hospitalière" })
  if ("error" in found) throw new Error(found.error)
  const domain = found[0].items?.[0]
  expect(domain?.label).toBe("Gestion hospitalière")

  const filled = await agent.act({
    steps: [
      { ref: "Nom complet", action: "setValue", args: ["Achta Mahamat"] },
      { ref: "Organisation", action: "setValue", args: ["Ministère de la Santé publique"] },
      { ref: "Fonction", action: "setValue", args: ["Directrice de l'information sanitaire"] },
      { ref: "Adresse e-mail", action: "setValue", args: ["achta@example.td"] },
      { ref: "Téléphone", action: "setValue", args: ["+235 60 00 00 00"] },
      { ref: "Domaine d'intérêt", action: "setValue", args: [domain!.label] },
      { ref: "Votre projet", action: "setValue", args: ["Dossier patient dans deux hôpitaux."] },
    ],
  })
  expect(filled.ok, filled.error?.message).toBe(true)
  expect(screen.getByRole<HTMLInputElement>("textbox", { name: "Nom complet" }).value).toBe("Achta Mahamat")
  expect(screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Votre projet" }).value).toBe(
    "Dossier patient dans deux hôpitaux.",
  )
  expect(screen.getByRole("combobox", { name: "Domaine d'intérêt" })).toHaveTextContent("Gestion hospitalière")

  const send = { steps: [{ ref: "Envoyer la demande", action: "press" }] }
  const refused = await agent.act(send)
  expect(refused.ok).toBe(false)
  expect(openMailto).not.toHaveBeenCalled()

  approve = true
  const sent = await agent.act(send)
  expect(sent.ok, sent.error?.message).toBe(true)
  expect(openMailto).toHaveBeenCalledTimes(1)
  const url = new URL(vi.mocked(openMailto).mock.calls[0][0])
  expect(url.searchParams.get("subject")).toBe(
    "Demande de démonstration · Gestion hospitalière · Ministère de la Santé publique",
  )
})
