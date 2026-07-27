import { ImageResponse } from "next/og";
import { site } from "@/lib/tokens";

// Build-time generated OG card (§10). This is the satori renderer, not a site
// component, so inline styles and colour literals are required here and don't
// fall under the app's no-inline-style rule. Palette mirrors src/lib/tokens.ts.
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
          backgroundColor: "#F7F5F0",
          color: "#0A0A0A",
          padding: "80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 22,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#6B6B66",
          }}
        >
          touseefzahid.com
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 150,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              fontWeight: 500,
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              height: 2,
              width: 220,
              backgroundColor: "#B4924C",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#2E2E2C",
          }}
        >
          <span>{site.role}</span>
          <span>{site.location}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
