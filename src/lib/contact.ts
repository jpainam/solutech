import { site } from "@/content/site"
import { solutions } from "@/content/solutions"

export const domains = [
  ...solutions.map((solution) => ({ value: solution.slug, label: solution.name })),
  { value: "autre", label: "Autre projet" },
]

export function buildMailto(form: FormData, to = site.contact.email) {
  const get = (key: string) => String(form.get(key) ?? "").trim()
  const domain = domains.find((item) => item.value === get("domaine"))?.label ?? get("domaine")
  const lines = [
    `Nom : ${get("nom")}`,
    `Organisation : ${get("organisation")}`,
    get("fonction") ? `Fonction : ${get("fonction")}` : null,
    `E-mail : ${get("email")}`,
    get("telephone") ? `Téléphone : ${get("telephone")}` : null,
    `Domaine d'intérêt : ${domain}`,
    "",
    get("message"),
  ].filter((line) => line !== null)
  const subject = `Demande de démonstration · ${domain} · ${get("organisation")}`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`
}

export function openMailto(url: string) {
  window.location.href = url
}
