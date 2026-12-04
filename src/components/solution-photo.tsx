import Image from "next/image"
import type { Photo } from "@/content/solutions"
import { cn } from "@/lib/cn"

export function SolutionPhoto({
  photo,
  sizes,
  decorative = false,
  eager = false,
  className,
}: {
  photo: Photo
  sizes: string
  decorative?: boolean
  eager?: boolean
  className?: string
}) {
  return (
    <Image
      src={photo.src}
      alt={decorative ? "" : photo.alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : undefined}
      fetchPriority={eager ? "high" : undefined}
      className={cn("object-cover", className)}
    />
  )
}
