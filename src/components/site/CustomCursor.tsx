"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const HOVER_TARGETS = "a, button, [data-cursor]";

const CURSOR_BLOCKERS = ["(pointer: coarse)", "(prefers-reduced-motion: reduce)"];

function subscribe(onChange: () => void) {
  const queries = CURSOR_BLOCKERS.map((q) => window.matchMedia(q));
  queries.forEach((mq) => mq.addEventListener("change", onChange));
  return () =>
    queries.forEach((mq) => mq.removeEventListener("change", onChange));
}

function getSnapshot() {
  return CURSOR_BLOCKERS.every((q) => !window.matchMedia(q).matches);
}

export default function CustomCursor() {
  /* Desktop, fine-pointer, motion-ok only; false during SSR/hydration. */
  const enabled = useSyncExternalStore(subscribe, getSnapshot, () => false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let x = -100;
    let y = -100;
    let ringX = -100;
    let ringY = -100;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    const loop = () => {
      ringX += (x - ringX) * 0.1;
      ringY += (y - ringY) * 0.1;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      raf = requestAnimationFrame(loop);
    };

    const onOver = (e: Event) => {
      if ((e.target as Element | null)?.closest?.(HOVER_TARGETS)) {
        document.body.classList.add("hov");
      }
    };

    const onOut = (e: Event) => {
      if ((e.target as Element | null)?.closest?.(HOVER_TARGETS)) {
        document.body.classList.remove("hov");
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, true);
    document.addEventListener("mouseout", onOut, true);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseover", onOver, true);
      document.removeEventListener("mouseout", onOut, true);
      cancelAnimationFrame(raf);
      document.body.classList.remove("hov");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div ref={dotRef} aria-hidden className="tz-cursor-dot" />
      <div ref={ringRef} aria-hidden className="tz-cursor-ring" />
    </>
  );
}
