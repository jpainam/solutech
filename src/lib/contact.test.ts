import { expect, test } from "vitest"
import { solutions } from "@/content/solutions"
import { buildMailto, domains } from "./contact"

function form(values: Record<string, string>) {
  const data = new FormData()
  for (const [key, value] of Object.entries(values)) data.set(key, value)
  return data
}

test("lists every solution, then a choice for other projects", () => {
  expect(domains.map((domain) => domain.value)).toEqual([
    ...solutions.map((solution) => solution.slug),
    "autre",
  ])
})

test("builds a pre-filled e-mail with the domain's name", () => {
  const url = new URL(
    buildMailto(
      form({
        nom: "  Achta Mahamat ",
        organisation: "Ministère de la Santé publique",
        fonction: "",
        email: "achta@example.td",
        telephone: "",
        domaine: "gestion-hospitaliere",
        message: "Projet pilote dans deux hôpitaux régionaux.",
      }),
      "contact@solutech.example",
    ),
  )
  expect(url.protocol).toBe("mailto:")
  expect(url.pathname).toBe("contact@solutech.example")
  expect(url.searchParams.get("subject")).toBe(
    "Demande de démonstration · Gestion hospitalière · Ministère de la Santé publique",
  )
  const body = url.searchParams.get("body")!
  expect(body).toContain("Nom : Achta Mahamat\n")
  expect(body).toContain("Domaine d'intérêt : Gestion hospitalière")
  expect(body).toContain("Projet pilote dans deux hôpitaux régionaux.")
  expect(body).not.toContain("Fonction")
  expect(body).not.toContain("Téléphone")
})
