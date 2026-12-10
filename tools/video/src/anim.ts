import { Easing, interpolate } from "remotion";

const ease = Easing.bezier(0.2, 0.7, 0.2, 1);

/** Fade + rise in from `start`, fade out over the last 12 frames before `end`. */
export const rise = (frame: number, start: number, end: number, dist = 24) => {
  const inP = interpolate(frame, [start, start + 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const outP = interpolate(frame, [end - 12, end], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return { opacity: Math.min(inP, outP), transform: `translateY(${(1 - inP) * dist}px)` };
};
