"use client";

// TODO: replace with real project shots (Unsplash placeholders matched by domain).
const PROJECTS = [
  {
    title: "ShipEast",
    category: "Flutter Delivery App · Jamaica",
    description:
      "Courier dispatch, rider tracking, and delivery updates for the Jamaican market — one Flutter codebase across both stores.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    alt: "Warehouse shelves stacked with parcels ready for delivery",
  },
  {
    title: "ATWIR Brain Engine",
    category: "AI WordPress Plugin · Nigeria",
    description:
      "An AI content engine inside WordPress — drafting, tagging, and publishing workflows built for a Nigerian publisher.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
    alt: "Code editor with syntax-highlighted source on a dark screen",
  },
  {
    title: "Wallet Flights",
    category: "Flight-Deals Web Platform",
    description:
      "A flight-deals platform that surfaces fare drops and routes them into fast search and daily alerts.",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
    alt: "Airplane wing over a bank of clouds at altitude",
  },
  {
    title: "SEO Insights",
    category: "WordPress Rank-Tracking Plugin",
    description:
      "Keyword positions and movement, tracked over time and read straight from the WordPress dashboard.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    alt: "Analytics dashboard with line charts on a laptop screen",
  },
];

export default function Work() {
  return (
    <section id="work" className="tz-pad py-[110px] max-[640px]:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="tz-reveal">
          <div className="mb-5 h-0.5 w-4 bg-primary" />
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
            03 — Selected Work
          </p>
          <h2 className="mt-4 max-w-[560px] font-heading text-[clamp(32px,3.4vw,48px)] font-bold leading-[1.15] tracking-[-0.02em]">
            Things I&apos;ve{" "}
            <em className="not-italic text-primary">shipped.</em>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-6 max-[768px]:grid-cols-1">
          {PROJECTS.map((project, i) => (
            <div
              key={project.title}
              className="tz-reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <article className="group h-full overflow-hidden rounded-none border border-outline bg-surface">
                <div className="aspect-[16/10] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="h-full w-full object-cover grayscale transition-transform duration-[600ms] ease-[ease] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-8 max-[640px]:p-6">
                  <p className="font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-primary">
                    {project.category}
                  </p>
                  <h3 className="mt-3 font-heading text-[20px] font-semibold tracking-[-0.01em]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.7] text-textSec">
                    {project.description}
                  </p>
                  {/* TODO: point at the real case-study URL for each project. */}
                  <a
                    href="#contact"
                    className="mt-5 inline-flex items-center gap-2 font-label text-xs font-semibold uppercase tracking-[0.1em] text-text underline decoration-1 underline-offset-[3px] transition-colors duration-200 hover:text-primary"
                  >
                    View case
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden
                      className="transition-transform duration-[250ms] ease-[ease] group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                    >
                      <path d="M3 11 11 3" />
                      <path d="M5 3h6v6" />
                    </svg>
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
