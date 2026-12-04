const acacias = [
  { x: 70, scale: 0.75 },
  { x: 210, scale: 1.15 },
  { x: 390, scale: 0.6 },
  { x: 845, scale: 0.9 },
  { x: 1010, scale: 1.3 },
  { x: 1150, scale: 0.7 },
]

export function SahelHorizon() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-ink-900">
      <svg
        viewBox="0 0 1200 170"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 h-37.5 w-full sm:h-47.5"
      >
        <defs>
          <symbol id="acacia" viewBox="0 0 120 100" overflow="visible">
            <path d="M58.5 100c.2-12-.6-23-3.4-33h4.2c2 10 2.6 21 2.4 33z" fill="currentColor" />
            <path
              d="M57 70c-6-8-14-13-26-17M58 72c7-9 17-15 30-19M57.5 67c0-8 1.5-14 4.5-20"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <path d="M12 51c10-10 30-15 48-14 19-1 38 4 50 14-12 5-31 7-50 6-19 1-37-1-48-6z" fill="currentColor" />
            <path d="M26 45c12-8 26-11 38-10 13 0 25 3 33 9-9-1-20-3-33-3-13 0-26 1-38 4z" fill="currentColor" />
          </symbol>
        </defs>
        <g className="text-ink-950">
          {acacias.map((tree) => (
            <use
              key={tree.x}
              href="#acacia"
              x={tree.x - 60 * tree.scale}
              y={128 - 100 * tree.scale}
              width={120 * tree.scale}
              height={100 * tree.scale}
            />
          ))}
          <path d="M0 126c150-7 300-5 450-3s300 6 450 3 225-6 300-4v48H0z" fill="currentColor" />
        </g>
      </svg>
    </div>
  )
}
