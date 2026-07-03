"use client";

import { useEffect, useRef, useState } from "react";
import { GhostNumeral, Reveal } from "@/components/motion/primitives";

const STATS = [
  { target: 200, suffix: "+", label: "Projects Delivered" },
  { target: 98, suffix: "%", label: "Client Satisfaction" },
  { target: 80, suffix: "%", label: "Repeat Clients" },
];

export default function Numbers() {
  const sectionRef = useRef<HTMLElement>(null);
  const [values, setValues] = useState(() => STATS.map(() => 0));

  useEffect(() => {
    const el = sectionRef.current;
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
          const p = Math.min((now - start) / 1500, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setValues(STATS.map((s) => Math.floor(ease * s.target)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.3 },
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
      id="numbers"
      className="tz-pad relative overflow-hidden bg-ink py-32 text-paper max-[640px]:py-20"
    >
      <GhostNumeral n="02" className="-top-8 right-[-0.05em] text-paper/[0.04]" />

      <div className="relative mx-auto w-full max-w-[1400px]">
        <Reveal>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            02 — Proof
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 max-[640px]:mt-10">
          <div className="grid grid-cols-3 border-t border-hairline max-[640px]:grid-cols-1">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className={`py-12 max-[640px]:py-8 ${
                  i > 0
                    ? "border-l border-hairline pl-12 max-[640px]:border-l-0 max-[640px]:border-t max-[640px]:pl-0"
                    : ""
                }`}
              >
                <div className="font-heading text-[clamp(72px,9vw,150px)] font-extrabold leading-[0.9] tracking-[-0.03em]">
                  {values[i]}
                  <span className="tz-stroke">{stat.suffix}</span>
                </div>
                <div className="mt-5 font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-grey">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
