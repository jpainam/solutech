export const site = {
  name: "SoluTech TD",
  tagline: "Solutions technologiques souveraines pour le Tchad",
  description:
    "SoluTech TD conçoit, déploie et opère des solutions technologiques souveraines pour l'État tchadien et les entreprises : drones agricoles, gestion scolaire, hospitalière, domaniale et douanière, intelligence artificielle confidentielle et cloud gouvernemental.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Placeholders: replace before going live. A null value hides the line on the site.
  contact: {
    email: "contact@solutech.example",
    phone: null as string | null,
    city: "N'Djamena, Tchad",
  },
}

export const mainNav = [
  { label: "Notre méthode", href: "/#methode" },
  { label: "Engagements", href: "/#engagements" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/contact" },
] as const
