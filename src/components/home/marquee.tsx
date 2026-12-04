const items = [
  "Souveraineté des données",
  "Agriculture de précision",
  "Éducation nationale",
  "Santé publique",
  "IA confidentielle",
  "Cloud gouvernemental",
  "Français · العربية",
  "Mode hors ligne",
  "Standards ouverts",
  "Formation locale",
]

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-12 pr-12">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 text-sm font-medium tracking-[0.16em] whitespace-nowrap text-white/60 uppercase"
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-gold-400" />
          {item}
        </li>
      ))}
    </ul>
  )
}

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-ink-950 py-5 mask-[linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee">
        <Row />
        <Row hidden />
      </div>
    </div>
  )
}
