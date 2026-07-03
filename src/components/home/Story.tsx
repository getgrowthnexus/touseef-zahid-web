"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal, WordReveal } from "@/components/motion/primitives";

const CAPABILITIES = [
  "Brand & Identity",
  "Next.js & React",
  "WordPress & Shopify",
  "Supabase & APIs",
  "SaaS Products",
  "AI Automation",
];

/* The real arc, told as chapters. Order is the information here — each
   chapter only exists because the previous one ran out of room. */
const CHAPTERS = [
  {
    label: "Origin",
    title: "Started with curiosity",
    description:
      "Self-taught, starting with a screen and a lot of curiosity — years of deliberate practice that slowly turned into a craft.",
  },
  {
    label: "Web Platforms",
    title: "Learning the platforms",
    description:
      "Built client sites on WordPress, Shopify, and Wix — learning each platform deeply enough to push past its defaults when a project needed it.",
  },
  {
    label: "Custom Development",
    title: "From platforms to code",
    description:
      "Projects grew past what themes could carry, so I moved into custom development — hand-built front ends, APIs, and the databases behind them.",
  },
  {
    label: "Growth Nexus",
    title: "Founded Growth Nexus",
    description:
      "Turned a freelance practice into an agency: a small team covering strategy, design, and engineering in one place, so every project is considered from brief to launch.",
  },
  {
    label: "Now",
    title: "Building products",
    description:
      "Alongside client work, I'm building products of our own — SaaS tools and AI-assisted systems — and taking on fewer, deeper engagements.",
  },
];

/* The receipts — counted up once, in an inverted band that closes the
   chapter list like a ledger line under a column of figures. */
const LEDGER = [
  { target: 4, suffix: "+", label: "Years of practice" },
  { target: 200, suffix: "+", label: "Projects delivered" },
  { target: 98, suffix: "%", label: "Client satisfaction" },
  { target: 80, suffix: "%", label: "Repeat clients" },
];

function Ledger() {
  const ref = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState(() => LEDGER.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        /* Reduced motion: jump straight to the final numbers. */
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          setValues(LEDGER.map((s) => s.target));
          return;
        }
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1500, 1);
          const ease = 1 - Math.pow(1 - p, 3);
          setValues(LEDGER.map((s) => Math.floor(ease * s.target)));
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
    <div ref={ref} className="border-t border-hairline bg-ink text-paper">
      <div className="tz-pad">
        <div className="mx-auto grid w-full max-w-[1400px] grid-cols-4 max-[900px]:grid-cols-2">
          {LEDGER.map((stat, i) => (
            <div
              key={stat.label}
              className={`py-14 max-[640px]:py-9 ${
                i > 0
                  ? "border-l border-hairline pl-10 max-[900px]:pl-6"
                  : ""
              } ${i >= 2 ? "max-[900px]:border-t" : ""} ${
                i === 2 ? "max-[900px]:border-l-0 max-[900px]:pl-0" : ""
              }`}
            >
              <div className="font-heading text-[clamp(40px,4.6vw,80px)] font-extrabold leading-[0.9] tracking-[-0.03em]">
                {values[i]}
                <span className="tz-stroke">{stat.suffix}</span>
              </div>
              <div className="mt-4 font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-grey">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Story() {
  const chaptersRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: chaptersRef,
    offset: ["start 0.8", "end 0.5"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  return (
    <section
      id="story"
      className="tz-light relative overflow-hidden bg-paper text-ink"
    >
      <div className="tz-pad pt-32 max-[640px]:pt-20">
        <div className="relative mx-auto w-full max-w-[1400px]">
          <div className="grid grid-cols-12 gap-x-12 gap-y-12 max-[900px]:grid-cols-1">
            <div className="col-span-5 max-[900px]:col-auto">
              <div className="sticky top-32 max-[900px]:static">
                <Reveal>
                  <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
                    01 — Story
                  </p>
                  <h2 className="mt-6 font-heading text-[clamp(36px,4.2vw,64px)] font-bold leading-[1.05] tracking-[-0.02em]">
                    <WordReveal text="Built in order. Nothing skipped." />
                  </h2>
                  <p className="mt-8 max-w-[44ch] text-[16px] leading-[1.8] text-[#3d3d3d]">
                    Founder of Growth Nexus, and still hands-on with the work.
                    I take a small number of projects at a time and carry each
                    one from first brief to launch — strategy, design, and the
                    engineering underneath.
                  </p>
                </Reveal>
                <Reveal delay={0.15} className="mt-12">
                  <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
                    Capabilities
                  </p>
                  <ul className="mt-4 grid grid-cols-2 gap-x-10 max-[480px]:grid-cols-1">
                    {CAPABILITIES.map((item) => (
                      <li
                        key={item}
                        className="border-t border-hairlineLight py-3 text-[14px] text-ink"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </div>
            </div>

            {/* Chapter column — a scroll-drawn spine with alternating
                offsets, so the history reads as terrain, not a table. */}
            <div
              ref={chaptersRef}
              className="relative col-span-6 col-start-7 max-[900px]:col-auto max-[900px]:col-start-auto"
            >
              <div className="absolute bottom-4 left-[3px] top-2 w-px bg-ink/10" />
              <motion.div
                style={{ scaleY: progress }}
                className="absolute bottom-4 left-[3px] top-2 w-px origin-top bg-ink"
              />
              <ol>
                {CHAPTERS.map((chapter, i) => (
                  <li
                    key={chapter.label}
                    className={`relative pb-20 pl-10 last:pb-4 max-[640px]:pb-14 ${
                      i % 2 === 1 ? "min-[901px]:pl-[22%]" : ""
                    }`}
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-[10px] h-[7px] w-[7px] rotate-45 bg-ink"
                    />
                    <Reveal delay={i * 0.05} y={28}>
                      <p className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-greyDeep">
                        {String(i + 1).padStart(2, "0")} · {chapter.label}
                      </p>
                      <h3 className="mt-3 font-heading text-[clamp(22px,2.2vw,30px)] font-bold leading-snug tracking-[-0.01em]">
                        {chapter.title}
                      </h3>
                      <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.75] text-[#3d3d3d]">
                        {chapter.description}
                      </p>
                    </Reveal>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-24 max-[640px]:mt-14">
        <Ledger />
      </div>
    </section>
  );
}
