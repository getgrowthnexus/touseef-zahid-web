import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { rise } from "./anim";
import { Frame } from "./Frame";
import { C, display, useScale } from "./theme";

const H: React.CSSProperties = { fontFamily: display, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.02, margin: 0 };

export const NameScene: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { s, vertical } = useScale();
  return (
    <Frame>
      <div style={{ display: "flex", flexDirection: vertical ? "column" : "row", alignItems: vertical ? "flex-start" : "center", gap: 64 * s }}>
        <Img src={staticFile("touseef-zahid-portrait-crop.jpg")} style={{ width: 300 * s, height: 300 * s, borderRadius: "50%", objectFit: "cover", objectPosition: "50% 20%", filter: "grayscale(1)", ...rise(f, 0, durationInFrames) }} />
        <div>
          <h1 style={{ ...H, fontSize: 168 * s, ...rise(f, 6, durationInFrames) }}>Touseef<br />Zahid</h1>
          <p style={{ fontSize: 52 * s, color: C.ink2, margin: `${32 * s}px 0 0`, ...rise(f, 16, durationInFrames) }}>Entrepreneur &amp; Lead Developer</p>
        </div>
      </div>
    </Frame>
  );
};

export const StudioScene: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { s } = useScale();
  return (
    <Frame>
      <p style={{ fontSize: 40 * s, color: C.accent, margin: 0, ...rise(f, 0, durationInFrames) }}>Founder</p>
      <h2 style={{ ...H, fontSize: 140 * s, margin: `${20 * s}px 0 0`, ...rise(f, 6, durationInFrames) }}>Growth Nexus</h2>
      <p style={{ fontSize: 48 * s, color: C.ink2, margin: `${36 * s}px 0 0`, maxWidth: 1300 * s, lineHeight: 1.3, ...rise(f, 16, durationInFrames) }}>
        A digital product studio in Rahim Yar Khan, Pakistan — apps, websites and AI automation for clients worldwide.
      </p>
    </Frame>
  );
};

const steps = [
  { year: "2021", what: "Freelance developer — WordPress and Flutter" },
  { year: "2023", what: "Founded Growth Nexus" },
  { year: "Today", what: "Production web software, end to end" },
];

export const TimelineScene: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { s } = useScale();
  return (
    <Frame label="The path">
      <div style={{ display: "flex", flexDirection: "column", gap: 48 * s }}>
        {steps.map((st, i) => (
          <div key={st.year} style={{ display: "flex", alignItems: "baseline", gap: 48 * s, borderTop: `2px solid ${C.rule}`, paddingTop: 36 * s, ...rise(f, i * 14, durationInFrames) }}>
            <span style={{ ...H, fontSize: 104 * s, minWidth: 330 * s, color: i === 2 ? C.accent : C.ink }}>{st.year}</span>
            <span style={{ fontSize: 48 * s, color: C.ink2, lineHeight: 1.25 }}>{st.what}</span>
          </div>
        ))}
      </div>
    </Frame>
  );
};

export const projects = [
  { name: "ShipEast", what: "Courier delivery app · Flutter", img: "touseef-zahid-shipeast-courier-app.webp" },
  { name: "Atwir Brain Engine", what: "WooCommerce AI plugin", img: "touseef-zahid-atwir-brain-engine.webp" },
  { name: "Wallet Flights", what: "Travel booking platform", img: "touseef-zahid-wallet-flights.webp" },
  { name: "SEO Insights", what: "WordPress SEO plugin", img: "touseef-zahid-seo-insights-plugin.webp" },
  { name: "VoxEdge", what: "Voice AI assistant", img: "touseef-zahid-voxedge-voice-ai.webp" },
  { name: "The Way Bible Institute", what: "Online learning platform", img: "touseef-zahid-the-way-bible-institute.webp" },
];

export const ProjectScene: React.FC<{ index: number }> = ({ index }) => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { s, vertical } = useScale();
  const p = projects[index];
  const zoom = interpolate(f, [0, durationInFrames], [1.04, 1]);
  return (
    <Frame label={`Selected work · 0${index + 1} / 06`}>
      <div style={{ display: "flex", flexDirection: vertical ? "column" : "row", alignItems: vertical ? "flex-start" : "center", gap: 72 * s }}>
        <div style={{ width: (vertical ? 880 : 1000) * s, aspectRatio: "3 / 2", overflow: "hidden", borderRadius: 20 * s, border: `2px solid ${C.rule}`, backgroundColor: C.surface, ...rise(f, 0, durationInFrames, 0) }}>
          <Img src={staticFile(p.img)} style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${zoom})` }} />
        </div>
        <div style={{ flex: 1 }}>
          <h2 style={{ ...H, fontSize: 88 * s, ...rise(f, 6, durationInFrames) }}>{p.name}</h2>
          <p style={{ fontSize: 44 * s, color: C.ink2, margin: `${24 * s}px 0 0`, lineHeight: 1.3, ...rise(f, 12, durationInFrames) }}>{p.what}</p>
          <p style={{ fontSize: 34 * s, color: C.muted, margin: `${18 * s}px 0 0`, ...rise(f, 16, durationInFrames) }}>Lead Developer</p>
        </div>
      </div>
    </Frame>
  );
};

const stack = ["Next.js", "React", "TypeScript", "Postgres", "WordPress", "Flutter", "AI"];

export const StackScene: React.FC = () => {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const { s } = useScale();
  return (
    <Frame label="Works in">
      <div style={{ display: "flex", flexWrap: "wrap", gap: 28 * s }}>
        {stack.map((t, i) => (
          <span key={t} style={{ fontSize: 60 * s, padding: `${18 * s}px ${40 * s}px`, borderRadius: 999, backgroundColor: i === stack.length - 1 ? C.accentSoft : C.surface, border: `2px solid ${C.rule}`, color: C.ink, ...rise(f, i * 4, durationInFrames) }}>{t}</span>
        ))}
      </div>
    </Frame>
  );
};

export const EndScene: React.FC = () => {
  const f = useCurrentFrame();
  const { s } = useScale();
  const { durationInFrames } = useVideoConfig();
  return (
    <Frame>
      <h2 style={{ ...H, fontSize: 132 * s, ...rise(f, 0, durationInFrames + 30) }}>Touseef Zahid</h2>
      <p style={{ fontSize: 60 * s, color: C.accent, margin: `${32 * s}px 0 0`, ...rise(f, 8, durationInFrames + 30) }}>touseefzahid.com</p>
      <p style={{ fontSize: 40 * s, color: C.muted, margin: `${20 * s}px 0 0`, ...rise(f, 14, durationInFrames + 30) }}>Founder, Growth Nexus · getgrowthnexus.com</p>
    </Frame>
  );
};
