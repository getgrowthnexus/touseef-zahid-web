"use client";

const ICON_PROPS = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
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
    <section
      id="services"
      className="tz-pad relative overflow-hidden bg-ink py-[110px] max-[640px]:py-16"
    >
      <div
        aria-hidden
        className="tz-ghost absolute -right-6 -top-12 text-[clamp(200px,26vw,380px)]"
      >
        02
      </div>

      <div className="relative mx-auto w-full max-w-[1200px]">
        <div className="tz-reveal">
          <div className="mb-5 h-0.5 w-4 bg-accent" />
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-accent2">
            02 — Services
          </p>
          <h2 className="mt-4 max-w-[560px] font-heading text-[clamp(32px,3.4vw,48px)] font-bold leading-[1.15] tracking-[-0.02em] text-paper">
            Built for <em className="not-italic text-accent2">results.</em>
          </h2>
          <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.7] text-grey">
            Six engagements I take on most often — each one carried from first
            brief to launch.
          </p>
        </div>

        {/* A ledger, not a card grid: hairline rows, index, title, brief, mark. */}
        <ol className="mt-14 border-t border-line">
          {SERVICES.map((service, i) => (
            <li
              key={service.title}
              className="tz-reveal border-b border-line"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <article className="group grid grid-cols-[72px_1.1fr_1.6fr_48px] items-baseline gap-x-8 py-8 transition-colors duration-300 hover:bg-panel max-[900px]:grid-cols-[56px_1fr_48px] max-[640px]:grid-cols-[44px_1fr] max-[640px]:gap-x-4 max-[640px]:py-6">
                <span className="font-heading text-[15px] font-semibold text-accent transition-colors duration-300 group-hover:text-accent2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-heading text-[22px] font-semibold tracking-[-0.01em] text-paper max-[900px]:col-span-1">
                  {service.title}
                </h3>
                <p className="text-[15px] leading-[1.7] text-grey max-[900px]:col-start-2 max-[900px]:mt-2 max-[640px]:col-start-2">
                  {service.description}
                </p>
                <span
                  aria-hidden
                  className="flex h-11 w-11 -translate-y-1 items-center justify-center self-center rounded-[2px] border border-line text-accent2 transition-[border-color,transform] duration-300 group-hover:-translate-y-2 group-hover:border-accent max-[900px]:col-start-3 max-[900px]:row-start-1 max-[640px]:hidden"
                >
                  {service.icon}
                </span>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
