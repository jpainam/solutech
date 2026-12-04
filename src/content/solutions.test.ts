import { existsSync } from "node:fs"
import { join } from "node:path"
import { expect, test } from "vitest"
import { solutions } from "./solutions"

// Vitest runs from the project root.
const publicDir = join(process.cwd(), "public")

test("every solution has two distinct photos that exist, with alt text", () => {
  const sources = solutions.flatMap((solution) => [solution.cover.src, solution.scene.src])
  expect(new Set(sources).size, "no photo is used twice").toBe(sources.length)

  for (const solution of solutions) {
    for (const photo of [solution.cover, solution.scene]) {
      expect(photo.src, `${solution.slug} photos live under /images/ (next.config localPatterns)`).toMatch(
        /^\/images\//,
      )
      expect(existsSync(publicDir + photo.src), `${photo.src} is missing from public/`).toBe(true)
      expect(photo.alt.trim(), `${photo.src} has no alt text`).not.toBe("")
    }
  }
})
