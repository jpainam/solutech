import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { openMailto } from "@/lib/contact"
import { ContactForm } from "./contact-form"

vi.mock("@/lib/contact", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/contact")>()),
  openMailto: vi.fn(),
}))

beforeEach(() => vi.mocked(openMailto).mockClear())
afterEach(() => window.history.replaceState(null, "", "/"))

const send = () => screen.getByRole("button", { name: "Envoyer la demande" })

test("names every field and marks the required ones", () => {
  render(<ContactForm />)
  for (const name of ["Nom complet", "Organisation", "Adresse e-mail", "Votre projet"]) {
    expect(screen.getByRole("textbox", { name })).toBeRequired()
  }
  for (const name of ["Fonction", "Téléphone"]) {
    expect(screen.getByRole("textbox", { name })).not.toBeRequired()
  }
  expect(screen.getByRole("textbox", { name: "Adresse e-mail" })).toHaveAttribute("type", "email")
  expect(screen.getByRole("textbox", { name: "Téléphone" })).toHaveAttribute("type", "tel")
  expect(screen.getByRole("combobox", { name: "Domaine d'intérêt" })).toHaveTextContent(
    "Choisissez un domaine",
  )
  expect(send()).toHaveAttribute("type", "submit")
  expect(send()).toHaveAttribute("data-agent-confirm")
  expect(screen.getByRole("status")).toBeEmptyDOMElement()
})

test("an empty submit shows each required field's error and sends nothing", async () => {
  const user = userEvent.setup()
  render(<ContactForm />)
  await user.click(send())

  for (const message of [
    "Indiquez votre nom.",
    "Indiquez votre organisation.",
    "Indiquez votre adresse e-mail.",
    "Choisissez un domaine.",
    "Décrivez votre projet en quelques mots.",
  ]) {
    expect(await screen.findByText(message)).toBeInTheDocument()
  }
  expect(screen.getByRole("textbox", { name: "Nom complet" })).toHaveFocus()
  expect(screen.getByRole("textbox", { name: "Nom complet" })).toHaveAttribute("aria-invalid", "true")
  expect(screen.getByRole("textbox", { name: "Fonction" })).not.toHaveAttribute("aria-invalid")
  expect(openMailto).not.toHaveBeenCalled()
})

test("a malformed address shows its own error", async () => {
  const user = userEvent.setup()
  render(<ContactForm />)
  await user.type(screen.getByRole("textbox", { name: "Adresse e-mail" }), "achta@")
  await user.click(send())

  expect(
    await screen.findByText("Saisissez une adresse valide, par exemple nom@domaine.td."),
  ).toBeInTheDocument()
  expect(screen.queryByText("Indiquez votre adresse e-mail.")).not.toBeInTheDocument()
})

test("a complete request opens the e-mail with every answer", async () => {
  const user = userEvent.setup()
  render(<ContactForm />)
  await user.type(screen.getByRole("textbox", { name: "Nom complet" }), "Achta Mahamat")
  await user.type(screen.getByRole("textbox", { name: "Organisation" }), "Ministère de l'Éducation nationale")
  await user.type(screen.getByRole("textbox", { name: "Fonction" }), "Directrice des systèmes d'information")
  await user.type(screen.getByRole("textbox", { name: "Adresse e-mail" }), "achta@example.td")
  await user.type(screen.getByRole("textbox", { name: "Téléphone" }), "+235 60 00 00 00")
  await user.click(screen.getByRole("combobox", { name: "Domaine d'intérêt" }))
  await user.click(await screen.findByRole("option", { name: "Gestion scolaire nationale" }))
  await user.type(screen.getByRole("textbox", { name: "Votre projet" }), "Déploiement dans 3 provinces.")
  await user.click(send())

  expect(openMailto).toHaveBeenCalledTimes(1)
  const url = new URL(vi.mocked(openMailto).mock.calls[0][0])
  expect(url.searchParams.get("subject")).toBe(
    "Demande de démonstration · Gestion scolaire nationale · Ministère de l'Éducation nationale",
  )
  const body = url.searchParams.get("body")!
  for (const line of [
    "Nom : Achta Mahamat",
    "Fonction : Directrice des systèmes d'information",
    "E-mail : achta@example.td",
    "Téléphone : +235 60 00 00 00",
    "Domaine d'intérêt : Gestion scolaire nationale",
    "Déploiement dans 3 provinces.",
  ]) {
    expect(body).toContain(line)
  }
  expect(screen.getByRole("status")).toHaveTextContent("Votre messagerie s'ouvre avec votre demande.")
})

test("a solution page link preselects its domain", async () => {
  window.history.replaceState(null, "", "/contact?solution=cloud-souverain")
  render(<ContactForm />)
  expect(await screen.findByRole("combobox", { name: "Domaine d'intérêt" })).toHaveTextContent(
    "Cloud souverain",
  )
})

test("an unknown solution in the link selects nothing", () => {
  window.history.replaceState(null, "", "/contact?solution=inconnue")
  render(<ContactForm />)
  const trigger = screen.getByRole("combobox", { name: "Domaine d'intérêt" })
  expect(within(trigger).getByText("Choisissez un domaine")).toBeInTheDocument()
})
