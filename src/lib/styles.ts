const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-color,color,box-shadow,scale,border-color] duration-200 active:scale-[0.98] data-disabled:opacity-50 data-disabled:pointer-events-none"

export const buttonStyles = {
  primary: `${base} bg-gold-400 px-6 py-3 text-sm text-ink-950 hover:bg-gold-300`,
  ghost: `${base} border border-white/25 px-6 py-3 text-sm text-white hover:border-white/45 hover:bg-white/6`,
  dark: `${base} bg-ink-950 px-6 py-3 text-sm text-white hover:bg-ink-800`,
  outline: `${base} border border-ink-950/15 px-6 py-3 text-sm text-ink-950 hover:border-ink-950/30 hover:bg-ink-950/5`,
  small: `${base} bg-gold-400 px-4 py-2 text-sm text-ink-950 hover:bg-gold-300`,
}
