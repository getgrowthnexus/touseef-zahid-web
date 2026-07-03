"use client";

const PILLS = [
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
  return (
    <section id="about" className="tz-pad py-[110px] max-[640px]:py-16">
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-12 items-start gap-x-16 gap-y-14 max-[900px]:grid-cols-1">
        <div className="col-span-5 max-[900px]:col-auto">
          <div className="sticky top-[120px] max-[900px]:static">
            <div className="tz-reveal">
              <div className="mb-5 h-0.5 w-4 bg-primary" />
              <p className="font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-primary">
                01 — About
              </p>
              <h2 className="mt-4 max-w-[560px] font-heading text-[clamp(32px,3.4vw,48px)] font-bold leading-[1.15] tracking-[-0.02em]">
                The work, and the{" "}
                <em className="not-italic text-primary">thinking</em> behind
                it.
              </h2>
              <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.7] text-textSec">
                Founder of Growth Nexus, and still hands-on with the work. I
                take a small number of projects at a time and carry each one
                from first brief to launch — strategy, design, and the
                engineering underneath. The short version of how I got here is
                on the right; the longer version shows up in the work itself.
              </p>
            </div>
            <div className="tz-reveal mt-8 flex flex-wrap gap-2.5 [transition-delay:80ms]">
              {PILLS.map((pill) => (
                <span
                  key={pill}
                  className="rounded-[4px] border border-outline px-3.5 py-2 text-xs font-medium text-text transition-colors duration-200 hover:bg-container hover:text-primary"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-7 max-[900px]:col-auto">
          <div className="relative">
            <div
              aria-hidden
              className="absolute bottom-2 left-1 top-2 w-px bg-outline"
            />
            <ol>
              {TIMELINE.map((node, i) => (
                <li
                  key={node.label}
                  className="tz-reveal relative pb-12 pl-10 last:pb-0"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <span
                    aria-hidden
                    className="absolute left-0 top-[5px] h-[9px] w-[9px] rounded-full bg-primary ring-4 ring-bg"
                  />
                  <p className="font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-textSec">
                    {node.label}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-semibold tracking-[-0.01em]">
                    {node.title}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-[15px] leading-[1.7] text-textSec">
                    {node.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
