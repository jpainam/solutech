import { site } from "@/content/site"
import { ogSize, renderOgImage } from "@/lib/og-image"

export const alt = `${site.name}, ${site.tagline}`
export const size = ogSize
export const contentType = "image/png"

export default function Image() {
  return renderOgImage({
    eyebrow: "Tchad · Solutions souveraines",
    title: "Bâtir le Tchad numérique, en toute souveraineté.",
    text: "Drones agricoles, gestion scolaire, hospitalière, domaniale et douanière, IA et cloud gouvernemental.",
  })
}
