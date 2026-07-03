"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  GhostNumeral,
  Reveal,
  WordReveal,
} from "@/components/motion/primitives";

/* Neutral panel-toned placeholder shown while the remote shot streams in. */
const BLUR_DATA_URL =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='10'%3E%3Crect width='16' height='10' fill='%23141414'/%3E%3C/svg%3E";

// TODO: replace with real project shots (Unsplash placeholders matched by domain).
const PROJECTS = [
  {
    title: "ShipEast",
    category: "Flutter Delivery App · Jamaica",
    description:
      "Courier dispatch, rider tracking, and delivery updates for the Jamaican market — one Flutter codebase across both stores.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&auto=format&fit=crop",
    alt: "Warehouse shelves stacked with parcels ready for delivery",
  },
  {
    title: "ATWIR Brain Engine",
    category: "AI WordPress Plugin · Nigeria",
    description:
      "An AI content engine inside WordPress — drafting, tagging, and publishing workflows built for a Nigerian publisher.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop",
    alt: "Code editor with syntax-highlighted source on a dark screen",
  },
  {
    title: "Wallet Flights",
    category: "Flight-Deals Web Platform",
    description:
      "A flight-deals platform that surfaces fare drops and routes them into fast search and daily alerts.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
    alt: "Airplane wing over a bank of clouds at altitude",
  },
  {
    title: "SEO Insights",
    category: "WordPress Rank-Tracking Plugin",
    description:
      "Keyword positions and movement, tracked over time and read straight from the WordPress dashboard.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    alt: "Analytics dashboard with line charts on a laptop screen",
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const imageRef = useRef<HTMLDivElement>(null);
  /* Scale-on-scroll + slight parallax; the inner frame is 12% taller than
     its mask so the drift never exposes an edge. Transform-only. */
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-3.5%", "3.5%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 1.06]);

  const even = index % 2 === 0;

  return (
    <article className="relative grid grid-cols-12 items-center gap-y-6">
      <Reveal
        className={`row-start-1 col-span-8 max-[900px]:col-span-12 max-[900px]:col-start-1 ${
          even ? "col-start-1" : "col-start-5"
        }`}
      >
        <div
          ref={imageRef}
          className="relative aspect-[16/10] overflow-hidden bg-panel"
        >
          <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[6%]">
            <motion.div style={{ scale }} className="relative h-full w-full">
              {/* Monochrome site — imagery stays grayscale at rest and on hover. */}
              <Image
                src={project.image}
                alt={project.alt}
                fill
                loading="lazy"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                sizes="(max-width: 900px) calc(100vw - 48px), 62vw"
                className="object-cover grayscale"
              />
            </motion.div>
          </motion.div>
        </div>
      </Reveal>

      <Reveal
        delay={0.12}
        className={`relative z-10 row-start-1 col-span-5 max-[900px]:row-start-2 max-[900px]:col-span-12 max-[900px]:col-start-1 ${
          even ? "col-start-8" : "col-start-1"
        }`}
      >
        <div className="border border-hairline bg-ink p-10 max-[640px]:p-6">
          <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            {String(index + 1).padStart(2, "0")} — {project.category}
          </p>
          <h3 className="mt-4 font-heading text-[clamp(26px,2.8vw,40px)] font-bold leading-[1.05] tracking-[-0.02em]">
            {project.title}
          </h3>
          <p className="mt-4 text-[15px] leading-[1.75] text-grey">
            {project.description}
          </p>
          {/* TODO: point at the real case-study URL for each project. */}
          <a
            href="#contact"
            className="tz-link group mt-7 inline-flex items-center gap-2 py-2 font-label text-xs font-semibold uppercase tracking-[0.18em] text-paper"
          >
            View case
            <svg
              width="13"
              height="13"
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="transition-transform duration-[250ms] group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
            >
              <path d="M3 11 11 3" />
              <path d="M5 3h6v6" />
            </svg>
          </a>
        </div>
      </Reveal>
    </article>
  );
}

export default function Work() {
  return (
    <section
      id="work"
      className="tz-pad relative overflow-hidden bg-ink py-32 text-paper max-[640px]:py-20"
    >
      <GhostNumeral n="04" className="-top-8 right-[-0.05em] text-paper/[0.04]" />

      <div className="relative mx-auto w-full max-w-[1400px]">
        <Reveal>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            04 — Selected Work
          </p>
          <h2 className="mt-6 max-w-[16ch] font-heading text-[clamp(36px,4.2vw,64px)] font-bold leading-[1.05] tracking-[-0.02em]">
            <WordReveal text="Things I've shipped." />
          </h2>
        </Reveal>

        <div className="mt-24 flex flex-col gap-32 max-[900px]:mt-14 max-[900px]:gap-20">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
