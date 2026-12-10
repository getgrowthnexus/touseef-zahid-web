import { loadFont as loadDisplay } from "@remotion/google-fonts/BricolageGrotesque";
import { loadFont as loadText } from "@remotion/google-fonts/Inter";
import { useVideoConfig } from "remotion";

export const display = loadDisplay("normal", { weights: ["500", "600"], subsets: ["latin"] }).fontFamily;
export const text = loadText("normal", { weights: ["400", "500"], subsets: ["latin"] }).fontFamily;

// Mirrors src/lib/tokens.ts on touseefzahid.com.
export const C = {
  canvas: "#F3F5F1",
  surface: "#FFFFFF",
  ink: "#18201B",
  ink2: "#3B4640",
  muted: "#5B665F",
  rule: "#DDE2DC",
  accent: "#2F5D46",
  accentSoft: "#E3ECE5",
};

/** Scale everything from the short edge so one layout serves 16:9 and 9:16. */
export const useScale = () => {
  const { width, height } = useVideoConfig();
  const vertical = height > width;
  const s = Math.min(width, height) / 1080;
  return { s, vertical, width, height };
};
