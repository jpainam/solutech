import { render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { usePathname } from "next/navigation"
import { afterEach, expect, test, vi } from "vitest"
import { solutions } from "@/content/solutions"
import { SiteHeader } from "./site-header"

afterEach(() => vi.mocked(usePathname).mockReturnValue("/"))

test("the Solutions menu links to every solution and to the demo request", async () => {
  const user = userEvent.setup()
  render(<SiteHeader />)
  const nav = screen.getByRole("navigation", { name: "Navigation principale" })
  const trigger = within(nav).getByRole("button", { name: "Solutions" })
  expect(trigger).toHaveAttribute("aria-expanded", "false")

  await user.click(trigger)
  expect(trigger).toHaveAttribute("aria-expanded", "true")
  for (const solution of solutions) {
    expect(await within(nav).findByRole("link", { name: new RegExp(`^${solution.name}`) })).toHaveAttribute(
      "href",
      `/solutions/${solution.slug}`,
    )
  }
  expect(within(nav).getByRole("link", { name: /^Demander une démonstration/ })).toHaveAttribute("href", "/contact")

  await user.keyboard("{Escape}")
  await waitFor(() => expect(trigger).toHaveAttribute("aria-expanded", "false"))
  expect(trigger).toHaveFocus()
})

test("the main links point to their sections", () => {
  render(<SiteHeader />)
  const nav = screen.getByRole("navigation", { name: "Navigation principale" })
  for (const [name, href] of [
    ["Notre méthode", "/#methode"],
    ["Engagements", "/#engagements"],
    ["FAQ", "/#faq"],
    ["Contact", "/contact"],
  ]) {
    const link = within(nav).getByRole("link", { name })
    expect(link).toHaveAttribute("href", href)
    expect(link).not.toHaveAttribute("aria-current")
  }
  expect(screen.getByRole("link", { name: "Demander une démo" })).toHaveAttribute("href", "/contact")
  expect(screen.getByRole("link", { name: "SoluTech TD, retour à l'accueil" })).toHaveAttribute("href", "/")
})

test("the current solution is marked in the menu", async () => {
  vi.mocked(usePathname).mockReturnValue("/solutions/cloud-souverain")
  const user = userEvent.setup()
  render(<SiteHeader />)
  const nav = screen.getByRole("navigation", { name: "Navigation principale" })
  await user.click(within(nav).getByRole("button", { name: "Solutions" }))

  expect(await within(nav).findByRole("link", { name: /^Cloud souverain/ })).toHaveAttribute("aria-current", "page")
  expect(within(nav).getByRole("link", { name: /^Drones agricoles/ })).not.toHaveAttribute("aria-current")
})

test("the mobile menu opens, closes from its button and returns focus", async () => {
  const user = userEvent.setup()
  render(<SiteHeader />)
  const open = screen.getByRole("button", { name: "Ouvrir le menu" })

  await user.click(open)
  const dialog = await screen.findByRole("dialog", { name: "Menu" })
  const mobile = within(dialog).getByRole("navigation", { name: "Navigation mobile" })
  for (const solution of solutions) {
    expect(within(mobile).getByRole("link", { name: solution.name })).toHaveAttribute(
      "href",
      `/solutions/${solution.slug}`,
    )
  }
  expect(within(dialog).getByRole("link", { name: "Demander une démonstration" })).toHaveAttribute("href", "/contact")

  await user.click(within(dialog).getByRole("button", { name: "Fermer le menu" }))
  await waitFor(() => expect(screen.queryByRole("dialog", { name: "Menu" })).not.toBeInTheDocument())
  expect(open).toHaveFocus()
})

test("following a link closes the mobile menu", async () => {
  const user = userEvent.setup()
  render(<SiteHeader />)
  await user.click(screen.getByRole("button", { name: "Ouvrir le menu" }))
  const dialog = await screen.findByRole("dialog", { name: "Menu" })
  const link = within(dialog).getByRole("link", { name: "Gestion hospitalière" })
  link.addEventListener("click", (event) => event.preventDefault())

  await user.click(link)
  await waitFor(() => expect(screen.queryByRole("dialog", { name: "Menu" })).not.toBeInTheDocument())
})

test("the demo button in the mobile menu closes it too", async () => {
  const user = userEvent.setup()
  render(<SiteHeader />)
  await user.click(screen.getByRole("button", { name: "Ouvrir le menu" }))
  const dialog = await screen.findByRole("dialog", { name: "Menu" })
  const link = within(dialog).getByRole("link", { name: "Demander une démonstration" })
  link.addEventListener("click", (event) => event.preventDefault())

  await user.click(link)
  await waitFor(() => expect(screen.queryByRole("dialog", { name: "Menu" })).not.toBeInTheDocument())
})
