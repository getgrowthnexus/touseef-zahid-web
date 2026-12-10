import { ImageResponse } from "next/og";
import { color, site } from "@/lib/tokens";

// Build-time generated share card. This is the satori renderer, not a site
// component, so inline styles are required here. Colours come from tokens.ts.
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: color.canvas,
          color: color.ink,
          padding: "80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              borderRadius: 14,
              backgroundColor: color.accent,
              color: color.canvas,
              fontSize: 40,
              fontWeight: 700,
            }}
          >
            T
          </div>
          <div style={{ display: "flex", fontSize: 28, color: color.muted }}>
            touseefzahid.com
          </div>
        </div>

        <div
          style={{
            display: "flex",
            fontSize: 140,
            lineHeight: 1,
            letterSpacing: "-0.035em",
            fontWeight: 600,
          }}
        >
          {site.name}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 30,
            color: color.ink2,
          }}
        >
          <span>{site.role}</span>
          <span
            style={{
              display: "flex",
              padding: "10px 24px",
              borderRadius: 999,
              backgroundColor: color.accentSoft,
              color: color.accent,
            }}
          >
            {site.location}
          </span>
        </div>
      </div>
    ),
    { ...size },
  );
}
