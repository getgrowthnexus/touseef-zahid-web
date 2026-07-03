"use client";

import Image from "next/image";
import { Reveal, WordReveal } from "@/components/motion/primitives";

/* Neutral panel-toned placeholder shown while the remote shot streams in. */
const BLUR_DATA_URL =
  "data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='10'%3E%3Crect width='16' height='10' fill='%23141414'/%3E%3C/svg%3E";

// TODO: replace with real project shots (Unsplash placeholders matched by domain).
const PROJECTS = [
  {
    title: "ShipEast",
    category: "Flutter Delivery App",
    location: "Jamaica",
    description:
      "Courier dispatch, rider tracking, and delivery updates for the Jamaican market — one Flutter codebase across both stores.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1600&auto=format&fit=crop",
    alt: "Warehouse shelves stacked with parcels ready for delivery",
  },
  {
    title: "ATWIR Brain Engine",
    category: "AI WordPress Plugin",
    location: "Nigeria",
    description:
      "An AI content engine inside WordPress — drafting, tagging, and publishing workflows built for a Nigerian publisher.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1600&auto=format&fit=crop",
    alt: "Code editor with syntax-highlighted source on a dark screen",
  },
  {
    title: "Wallet Flights",
    category: "Flight-Deals Web Platform",
    location: "Worldwide",
    description:
      "A flight-deals platform that surfaces fare drops and routes them into fast search and daily alerts.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1600&auto=format&fit=crop",
    alt: "Airplane wing over a bank of clouds at altitude",
  },
  {
    title: "SEO Insights",
    category: "WordPress Rank-Tracking Plugin",
    location: "Worldwide",
    description:
      "Keyword positions and movement, tracked over time and read straight from the WordPress dashboard.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1600&auto=format&fit=crop",
    alt: "Analytics dashboard with line charts on a laptop screen",
  },
];

/* Each project is a full-viewport panel that pins; the next one slides up
   and covers it — the archive reads as a stack of shipped releases. */
function ProjectPanel({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const even = index % 2 === 0;

  return (
    <article className="sticky top-0 flex h-svh flex-col overflow-hidden border-t border-hairline bg-ink">
      {/* Panel index — oversized outline numeral bleeding off the top edge. */}
      <span
        aria-hidden
        className={`tz-stroke pointer-events-none absolute -top-[0.12em] select-none font-heading font-extrabold leading-[0.8] tracking-[-0.04em] ${
          even ? "right-[-0.04em]" : "left-[-0.04em]"
        }`}
        style={{ fontSize: "clamp(140px, 20vw, 300px)" }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="tz-pad relative flex flex-1 items-center py-24 max-[900px]:py-16 max-[640px]:py-8">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="relative">
            {/* The shot — offset to one side, never centred. */}
            <div
              className={`relative aspect-[16/10] w-[62%] overflow-hidden bg-panel max-[900px]:w-full max-[640px]:max-h-[36svh] ${
                even ? "ml-auto" : ""
              }`}
            >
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
            </div>

            {/* The title crosses the image edge; difference blend keeps it
                legible over any tone of the shot beneath it. */}
            <h3
              className={`pointer-events-none relative z-10 -mt-[0.55em] font-heading text-[clamp(44px,7.5vw,120px)] font-extrabold leading-[0.95] tracking-[-0.03em] text-paper mix-blend-difference max-[900px]:-mt-[0.4em] ${
                even ? "" : "text-right"
              }`}
            >
              {project.title}
            </h3>
          </div>

          <div
            className={`mt-10 flex max-w-[46ch] flex-col gap-5 max-[640px]:mt-7 ${
              even ? "" : "ml-auto items-end text-right"
            }`}
          >
            <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
              {project.category} <span className="text-grey">·</span>{" "}
              {project.location}
            </p>
            <p className="text-[15px] leading-[1.75] text-grey max-[640px]:text-[14px]">
              {project.description}
            </p>
            {/* TODO: point at the real case-study URL for each project. */}
            <a
              href="#contact"
              className="tz-link group inline-flex items-center gap-2 py-2 font-label text-xs font-semibold uppercase tracking-[0.18em] text-paper"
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
        </div>
      </div>

      {/* Panel footer — release-log line. */}
      <div className="tz-pad relative border-t border-hairline">
        <div className="mx-auto flex w-full max-w-[1400px] items-center justify-between py-4">
          <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            Release {String(index + 1).padStart(2, "0")} /{" "}
            {String(PROJECTS.length).padStart(2, "0")}
          </p>
          <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            In production
          </p>
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  return (
    <section id="work" className="relative bg-ink text-paper">
      <div className="tz-pad py-32 max-[640px]:py-20">
        <div className="mx-auto w-full max-w-[1400px]">
          <Reveal>
            <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
              02 — Work
            </p>
            <h2 className="mt-6 max-w-[16ch] font-heading text-[clamp(36px,4.2vw,64px)] font-bold leading-[1.05] tracking-[-0.02em]">
              <WordReveal text="Proof of work." />
            </h2>
            <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.7] text-grey">
              Four systems in production — each one designed, built, and
              shipped end to end.
            </p>
          </Reveal>
        </div>
      </div>

      {PROJECTS.map((project, i) => (
        <ProjectPanel key={project.title} project={project} index={i} />
      ))}
    </section>
  );
}
