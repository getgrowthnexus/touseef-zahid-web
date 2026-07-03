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

    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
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
    <section id="top" className="tz-pad flex min-h-[88vh] items-center">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-12 items-center gap-x-12 gap-y-16 py-16 max-[900px]:grid-cols-1">
        <div className="col-span-7 max-[900px]:col-auto">
          <div className="tz-reveal">
            <div className="mb-5 h-0.5 w-4 bg-primary" />
            <div className="flex items-center gap-2.5">
              <span className="tz-dot-pulse h-2 w-2 rounded-full bg-online" />
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-textSec">
                Open for Collaborations
              </span>
            </div>
            <h1 className="mt-6 font-heading text-[clamp(44px,5.5vw,76px)] font-extrabold leading-[1.05] tracking-[-0.02em] max-[640px]:text-[40px] max-[480px]:text-[34px]">
              Touseef Zahid<span className="text-primary">.</span>
            </h1>
            <p className="mt-4 font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-text">
              Freelancer <span className="text-textSec">·</span> Entrepreneur{" "}
              <span className="text-textSec">·</span> Founder of Growth Nexus
            </p>
          </div>

          <div className="tz-reveal [transition-delay:80ms]">
            <p className="mt-6 max-w-[46ch] text-lg leading-[1.7] text-textSec">
              I design and build digital products end to end — brand, website,
              and the platform behind it. Fewer clients, deeper work, results
              that hold up.
            </p>
            <div className="mt-9 flex items-center gap-4 max-[640px]:flex-col max-[640px]:items-stretch">
              <a
                href="#contact"
                className="rounded-none bg-primary px-7 py-[14px] text-center font-label text-xs font-semibold uppercase tracking-[0.1em] text-white transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-primaryDark"
              >
                Book a Consultation
              </a>
              <a
                href="#work"
                className="rounded-none border border-text px-7 py-[14px] text-center font-label text-xs font-semibold uppercase tracking-[0.1em] text-text transition-colors duration-200 hover:bg-text hover:text-white"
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
              <div key={stat.label} className="border-l-2 border-primary pl-4">
                <div className="font-heading text-[34px] font-bold leading-none">
                  {values[i]}
                  <span className="text-primary">{stat.suffix}</span>
                </div>
                <div className="mt-2 font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-textSec">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="tz-reveal col-span-5 max-[900px]:col-auto [transition-delay:80ms]">
          <div className="relative ml-auto w-full max-w-[440px] max-[900px]:mx-auto">
            <div
              aria-hidden
              className="absolute -inset-14"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,0,0,0.08) 0%, transparent 60%)",
              }}
            />
            <div
              aria-hidden
              className="absolute -right-4 -top-4 h-[120px] w-[120px] border-r border-t border-outline"
            />
            <div className="tz-float relative overflow-hidden rounded-none bg-container shadow-[0_24px_48px_-16px_rgba(0,0,0,0.14)]">
              {/* Strict B&W site — the portrait is grayscale like every other image. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/tz-portrait.jpg"
                alt="Touseef Zahid — freelancer, entrepreneur, founder of Growth Nexus"
                className="block aspect-[4/5] w-full object-cover grayscale"
              />
              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-none border border-outline bg-[rgba(255,255,255,0.92)] px-3 py-1.5 backdrop-blur-[14px]">
                <span className="tz-dot-pulse h-1.5 w-1.5 rounded-full bg-online" />
                <span className="font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-text">
                  Online
                </span>
              </div>
              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                <span className="rounded-none border border-outline bg-[rgba(255,255,255,0.92)] px-3 py-1.5 text-xs font-medium text-text backdrop-blur-[14px]">
                  Founder · Growth Nexus
                </span>
                <span className="rounded-none bg-[rgba(17,17,17,0.85)] px-3 py-1.5 font-label text-[11px] font-semibold tracking-[0.05em] text-white backdrop-blur-[14px]">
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
