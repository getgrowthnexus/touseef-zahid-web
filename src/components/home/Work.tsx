"use client";

/* Authored, non-photographic covers: one bespoke line-work drawing per
   project, stroke-drawn in the brown accent family. No stock imagery. */

const STROKE = "#8A6F5C";
const STROKE_SOFT = "#B9A48F";
const HAIRLINE = "rgba(255,255,255,0.10)";

function CoverShipEast() {
  return (
    <svg viewBox="0 0 800 500" aria-hidden className="block h-full w-full">
      <g stroke={HAIRLINE} strokeWidth="1">
        <line x1="0" y1="125" x2="800" y2="125" />
        <line x1="0" y1="250" x2="800" y2="250" />
        <line x1="0" y1="375" x2="800" y2="375" />
        <line x1="200" y1="0" x2="200" y2="500" />
        <line x1="400" y1="0" x2="400" y2="500" />
        <line x1="600" y1="0" x2="600" y2="500" />
      </g>
      {/* dispatch route with waypoints */}
      <path
        d="M110 380 C 240 320, 260 180, 400 210 S 620 300, 690 130"
        fill="none"
        stroke={STROKE}
        strokeWidth="2"
        strokeDasharray="8 8"
      />
      <g fill="none" stroke={STROKE_SOFT} strokeWidth="2">
        <circle cx="110" cy="380" r="10" />
        <circle cx="690" cy="130" r="10" />
        <circle cx="690" cy="130" r="22" strokeDasharray="3 5" />
      </g>
      <g fill={STROKE_SOFT}>
        <rect x="292" y="216" width="12" height="12" transform="rotate(45 298 222)" />
        <rect x="494" y="244" width="12" height="12" transform="rotate(45 500 250)" />
      </g>
      {/* parcel */}
      <g fill="none" stroke={STROKE_SOFT} strokeWidth="2" strokeLinejoin="round">
        <path d="M360 330 l45 -22 45 22 -45 22 Z" />
        <path d="M360 330 v34 l45 22 v-34" />
        <path d="M450 330 v34 l-45 22" />
      </g>
    </svg>
  );
}

function CoverAtwir() {
  return (
    <svg viewBox="0 0 800 500" aria-hidden className="block h-full w-full">
      <g stroke={HAIRLINE} strokeWidth="1">
        <line x1="0" y1="250" x2="800" y2="250" />
        <line x1="400" y1="0" x2="400" y2="500" />
      </g>
      {/* neural hub */}
      <g fill="none" stroke={STROKE} strokeWidth="1.5">
        <line x1="400" y1="250" x2="215" y2="130" />
        <line x1="400" y1="250" x2="600" y2="105" />
        <line x1="400" y1="250" x2="655" y2="330" />
        <line x1="400" y1="250" x2="240" y2="390" />
        <line x1="215" y1="130" x2="600" y2="105" strokeDasharray="4 6" />
        <line x1="655" y1="330" x2="240" y2="390" strokeDasharray="4 6" />
      </g>
      <g fill="none" stroke={STROKE_SOFT} strokeWidth="2">
        <circle cx="400" cy="250" r="34" />
        <circle cx="400" cy="250" r="52" strokeDasharray="3 6" />
        <circle cx="215" cy="130" r="14" />
        <circle cx="600" cy="105" r="14" />
        <circle cx="655" cy="330" r="14" />
        <circle cx="240" cy="390" r="14" />
      </g>
      <g fill={STROKE_SOFT}>
        <circle cx="400" cy="250" r="5" />
        <circle cx="215" cy="130" r="4" />
        <circle cx="600" cy="105" r="4" />
        <circle cx="655" cy="330" r="4" />
        <circle cx="240" cy="390" r="4" />
      </g>
    </svg>
  );
}

function CoverWalletFlights() {
  return (
    <svg viewBox="0 0 800 500" aria-hidden className="block h-full w-full">
      {/* latitude lines */}
      <g stroke={HAIRLINE} strokeWidth="1">
        <line x1="0" y1="100" x2="800" y2="100" />
        <line x1="0" y1="200" x2="800" y2="200" />
        <line x1="0" y1="300" x2="800" y2="300" />
        <line x1="0" y1="400" x2="800" y2="400" />
      </g>
      {/* great-circle arcs */}
      <path
        d="M90 400 Q 400 60 710 400"
        fill="none"
        stroke={STROKE}
        strokeWidth="2"
      />
      <path
        d="M150 430 Q 400 190 650 430"
        fill="none"
        stroke={STROKE_SOFT}
        strokeWidth="1.5"
        strokeDasharray="6 8"
      />
      <g fill="none" stroke={STROKE_SOFT} strokeWidth="2">
        <circle cx="90" cy="400" r="9" />
        <circle cx="710" cy="400" r="9" />
      </g>
      {/* plane marker on the outer arc */}
      <g transform="translate(400 230) rotate(12)">
        <path d="M0 -16 L11 12 L0 5 L-11 12 Z" fill={STROKE_SOFT} />
      </g>
    </svg>
  );
}

function CoverSeoInsights() {
  return (
    <svg viewBox="0 0 800 500" aria-hidden className="block h-full w-full">
      {/* axis and ticks */}
      <g stroke={HAIRLINE} strokeWidth="1">
        <line x1="110" y1="60" x2="110" y2="400" />
        <line x1="110" y1="400" x2="720" y2="400" />
        <line x1="110" y1="145" x2="720" y2="145" strokeDasharray="2 6" />
        <line x1="110" y1="230" x2="720" y2="230" strokeDasharray="2 6" />
        <line x1="110" y1="315" x2="720" y2="315" strokeDasharray="2 6" />
      </g>
      <g stroke={STROKE} strokeWidth="1.5">
        <line x1="102" y1="145" x2="118" y2="145" />
        <line x1="102" y1="230" x2="118" y2="230" />
        <line x1="102" y1="315" x2="118" y2="315" />
      </g>
      {/* rank climbing (down is better — the line climbs) */}
      <path
        d="M140 360 L 250 330 L 340 345 L 450 250 L 560 210 L 680 110"
        fill="none"
        stroke={STROKE_SOFT}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <g fill={STROKE_SOFT}>
        <circle cx="250" cy="330" r="4" />
        <circle cx="450" cy="250" r="4" />
        <circle cx="560" cy="210" r="4" />
      </g>
      <g fill="none" stroke={STROKE} strokeWidth="2">
        <circle cx="680" cy="110" r="9" />
        <circle cx="680" cy="110" r="20" strokeDasharray="3 5" />
      </g>
    </svg>
  );
}

const PROJECTS = [
  {
    title: "ShipEast",
    category: "Flutter Delivery App · Jamaica",
    description:
      "Courier dispatch, rider tracking, and delivery updates for the Jamaican market — one Flutter codebase across both stores.",
    cover: <CoverShipEast />,
  },
  {
    title: "ATWIR Brain Engine",
    category: "AI WordPress Plugin · Nigeria",
    description:
      "An AI content engine inside WordPress — drafting, tagging, and publishing workflows built for a Nigerian publisher.",
    cover: <CoverAtwir />,
  },
  {
    title: "Wallet Flights",
    category: "Flight-Deals Web Platform",
    description:
      "A flight-deals platform that surfaces fare drops and routes them into fast search and daily alerts.",
    cover: <CoverWalletFlights />,
  },
  {
    title: "SEO Insights",
    category: "WordPress Rank-Tracking Plugin",
    description:
      "Keyword positions and movement, tracked over time and read straight from the WordPress dashboard.",
    cover: <CoverSeoInsights />,
  },
];

export default function Work() {
  return (
    <section
      id="work"
      className="tz-pad relative overflow-hidden bg-ink py-[110px] max-[640px]:py-16"
    >
      <div
        aria-hidden
        className="tz-ghost absolute -left-6 -top-12 text-[clamp(200px,26vw,380px)]"
      >
        03
      </div>

      <div className="relative mx-auto w-full max-w-[1200px]">
        <div className="tz-reveal">
          <div className="mb-5 h-0.5 w-4 bg-accent" />
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-accent2">
            03 — Selected Work
          </p>
          <h2 className="mt-4 max-w-[560px] font-heading text-[clamp(32px,3.4vw,48px)] font-bold leading-[1.15] tracking-[-0.02em] text-paper">
            Things I&apos;ve{" "}
            <em className="not-italic text-accent2">shipped.</em>
          </h2>
        </div>

        {/* Alternating 7/5 editorial rows — no equal card grid. */}
        <div className="mt-16 flex flex-col gap-20 max-[768px]:gap-14">
          {PROJECTS.map((project, i) => {
            const flipped = i % 2 === 1;
            return (
              <div
                key={project.title}
                className="tz-reveal"
                style={{ transitionDelay: `${(i % 2) * 80}ms` }}
              >
                <article className="group grid grid-cols-12 items-center gap-x-12 gap-y-6 max-[768px]:grid-cols-1">
                  <div
                    className={`col-span-7 max-[768px]:col-auto ${
                      flipped ? "order-2 max-[768px]:order-1" : ""
                    }`}
                  >
                    <div className="tz-grid-dark overflow-hidden rounded-[2px] border border-line bg-panel transition-colors duration-300 group-hover:border-accent/60">
                      <div className="relative aspect-[16/10]">
                        <span
                          aria-hidden
                          className="tz-ghost absolute bottom-2 left-4 text-[clamp(64px,7vw,110px)]"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <div className="h-full w-full transition-transform duration-[600ms] ease-[ease] group-hover:scale-[1.03]">
                          {project.cover}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`col-span-5 max-[768px]:col-auto ${
                      flipped ? "order-1 max-[768px]:order-2" : ""
                    }`}
                  >
                    <p className="font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-accent2">
                      {project.category}
                    </p>
                    <h3 className="mt-3 font-heading text-[clamp(22px,2.2vw,28px)] font-semibold tracking-[-0.01em] text-paper">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-[46ch] text-[15px] leading-[1.7] text-grey">
                      {project.description}
                    </p>
                    {/* TODO: point at the real case-study URL for each project. */}
                    <a
                      href="#contact"
                      className="mt-6 inline-flex items-center gap-2 border-b border-line pb-1 font-label text-xs font-semibold uppercase tracking-[0.1em] text-paper transition-colors duration-200 hover:border-accent hover:text-accent2"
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
