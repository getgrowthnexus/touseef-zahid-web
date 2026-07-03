"use client";

import { useEffect, useRef, useState } from "react";

const STATS = [
  { target: 4, suffix: "+", label: "Years" },
  { target: 200, suffix: "+", label: "Projects" },
  { target: 98, suffix: "%", label: "Satisfaction" },
  { target: 80, suffix: "%", label: "Repeat Clients" },
];

export default function Hero() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState(() => STATS.map(() => 0));

  useEffect(() => {
    const el = statsRef.current;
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
      id="top"
      className="tz-pad relative flex min-h-[88vh] items-center overflow-hidden bg-ink"
    >
      {/* Oversized ghost initials bleed off the right edge — texture, not decoration. */}
      <div
        aria-hidden
        className="tz-ghost absolute -right-10 top-1/2 -translate-y-1/2 text-[clamp(280px,38vw,560px)] max-[900px]:hidden"
      >
        TZ
      </div>

      <div className="relative mx-auto grid w-full max-w-[1200px] grid-cols-12 items-center gap-x-12 gap-y-16 py-16 max-[900px]:grid-cols-1">
        <div className="col-span-7 max-[900px]:col-auto">
          <div className="tz-reveal">
            <div className="mb-5 h-0.5 w-4 bg-accent" />
            <div className="flex items-center gap-2.5">
              <span className="tz-dot-pulse h-2 w-2 rounded-full bg-accent2" />
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-grey">
                Open for Collaborations
              </span>
            </div>
            <h1 className="mt-6 font-heading text-[clamp(44px,5.5vw,76px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-paper max-[640px]:text-[40px] max-[480px]:text-[34px]">
              Touseef Zahid<span className="text-accent">.</span>
            </h1>
            <p className="mt-4 font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-accent2">
              Freelancer <span className="text-greydeep">·</span> Entrepreneur{" "}
              <span className="text-greydeep">·</span> Founder of Growth Nexus
            </p>
          </div>

          <div className="tz-reveal [transition-delay:80ms]">
            <p className="mt-6 max-w-[46ch] text-lg leading-[1.7] text-grey">
              I design and build digital products end to end — brand, website,
              and the platform behind it. Fewer clients, deeper work, results
              that hold up.
            </p>
            <div className="mt-9 flex items-center gap-4 max-[640px]:flex-col max-[640px]:items-stretch">
              <a
                href="#contact"
                className="rounded-[2px] bg-accent px-7 py-[14px] text-center font-label text-xs font-semibold uppercase tracking-[0.1em] text-paper transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-accent2 hover:text-ink"
              >
                Book a Consultation
              </a>
              <a
                href="#work"
                className="rounded-[2px] border border-line px-7 py-[14px] text-center font-label text-xs font-semibold uppercase tracking-[0.1em] text-paper transition-colors duration-200 hover:border-accent2 hover:text-accent2"
              >
                View Work
              </a>
            </div>
          </div>

          <div
            ref={statsRef}
            className="tz-reveal mt-14 grid grid-cols-4 gap-6 max-[640px]:grid-cols-2 max-[640px]:gap-y-8 [transition-delay:160ms]"
          >
            {STATS.map((stat, i) => (
              <div key={stat.label} className="border-l-2 border-accent pl-4">
                <div className="font-heading text-[34px] font-bold leading-none text-paper">
                  {values[i]}
                  <span className="text-accent2">{stat.suffix}</span>
                </div>
                <div className="mt-2 font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-grey">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Identity plate — a drafted type-specimen of the monogram, in place of a photo. */}
        <div className="tz-reveal col-span-5 max-[900px]:col-auto [transition-delay:80ms]">
          <div className="relative ml-auto w-full max-w-[440px] max-[900px]:mx-auto">
            <div
              aria-hidden
              className="absolute -right-4 -top-4 h-[120px] w-[120px] border-r border-t border-line"
            />
            <div className="tz-float tz-grid-dark relative overflow-hidden rounded-[2px] border border-line bg-brown">
              <svg
                viewBox="0 0 440 550"
                role="img"
                aria-label="Monogram plate — the letters T and Z drawn as a drafting specimen"
                className="block aspect-[4/5] w-full"
              >
                {/* registration hairlines */}
                <line x1="0" y1="110" x2="440" y2="110" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
                <line x1="0" y1="440" x2="440" y2="440" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
                <line x1="60" y1="0" x2="60" y2="550" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
                <line x1="380" y1="0" x2="380" y2="550" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
                {/* crosshair ticks at the intersections */}
                <g stroke="#8A6F5C" strokeWidth="1.5">
                  <line x1="52" y1="110" x2="68" y2="110" />
                  <line x1="60" y1="102" x2="60" y2="118" />
                  <line x1="372" y1="440" x2="388" y2="440" />
                  <line x1="380" y1="432" x2="380" y2="448" />
                </g>
                {/* the monogram, stroke-drawn */}
                <g
                  fill="none"
                  stroke="#B9A48F"
                  strokeWidth="2"
                  strokeLinecap="square"
                >
                  {/* T */}
                  <path d="M100 180 H240 M170 180 V370" />
                  {/* Z, overlapping the T's field */}
                  <path d="M210 220 H340 L210 400 H340" stroke="#8A6F5C" />
                </g>
                {/* baseline arc — the drafting compass mark */}
                <path
                  d="M100 460 A 180 180 0 0 1 340 460"
                  fill="none"
                  stroke="rgba(185,164,143,0.35)"
                  strokeWidth="1.5"
                  strokeDasharray="4 6"
                />
              </svg>

              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-line bg-[rgba(10,10,10,0.75)] px-3 py-1.5 backdrop-blur-[14px]">
                <span className="tz-dot-pulse h-1.5 w-1.5 rounded-full bg-accent2" />
                <span className="font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-paper">
                  Open for work
                </span>
              </div>
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <span className="rounded-[2px] border border-line bg-[rgba(10,10,10,0.75)] px-3 py-1.5 text-xs font-medium text-paper backdrop-blur-[14px]">
                  Founder · Growth Nexus
                </span>
                <span className="rounded-full bg-[rgba(250,250,247,0.92)] px-3 py-1.5 font-label text-[11px] font-semibold tracking-[0.05em] text-ink backdrop-blur-[14px]">
                  @onemanprophecy
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
