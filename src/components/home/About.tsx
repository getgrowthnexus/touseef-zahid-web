"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import {
  GhostNumeral,
  Reveal,
  WordReveal,
} from "@/components/motion/primitives";

const CAPABILITIES = [
  "Brand & Identity",
  "Next.js & React",
  "WordPress & Shopify",
  "Supabase & APIs",
  "SaaS Products",
  "AI Automation",
];

const TIMELINE = [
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

export default function About() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.85", "end 0.4"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  return (
    <section
      id="about"
      className="tz-light tz-pad relative overflow-hidden bg-paper py-32 text-ink max-[640px]:py-20"
    >
      <GhostNumeral n="01" className="-top-10 right-[-0.05em] text-ink/[0.05]" />

      <div className="relative mx-auto w-full max-w-[1400px]">
        <div className="grid grid-cols-12 gap-x-12 gap-y-12 max-[900px]:grid-cols-1">
          <div className="col-span-5 max-[900px]:col-auto">
            <div className="sticky top-32 max-[900px]:static">
              <Reveal>
                <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
                  01 — About
                </p>
                <h2 className="mt-6 font-heading text-[clamp(36px,4.2vw,64px)] font-bold leading-[1.05] tracking-[-0.02em]">
                  <WordReveal text="The work, and the thinking behind it." />
                </h2>
              </Reveal>
            </div>
          </div>

          <div className="col-span-6 col-start-8 max-[900px]:col-auto max-[900px]:col-start-auto">
            <Reveal delay={0.1}>
              <p className="max-w-[52ch] text-[17px] leading-[1.8] text-[#3d3d3d]">
                Founder of Growth Nexus, and still hands-on with the work. I
                take a small number of projects at a time and carry each one
                from first brief to launch — strategy, design, and the
                engineering underneath. The short version of how I got here is
                below; the longer version shows up in the work itself.
              </p>
            </Reveal>
            <Reveal delay={0.18} className="mt-12">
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

        {/* Story timeline — scroll-linked progress line, horizontal on
            desktop, vertical on mobile. */}
        <div ref={timelineRef} className="mt-32 max-[900px]:mt-16">
          <div className="relative max-[900px]:hidden">
            <div className="absolute inset-x-0 top-0 h-px bg-ink/10" />
            <motion.div
              style={{ scaleX: progress }}
              className="absolute inset-x-0 top-0 h-px origin-left bg-ink"
            />
            <ol className="grid grid-cols-5 gap-x-8 pt-12">
              {TIMELINE.map((node, i) => (
                <li key={node.label} className="relative">
                  <span
                    aria-hidden
                    className="absolute -top-12 left-0 mt-[-3.5px] h-[7px] w-[7px] rotate-45 bg-ink"
                  />
                  <Reveal delay={i * 0.08} y={24}>
                    <p className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-greyDeep">
                      {node.label}
                    </p>
                    <h3 className="mt-3 font-heading text-[19px] font-bold leading-snug tracking-[-0.01em]">
                      {node.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.7] text-[#3d3d3d]">
                      {node.description}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative hidden max-[900px]:block">
            <div className="absolute bottom-2 left-[3px] top-1 w-px bg-ink/10" />
            <motion.div
              style={{ scaleY: progress }}
              className="absolute bottom-2 left-[3px] top-1 w-px origin-top bg-ink"
            />
            <ol>
              {TIMELINE.map((node, i) => (
                <li key={node.label} className="relative pb-12 pl-9 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute left-0 top-[7px] h-[7px] w-[7px] rotate-45 bg-ink"
                  />
                  <Reveal delay={i * 0.06} y={24}>
                    <p className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-greyDeep">
                      {node.label}
                    </p>
                    <h3 className="mt-2 font-heading text-[19px] font-bold leading-snug tracking-[-0.01em]">
                      {node.title}
                    </h3>
                    <p className="mt-2 max-w-[52ch] text-[14px] leading-[1.7] text-[#3d3d3d]">
                      {node.description}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
