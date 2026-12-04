import { GraduationCap, HeartPulse, LockKeyhole, UserRound } from "lucide-react"
import type { Tone } from "@/content/solutions"
import { cn } from "@/lib/cn"

type SceneProps = { id: (name: string) => string }

const color = {
  panel: "#23201c",
  deep: "#151311",
  sand: "#ebdfca",
  ivory: "#fbf8f3",
  gold: "#f2b544",
  goldLight: "#f8d27a",
  olive: "#a7b46f",
  oliveLight: "#c9d29f",
  clay: "#df9473",
  clayLight: "#f0bea6",
}

function AgriScene({ id }: SceneProps) {
  const field = "M92 94H308L470 250H-70Z"
  const rows = Array.from({ length: 15 }, (_, index) => index)
  const rotors = [
    [167, 107],
    [233, 107],
    [167, 149],
    [233, 149],
  ] as const
  return (
    <>
      <defs>
        <clipPath id={id("clip")}>
          <path d={field} />
        </clipPath>
      </defs>
      <path d={field} fill={color.olive} fillOpacity="0.12" />
      <g clipPath={`url(#${id("clip")})`}>
        {rows.map((row) => (
          <line
            key={row}
            x1={92 + (row * 216) / 14}
            y1="94"
            x2={-70 + (row * 540) / 14}
            y2="250"
            stroke={color.oliveLight}
            strokeOpacity="0.28"
          />
        ))}
        <path d="M150 142H214L227 182H139Z" fill={color.gold} fillOpacity="0.24" />
        <path d="M238 118H282L300 150H247Z" fill={color.clay} fillOpacity="0.26" />
        <path d="M58 190H152L142 240H26Z" fill={color.olive} fillOpacity="0.3" />
      </g>
      <line x1="0" y1="94" x2="400" y2="94" stroke="white" strokeOpacity="0.1" />
      <ellipse cx="200" cy="190" rx="36" ry="6" fill="black" fillOpacity="0.35" />
      {[-12, -6, 0, 6, 12].map((dx, index) => (
        <circle
          key={dx}
          cx={200 + dx}
          cy="156"
          r="1.6"
          fill={color.oliveLight}
          className="anim-drip"
          style={{ animationDelay: `${index * 0.24}s` }}
        />
      ))}
      <g className="anim-hover">
        <g stroke={color.sand} strokeWidth="3.2" strokeLinecap="round">
          {rotors.map(([x, y]) => (
            <line key={`${x}-${y}`} x1="200" y1="128" x2={x} y2={y} />
          ))}
        </g>
        {rotors.map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="15" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.3" />
            <g className="anim-rotor">
              <rect x={x - 14} y={y - 1.6} width="28" height="3.2" rx="1.6" fill="white" fillOpacity="0.8" />
            </g>
            <circle cx={x} cy={y} r="2.6" fill={color.sand} />
          </g>
        ))}
        <rect x="185" y="117" width="30" height="22" rx="8" fill={color.ivory} />
        <rect x="191" y="123" width="18" height="9" rx="3.5" fill={color.deep} />
        <circle cx="200" cy="127.5" r="2" fill={color.gold} className="anim-blink" />
        <rect x="193" y="139" width="14" height="9" rx="3" fill={color.sand} />
      </g>
    </>
  )
}

function EduScene() {
  const bars = [40, 56, 34, 64, 48, 72, 52, 68, 58]
  return (
    <>
      <rect x="52" y="34" width="296" height="186" rx="16" fill={color.panel} stroke="white" strokeOpacity="0.12" />
      {[68, 78, 88].map((x) => (
        <circle key={x} cx={x} cy="50" r="3" fill="white" fillOpacity="0.2" />
      ))}
      <text x="104" y="53" fontSize="9" fill="white" fillOpacity="0.7">
        Vue nationale · Éducation
      </text>
      <line x1="52" y1="63" x2="348" y2="63" stroke="white" strokeOpacity="0.08" />
      {[68, 160, 252].map((x, index) => (
        <g key={x}>
          <rect x={x} y="74" width="82" height="38" rx="9" fill="white" fillOpacity="0.05" />
          <rect x={x + 10} y="84" width="34" height="4" rx="2" fill="white" fillOpacity="0.25" />
          <rect
            x={x + 10}
            y="94"
            width={[50, 40, 46][index]}
            height="8"
            rx="4"
            fill={index === 1 ? color.sand : color.gold}
          />
        </g>
      ))}
      <line x1="68" y1="204" x2="246" y2="204" stroke="white" strokeOpacity="0.12" />
      {bars.map((height, index) => (
        <rect
          key={`${index}-${height}`}
          className="anim-grow-y"
          style={{ animationDelay: `${0.2 + index * 0.08}s` }}
          x={72 + index * 19.5}
          y={204 - height}
          width="12"
          height={height}
          rx="3"
          fill={color.gold}
          fillOpacity={index === bars.length - 1 ? 1 : 0.75}
        />
      ))}
      <circle cx="296" cy="160" r="26" fill="none" stroke="white" strokeOpacity="0.1" strokeWidth="9" />
      <circle
        cx="296"
        cy="160"
        r="26"
        fill="none"
        stroke={color.gold}
        strokeWidth="9"
        strokeLinecap="round"
        transform="rotate(-90 296 160)"
        className="anim-draw"
        style={{ strokeDasharray: "78 164", strokeDashoffset: 78 }}
      />
      <text x="296" y="163" textAnchor="middle" fontSize="10" fontWeight="600" fill="white">
        48&nbsp;%
      </text>
      <text x="296" y="204" textAnchor="middle" fontSize="8.5" fill="white" fillOpacity="0.6">
        Parité filles
      </text>
      <circle cx="320" cy="48" r="16" fill={color.deep} stroke={color.gold} strokeOpacity="0.6" />
      <GraduationCap x={310} y={38} width={20} height={20} color={color.goldLight} strokeWidth={1.8} />
    </>
  )
}

function HealthScene() {
  const ecg =
    "M0 152H104L116 152L124 120L134 182L144 102L154 166L162 152H236L246 152L254 128L262 172L270 152H400"
  return (
    <>
      <path d={ecg} fill="none" stroke={color.clay} strokeOpacity="0.2" strokeWidth="2" />
      <path
        d={ecg}
        fill="none"
        stroke={color.clay}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="anim-trace"
      />
      <rect x="32" y="30" width="160" height="78" rx="14" fill={color.panel} stroke="white" strokeOpacity="0.12" />
      <circle cx="60" cy="69" r="15" fill={color.clay} fillOpacity="0.2" />
      <UserRound x={50} y={59} width={20} height={20} color={color.clayLight} strokeWidth={1.8} />
      <rect x="84" y="52" width="88" height="7" rx="3.5" fill="white" fillOpacity="0.65" />
      <rect x="84" y="65" width="62" height="5" rx="2.5" fill="white" fillOpacity="0.25" />
      <rect x="84" y="78" width="30" height="14" rx="7" fill="white" fillOpacity="0.1" />
      <text x="99" y="88" textAnchor="middle" fontSize="8" fontWeight="600" fill="white" fillOpacity="0.85">
        O+
      </text>
      <rect x="118" y="78" width="52" height="14" rx="7" fill={color.gold} fillOpacity="0.18" />
      <text x="144" y="88" textAnchor="middle" fontSize="8" fill={color.goldLight}>
        Allergie
      </text>
      <rect x="236" y="36" width="132" height="64" rx="14" fill={color.panel} stroke="white" strokeOpacity="0.12" />
      <text x="252" y="58" fontSize="9" fill="white" fillOpacity="0.6">
        Pouls
      </text>
      <text x="252" y="84" fontSize="20" fontWeight="600" fill="white">
        76
        <tspan fontSize="10" fillOpacity="0.6">
          {" "}
          bpm
        </tspan>
      </text>
      <g className="anim-blink">
        <HeartPulse x={334} y={46} width={22} height={22} color={color.clayLight} strokeWidth={1.8} />
      </g>
      {["Admission", "Laboratoire", "Pharmacie"].map((label, index) => (
        <g key={label}>
          <rect
            x={32 + index * 96}
            y="198"
            width="88"
            height="24"
            rx="12"
            fill="white"
            fillOpacity={index < 2 ? 0.08 : 0.04}
            stroke="white"
            strokeOpacity="0.1"
          />
          <circle cx={46 + index * 96} cy="210" r="4" fill={index < 2 ? color.olive : color.gold} />
          <text x={56 + index * 96} y="213" fontSize="8.5" fill="white" fillOpacity="0.75">
            {label}
          </text>
        </g>
      ))}
      <circle cx="344" cy="208" r="16" fill="none" stroke={color.clay} className="anim-pulse-ring" />
      <circle cx="344" cy="208" r="16" fill={color.clay} fillOpacity="0.22" />
      <path d="M344 200v16M336 208h16" stroke="white" strokeWidth="3.2" strokeLinecap="round" />
    </>
  )
}

function AiScene() {
  const layers = [
    { x: 96, ys: [72, 126, 180] },
    { x: 200, ys: [50, 100, 152, 202] },
    { x: 304, ys: [92, 168] },
  ]
  const edges: { key: string; d: string; live: boolean }[] = []
  layers.slice(0, -1).forEach((layer, l) => {
    const next = layers[l + 1]
    layer.ys.forEach((y1, i) => {
      next.ys.forEach((y2, j) => {
        edges.push({
          key: `${l}-${i}-${j}`,
          d: `M${layer.x} ${y1}L${next.x} ${y2}`,
          live: (i + j + l) % 3 === 0,
        })
      })
    })
  })
  return (
    <>
      {edges.map((edge) => (
        <path key={edge.key} d={edge.d} stroke={color.sand} strokeOpacity="0.14" strokeWidth="1.2" />
      ))}
      {edges
        .filter((edge) => edge.live)
        .map((edge) => (
          <path
            key={`live-${edge.key}`}
            d={edge.d}
            stroke={color.goldLight}
            strokeOpacity="0.85"
            strokeWidth="1.6"
            strokeLinecap="round"
            className="anim-flow"
          />
        ))}
      {layers.map((layer) =>
        layer.ys.map((y, index) => {
          const hot = (index + layer.x) % 2 === 0
          return (
            <g key={`${layer.x}-${y}`}>
              <circle
                cx={layer.x}
                cy={y}
                r="10"
                fill={color.panel}
                stroke={hot ? color.gold : color.sand}
                strokeOpacity={hot ? 0.8 : 0.4}
                strokeWidth="1.5"
              />
              <circle
                cx={layer.x}
                cy={y}
                r="3.5"
                fill={hot ? color.goldLight : color.sand}
                fillOpacity={hot ? 1 : 0.7}
                className={hot ? "anim-blink" : undefined}
                style={hot ? { animationDelay: `${index * 0.4}s` } : undefined}
              />
            </g>
          )
        }),
      )}
      <rect x="22" y="200" width="82" height="28" rx="14" fill="white" fillOpacity="0.08" stroke="white" strokeOpacity="0.14" />
      <text x="63" y="218" textAnchor="middle" fontSize="10" fill="white" fillOpacity="0.85">
        Bonjour
      </text>
      <rect x="296" y="20" width="82" height="28" rx="14" fill={color.gold} fillOpacity="0.14" stroke={color.gold} strokeOpacity="0.3" />
      <text x="337" y="38" textAnchor="middle" fontSize="11" fill={color.goldLight} direction="rtl">
        مرحبا
      </text>
      <rect x="292" y="204" width="86" height="28" rx="14" fill={color.panel} stroke={color.gold} strokeOpacity="0.35" />
      <LockKeyhole x={302} y={209} width={18} height={18} color={color.goldLight} strokeWidth={1.8} />
      <text x="326" y="222" fontSize="9.5" fill="white" fillOpacity="0.8">
        Privé
      </text>
    </>
  )
}

function CloudScene() {
  const cloud =
    "M112 146c-27 0-42-20-35-40 6-17 25-25 42-19 8-25 32-39 58-35 25 4 42 21 46 42 17-9 41-7 54 8 16-9 39-5 47 15 8 21-7 36-28 36z"
  return (
    <>
      <path d={cloud} fill={color.sand} fillOpacity="0.04" stroke={color.sand} strokeOpacity="0.45" strokeWidth="1.6" />
      {[168, 200, 232].map((x) => (
        <path
          key={x}
          d={`M${x} 164V${x === 200 ? 96 : 116}`}
          stroke={color.goldLight}
          strokeWidth="2.2"
          strokeLinecap="round"
          className="anim-flow"
        />
      ))}
      {[0, 1, 2].map((unit) => (
        <g key={unit}>
          <rect x="146" y={166 + unit * 24} width="108" height="20" rx="5" fill={color.panel} stroke="white" strokeOpacity="0.14" />
          <circle cx="158" cy={176 + unit * 24} r="2.5" fill={color.olive} className="anim-blink" style={{ animationDelay: `${unit * 0.5}s` }} />
          <circle cx="168" cy={176 + unit * 24} r="2.5" fill={color.gold} className="anim-blink" style={{ animationDelay: `${0.3 + unit * 0.4}s` }} />
          {[200, 210, 220, 230, 240].map((x) => (
            <line key={x} x1={x} y1={171 + unit * 24} x2={x} y2={181 + unit * 24} stroke="white" strokeOpacity="0.18" strokeWidth="2" strokeLinecap="round" />
          ))}
        </g>
      ))}
      <circle cx="318" cy="196" r="22" fill="none" stroke={color.gold} className="anim-pulse-ring" />
      <path
        d="M318 172l22 8v17c0 14-10 24-22 28-12-4-22-14-22-28v-17z"
        fill={color.gold}
        fillOpacity="0.14"
        stroke={color.goldLight}
        strokeWidth="1.6"
      />
      <path d="M309 198l7 7 12-14" fill="none" stroke="white" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="22" y="22" width="134" height="26" rx="13" fill="white" fillOpacity="0.06" stroke="white" strokeOpacity="0.14" />
      <circle cx="38" cy="35" r="4" fill={color.gold} />
      <text x="48" y="38.5" fontSize="9.5" fill="white" fillOpacity="0.85">
        Hébergé au Tchad
      </text>
    </>
  )
}

const scenes: Record<Tone, (props: SceneProps) => React.ReactNode> = {
  agri: AgriScene,
  edu: EduScene,
  health: HealthScene,
  ai: AiScene,
  cloud: CloudScene,
}

export function SolutionArt({
  tone,
  variant = "card",
  className,
}: {
  tone: Tone
  variant?: string
  className?: string
}) {
  const Scene = scenes[tone]
  const id = (name: string) => `art-${tone}-${variant}-${name}`
  return (
    <svg
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={cn("h-full w-full font-sans", className)}
    >
      <Scene id={id} />
    </svg>
  )
}
