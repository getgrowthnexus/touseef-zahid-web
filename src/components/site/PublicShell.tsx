"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import CustomCursor from "./CustomCursor";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollProgress from "./ScrollProgress";
import { lenisStore } from "./lenis";

export default function PublicShell({
  children,
}: {
  children: React.ReactNode;
}) {
  /* Lenis smooth scroll — skipped entirely for reduced-motion users, and
     torn down/re-created if that preference flips mid-session. */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let raf = 0;

    const start = () => {
      if (lenis || reduced.matches) return;
      lenis = new Lenis({ lerp: 0.11 });
      lenisStore.current = lenis;
      const loop = (time: number) => {
        lenis?.raf(time);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      lenis?.destroy();
      lenis = null;
      lenisStore.current = null;
    };

    const onChange = () => (reduced.matches ? stop() : start());
    reduced.addEventListener("change", onChange);
    start();

    return () => {
      reduced.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      {children}
      <Footer />
      {/* Film-grain overlay — fixed, 4% opacity, pointer-events none. */}
      <div aria-hidden className="tz-noise" />
    </MotionConfig>
  );
}
