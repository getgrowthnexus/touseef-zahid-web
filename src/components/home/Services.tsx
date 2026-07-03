"use client";

const ICON_PROPS = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#3B35C9",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

const SERVICES = [
  {
    title: "Brand & Visual Identity",
    description:
      "Logo, type, and colour decided as one system — so everything you ship afterwards looks like it came from the same hand.",
    icon: (
      <svg {...ICON_PROPS} aria-hidden>
        <circle cx="9.5" cy="14" r="5.5" />
        <rect x="11.5" y="4.5" width="9" height="9" rx="1" />
      </svg>
    ),
  },
  {
    title: "Websites & CMS",
    description:
      "Marketing sites and content platforms on WordPress, Shopify, or Next.js — fast, editable, and built to be maintained, not just launched.",
    icon: (
      <svg {...ICON_PROPS} aria-hidden>
        <rect x="3" y="4.5" width="18" height="15" rx="1" />
        <path d="M3 9h18" />
        <path d="M6 6.75h.01M9 6.75h.01" />
      </svg>
    ),
  },
  {
    title: "Custom Development",
    description:
      "Hand-built front ends, APIs, and the databases behind them — for the projects that grow past what themes and templates can carry.",
    icon: (
      <svg {...ICON_PROPS} aria-hidden>
        <path d="m8 8-4.5 4L8 16" />
        <path d="m16 8 4.5 4L16 16" />
        <path d="m13.5 5.5-3 13" />
      </svg>
    ),
  },
  {
    title: "SaaS Products",
    description:
      "Design and engineering for software people pay for — auth, billing, dashboards, and the quiet details that keep users around.",
    icon: (
      <svg {...ICON_PROPS} aria-hidden>
        <path d="m12 3.5 8.5 4.75L12 13 3.5 8.25 12 3.5Z" />
        <path d="m3.5 12.75 8.5 4.75 8.5-4.75" />
        <path d="m3.5 16.75 8.5 4.75 8.5-4.75" />
      </svg>
    ),
  },
  {
    title: "IT & Agency Services",
    description:
      "White-label design and development for agencies and IT teams — reliable capacity that ships under your name, to your standard.",
    icon: (
      <svg {...ICON_PROPS} aria-hidden>
        <rect x="3.5" y="4" width="17" height="7" rx="1" />
        <rect x="3.5" y="13" width="17" height="7" rx="1" />
        <path d="M7 7.5h.01M7 16.5h.01" />
      </svg>
    ),
  },
  {
    title: "Long-Term Partnerships",
    description:
      "A retained seat for design and engineering: an ongoing roadmap, steady releases, and someone who already knows your stack.",
    icon: (
      <svg {...ICON_PROPS} aria-hidden>
        <path d="M21 12a9 9 0 1 1-2.6-6.4" />
        <path d="M21 4v3.6h-3.6" />
        <path d="M12 8v4.5l3 1.5" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="tz-pad bg-bg py-[110px] max-[640px]:py-16">
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="tz-reveal">
          <div className="mb-5 h-0.5 w-4 bg-primary" />
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-primary">
            02 — Services
          </p>
          <h2 className="mt-4 max-w-[560px] font-heading text-[clamp(32px,3.4vw,48px)] font-bold leading-[1.15] tracking-[-0.02em]">
            Built for <em className="not-italic text-primary">results.</em>
          </h2>
          <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.7] text-textSec">
            Six engagements I take on most often — each one carried from first
            brief to launch.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-3 gap-6 max-[900px]:grid-cols-2 max-[640px]:grid-cols-1">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className="tz-reveal"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <article className="h-full rounded-[4px] border border-outline bg-surface p-8 transition-[transform,box-shadow] duration-300 ease-[ease] hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-20px_rgba(26,23,20,0.16)]">
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[4px] bg-container">
                    {service.icon}
                  </div>
                  <span className="font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-textSec">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 font-heading text-[22px] font-semibold tracking-[-0.01em]">
                  {service.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.7] text-textSec">
                  {service.description}
                </p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
