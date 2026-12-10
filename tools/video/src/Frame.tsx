import { AbsoluteFill } from "remotion";
import { C, text, useScale } from "./theme";

/** The shared canvas: light background, thin rule, site URL in the corner. */
export const Frame: React.FC<{ children: React.ReactNode; label?: string }> = ({ children, label }) => {
  const { s } = useScale();
  return (
    <AbsoluteFill style={{ backgroundColor: C.canvas, fontFamily: text, color: C.ink }}>
      <div style={{ position: "absolute", top: 90 * s, left: 100 * s, right: 100 * s, display: "flex", justifyContent: "space-between", fontSize: 26 * s, color: C.muted, letterSpacing: 0.5 }}>
        <span>touseefzahid.com</span>
        {label ? <span>{label}</span> : null}
      </div>
      <AbsoluteFill style={{ padding: `${170 * s}px ${100 * s}px`, justifyContent: "center" }}>{children}</AbsoluteFill>
    </AbsoluteFill>
  );
};
