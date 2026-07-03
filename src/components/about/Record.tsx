"use client";

import Clock from "@/components/site/Clock";
import { Reveal, WordReveal } from "@/components/motion/primitives";

/* The spec sheet — hard facts only, every line verifiable elsewhere on
   the site. The live clock keeps the card a reading, not a bio box. */
const RECORD_ROWS: { label: string; value: React.ReactNode }[] = [
  { label: "Name", value: "Touseef Zahid" },
  { label: "Base", value: "Karachi, Pakistan" },
  { label: "Coordinates", value: "24.86°N — 67.00°E" },
  { label: "Role", value: "Founder, Growth Nexus" },
  { label: "Practice", value: "4+ years, self-taught" },
  { label: "Shipped", value: "200+ projects" },
  { label: "Repeat clients", value: "80%" },
  {
    label: "Handle",
    value: (
      <a
        href="https://x.com/onemanprophecy"
        target="_blank"
        rel="noopener noreferrer"
        className="tz-link"
      >
        @onemanprophecy ↗
      </a>
    ),
  },
  {
    label: "Local time",
    value: <Clock timeZone="Asia/Karachi" className="tabular-nums" />,
  },
  {
    label: "Status",
    value: (
      <span className="inline-flex items-center gap-2.5">
        <span
          aria-hidden
          className="tz-dot-pulse h-1.5 w-1.5 rounded-full bg-ink"
        />
        Open for collaborations
      </span>
    ),
  },
];

export default function Record() {
  return (
    <section
      id="record"
      className="tz-light relative bg-paper py-32 text-ink max-[640px]:py-20"
    >
      <div className="tz-pad">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="grid grid-cols-12 gap-x-12 gap-y-14 max-[900px]:grid-cols-1">
            <div className="col-span-6 max-[900px]:col-auto">
              <Reveal>
                <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
                  01 — Record
                </p>
                <h2 className="mt-6 font-heading text-[clamp(36px,4.2vw,64px)] font-bold leading-[1.05] tracking-[-0.02em]">
                  <WordReveal text="The long answer." />
                </h2>
              </Reveal>

              <Reveal delay={0.1} className="mt-10 max-w-[54ch]">
                <div className="flex flex-col gap-6 text-[16px] leading-[1.8] text-[#3d3d3d]">
                  <p>
                    I&rsquo;m Touseef Zahid — a self-taught engineer from
                    Karachi. I learned to build by shipping: client sites on
                    WordPress, Shopify, and Wix at first, each platform
                    learned deeply enough to push past its defaults. When
                    projects outgrew what themes could carry, I moved into
                    custom code — hand-built front ends, APIs, and the
                    databases behind them.
                  </p>
                  <p>
                    The freelance practice eventually needed more hands than
                    mine, so I founded Growth Nexus: a small team covering
                    strategy, design, and engineering in one place. Founding
                    an agency changed my title, not my seat — I still carry
                    every project from first brief to launch, and the work
                    still passes through my hands.
                  </p>
                  <p>
                    Online I go by <em className="not-italic font-medium text-ink">@onemanprophecy</em>.
                    The name is older than the agency — it started as a
                    private bet that one person, practising deliberately for
                    long enough, could learn to do the whole job: brand,
                    interface, and the platform underneath. Growth Nexus is
                    what that bet turned into. The projects on the homepage
                    are how it&rsquo;s going.
                  </p>
                </div>
              </Reveal>
            </div>

            {/* The record card — the page's spec sheet, pinned while the
                prose scrolls past it. */}
            <div className="col-span-5 col-start-8 max-[900px]:col-auto max-[900px]:col-start-auto">
              <Reveal delay={0.15} className="sticky top-32 max-[900px]:static">
                <div className="border border-hairlineLight bg-white px-8 py-2 max-[640px]:px-5">
                  <p className="border-b border-hairlineLight py-4 font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
                    Record card <span aria-hidden className="text-hairlineLight">/</span> TZ-01
                  </p>
                  <dl>
                    {RECORD_ROWS.map((row) => (
                      <div
                        key={row.label}
                        className="flex items-baseline justify-between gap-6 border-b border-hairlineLight py-4 last:border-b-0"
                      >
                        <dt className="shrink-0 font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-greyDeep">
                          {row.label}
                        </dt>
                        <dd className="text-right text-[14px] text-ink">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
