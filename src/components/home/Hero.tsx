"use client";

import dynamic from "next/dynamic";
import { motion, useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { EASE, Magnetic, WordReveal } from "@/components/motion/primitives";

/* The canvas loads after the LCP text has painted. */
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const STATS = [
  { target: 4, suffix: "+", label: "Years" },
  { target: 200, suffix: "+", label: "Projects" },
  { target: 98, suffix: "%", label: "Satisfaction" },
  { target: 80, suffix: "%", label: "Repeat Clients" },
];

/* Hairline dividers for the 4-up strip (2-up at ≤640px). */
const STAT_BORDERS = [
  "",
  "border-l border-hairline",
  "min-[641px]:border-l border-hairline max-[640px]:border-t",
  "border-l border-hairline max-[640px]:border-t",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState(() => STATS.map(() => 0));

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        /* Reduced motion: jump straight to the final numbers. */
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setValues(STATS.map((s) => s.target));
          return;
        }
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1300, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setValues(STATS.map((s) => Math.floor(ease * s.target)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-svh flex-col overflow-hidden bg-ink text-paper"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.6, delay: 0.3, ease: "easeOut" }}
      >
        <HeroScene scrollProgress={scrollYProgress} />
      </motion.div>

      <div className="tz-pad relative z-10 flex flex-1 flex-col justify-center pb-16 pt-36 max-[640px]:pt-28">
        <div className="mx-auto w-full max-w-[1400px]">
          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="tz-dot-pulse h-1.5 w-1.5 rounded-full bg-paper" />
            <span className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-grey">
              Open for collaborations
            </span>
          </motion.div>

          <h1 className="mt-8 max-w-[12ch] font-heading text-[clamp(64px,10vw,160px)] font-extrabold leading-[0.95] tracking-[-0.03em]">
            <WordReveal text="Touseef Zahid." delay={0.15} />
          </h1>

          <motion.p
            className="mt-7 font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-grey"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            Freelancer <span className="text-greyDeep">/</span> Entrepreneur{" "}
            <span className="text-greyDeep">/</span> Founder of Growth Nexus
          </motion.p>

          {/* Offset editorial column — deliberately off the left edge. */}
          <motion.div
            className="ml-[38%] mt-16 max-w-[46ch] max-[900px]:ml-0 max-[900px]:mt-12"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.85, ease: EASE }}
          >
            <p className="text-[17px] leading-[1.75] text-grey">
              I design and build digital products end to end — brand, website,
              and the platform behind it. Fewer clients, deeper work.
            </p>
            <div className="mt-9 flex items-center gap-10 max-[480px]:flex-col max-[480px]:items-start max-[480px]:gap-6">
              <Magnetic>
                <a
                  href="#contact"
                  className="tz-link py-2 font-label text-xs font-bold uppercase tracking-[0.18em] text-paper"
                >
                  Start a project&ensp;
                  <span aria-hidden className="inline-block">
                    ↗
                  </span>
                </a>
              </Magnetic>
              <a
                href="#work"
                className="tz-link py-2 font-label text-xs font-semibold uppercase tracking-[0.18em] text-grey transition-colors duration-200 hover:text-paper"
              >
                View selected work
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Hairline stat strip pinned to the hero's bottom edge. */}
      <div ref={statsRef} className="relative z-10 border-t border-hairline">
        <div className="tz-pad">
          <div className="mx-auto grid w-full max-w-[1400px] grid-cols-4 max-[640px]:grid-cols-2">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-6 ${i === 0 ? "" : "pl-8 max-[640px]:pl-5"} ${STAT_BORDERS[i]}`}
              >
                <div className="font-heading text-[clamp(24px,2.4vw,36px)] font-bold leading-none">
                  {values[i]}
                  <span className="text-grey">{stat.suffix}</span>
                </div>
                <div className="mt-2 font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-greyDeep">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
