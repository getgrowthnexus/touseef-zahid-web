"use client";

import { useEffect, useRef, useState } from "react";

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

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        if (reduced) {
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
      className="tz-pad relative overflow-hidden bg-brown py-24 max-[640px]:py-16"
    >
      {/* Ghost numeral bleeding off the band's right edge. */}
      <div
        aria-hidden
        className="tz-ghost absolute -bottom-8 -right-6 text-[clamp(160px,20vw,300px)]"
      >
        200+
      </div>

      <div className="relative mx-auto w-full max-w-[1200px]">
        <div className="tz-reveal">
          <div className="mb-5 h-0.5 w-4 bg-accent2" />
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-accent2">
            Proof
          </p>
          <h2 className="mt-4 max-w-[560px] font-heading text-[clamp(32px,3.4vw,48px)] font-bold leading-[1.15] tracking-[-0.02em] text-paper">
            The numbers carry it.
          </h2>
        </div>

        <div className="tz-reveal mt-14 grid grid-cols-3 max-[640px]:grid-cols-1 [transition-delay:80ms]">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={
                i > 0
                  ? "border-l border-line pl-10 max-[640px]:mt-8 max-[640px]:border-l-0 max-[640px]:border-t max-[640px]:pl-0 max-[640px]:pt-8"
                  : "pr-10"
              }
            >
              <div className="border-l-2 border-accent pl-5">
                <div className="font-heading text-[clamp(40px,4.6vw,64px)] font-bold leading-none text-paper">
                  {values[i]}
                  <span className="text-accent2">{stat.suffix}</span>
                </div>
                <div className="mt-3 font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-grey">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
