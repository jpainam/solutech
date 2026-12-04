import { ImageResponse } from "next/og"
import { site } from "@/content/site"

export const ogSize = { width: 1200, height: 630 }

function Mark() {
  return (
    <svg width="64" height="64" viewBox="0 0 40 40">
      <rect width="40" height="40" rx="11" fill="#f2b544" />
      <path
        d="M26.5 12.6C25 10.8 22.8 10 20.2 10c-3.9 0-6.7 2-6.7 5 0 3.2 2.8 4.3 6.7 5.1 4 .8 6.6 2 6.6 5.1 0 3-2.8 4.8-6.7 4.8-2.9 0-5.3-1-6.7-2.7"
        fill="none"
        stroke="#151311"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="26.6" cy="12.6" r="2.4" fill="#151311" />
      <circle cx="13.4" cy="27.3" r="2.4" fill="#151311" />
    </svg>
  )
}

export function renderOgImage({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          color: "white",
          backgroundColor: "#1c1a17",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Mark />
          <div style={{ display: "flex", fontSize: 34, letterSpacing: -0.5 }}>
            SoluTech<span style={{ color: "#f2b544", marginLeft: 10 }}>TD</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, maxWidth: 980 }}>
          <div style={{ display: "flex", fontSize: 24, letterSpacing: 4, textTransform: "uppercase", color: "#f8d27a" }}>
            {eyebrow}
          </div>
          <div style={{ display: "flex", fontSize: 68, lineHeight: 1.05, letterSpacing: -2 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 28, lineHeight: 1.4, color: "rgba(255,255,255,0.72)" }}>{text}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 22, color: "rgba(255,255,255,0.6)" }}>{site.tagline}</div>
          <div style={{ display: "flex", width: 240, height: 8, borderRadius: 8, overflow: "hidden" }}>
            <div style={{ flex: 1, backgroundColor: "#002664" }} />
            <div style={{ flex: 1, backgroundColor: "#fecb00" }} />
            <div style={{ flex: 1, backgroundColor: "#c60c30" }} />
          </div>
        </div>
      </div>
    ),
    ogSize,
  )
}
