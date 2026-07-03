"use client";

import {
  GhostNumeral,
  Reveal,
  WordReveal,
} from "@/components/motion/primitives";

/* Working rules, not values-page poetry — each one is a constraint the
   rest of the site can be checked against. */
const PRINCIPLES = [
  {
    title: "In order, nothing skipped",
    body: "Strategy before design, design before build. Every project runs the same sequence, because rework is what happens when the sequence is skipped.",
  },
  {
    title: "Fewer, deeper",
    body: "A small number of projects at a time, each carried from first brief to launch. Depth is the whole offer — it's why most clients come back.",
  },
  {
    title: "Past the defaults",
    body: "Platforms and templates are starting points. When a project needs more, the platform gets learned deeply enough to be pushed — or replaced with custom code.",
  },
  {
    title: "Built to be maintained",
    body: "Launch is a midpoint, not a finish line. Everything ships in a state the next person can keep running — including me, a year later.",
  },
  {
    title: "Proof over promises",
    body: "Shipped systems, real numbers, and repeat clients carry the argument. If the work can't say it, this site doesn't say it.",
  },
];

export default function Principles() {
  return (
    <section className="tz-pad relative overflow-hidden bg-ink py-32 text-paper max-[640px]:py-20">
      <GhostNumeral n="02" className="-top-8 right-[-0.05em] text-paper/[0.04]" />

      <div className="relative mx-auto w-full max-w-[1400px]">
        <Reveal>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            02 — Principles
          </p>
          <h2 className="mt-6 max-w-[16ch] font-heading text-[clamp(36px,4.2vw,64px)] font-bold leading-[1.05] tracking-[-0.02em]">
            <WordReveal text="How the work gets made." />
          </h2>
          <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.7] text-grey">
            Five rules the practice runs on. Everything else on this site is
            downstream of them.
          </p>
        </Reveal>

        <div className="mt-20 border-t border-hairline max-[640px]:mt-12">
          {PRINCIPLES.map((principle, i) => (
            <Reveal key={principle.title} delay={i * 0.05} y={28}>
              <div className="grid grid-cols-12 items-baseline gap-x-4 border-b border-hairline py-9 max-[640px]:py-6">
                <span className="col-span-1 font-label text-[11px] font-semibold tracking-[0.18em] text-greyDeep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="col-span-5 font-heading text-[clamp(22px,2.6vw,36px)] font-bold leading-[1.1] tracking-[-0.02em] max-[900px]:col-span-11">
                  {principle.title}
                </h3>
                <p className="col-span-5 col-start-8 text-[15px] leading-[1.75] text-grey max-[900px]:col-span-11 max-[900px]:col-start-2 max-[900px]:mt-4">
                  {principle.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
