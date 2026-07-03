"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
  EASE,
  GhostNumeral,
  Reveal,
  WordReveal,
} from "@/components/motion/primitives";

const SERVICES = [
  {
    title: "Brand & Visual Identity",
    tagline: "Logo, type, and colour as one system",
    description:
      "Logo, type, and colour decided as one system — so everything you ship afterwards looks like it came from the same hand.",
  },
  {
    title: "Websites & CMS",
    tagline: "Sites built to be maintained",
    description:
      "Marketing sites and content platforms on WordPress, Shopify, or Next.js — fast, editable, and built to be maintained, not just launched.",
  },
  {
    title: "Custom Development",
    tagline: "Front ends, APIs, and databases",
    description:
      "Hand-built front ends, APIs, and the databases behind them — for the projects that grow past what themes and templates can carry.",
  },
  {
    title: "SaaS Products",
    tagline: "Software people pay for",
    description:
      "Design and engineering for software people pay for — auth, billing, dashboards, and the quiet details that keep users around.",
  },
  {
    title: "IT & Agency Services",
    tagline: "White-label capacity for agencies",
    description:
      "White-label design and development for agencies and IT teams — reliable capacity that ships under your name, to your standard.",
  },
  {
    title: "Long-Term Partnerships",
    tagline: "A retained design & engineering seat",
    description:
      "A retained seat for design and engineering: an ongoing roadmap, steady releases, and someone who already knows your stack.",
  },
];

export default function Services() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section
      id="services"
      className="tz-pad relative overflow-hidden bg-ink py-32 text-paper max-[640px]:py-20"
    >
      <GhostNumeral n="03" className="-top-8 right-[-0.05em] text-paper/[0.04]" />

      <div className="relative mx-auto w-full max-w-[1400px]">
        <Reveal>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            03 — Services
          </p>
          <h2 className="mt-6 max-w-[16ch] font-heading text-[clamp(36px,4.2vw,64px)] font-bold leading-[1.05] tracking-[-0.02em]">
            <WordReveal text="Built for results." />
          </h2>
          <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.7] text-grey">
            Six engagements I take on most often — each one carried from first
            brief to launch.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-20 max-[640px]:mt-12">
          <div
            className="border-t border-hairline"
            onMouseLeave={() => setActive(null)}
          >
            {SERVICES.map((service, i) => {
              const isActive = active === i;
              const isDimmed = active !== null && !isActive;
              return (
                <div
                  key={service.title}
                  className="border-b border-hairline"
                  onMouseEnter={() => setActive(i)}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isActive}
                      onClick={() => setActive(isActive ? null : i)}
                      className="grid w-full grid-cols-12 items-baseline gap-x-4 py-8 text-left max-[640px]:py-6"
                    >
                      <span className="col-span-1 font-label text-[11px] font-semibold tracking-[0.18em] text-greyDeep">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`col-span-6 font-heading text-[clamp(24px,3.2vw,44px)] font-bold leading-[1.05] tracking-[-0.02em] transition-colors duration-300 max-[900px]:col-span-9 ${
                          isDimmed ? "text-greyDeep" : "text-paper"
                        }`}
                      >
                        {service.title}
                      </span>
                      <span className="col-span-4 text-[13px] text-grey max-[900px]:hidden">
                        {service.tagline}
                      </span>
                      <span
                        aria-hidden
                        className={`col-span-1 justify-self-end font-heading text-2xl font-light text-grey transition-transform duration-300 max-[900px]:col-span-2 ${
                          isActive ? "rotate-45" : ""
                        }`}
                      >
                        +
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="panel"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.45, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-12 gap-x-4 pb-10">
                          <p className="col-span-7 col-start-2 max-w-[60ch] text-[15px] leading-[1.75] text-grey max-[900px]:col-span-11 max-[640px]:col-span-12 max-[640px]:col-start-1">
                            {service.description}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
