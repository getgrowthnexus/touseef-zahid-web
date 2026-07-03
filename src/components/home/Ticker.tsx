"use client";

const ITEMS = [
  "Brand & Visual Identity",
  "Websites & CMS",
  "Custom Development",
  "SaaS Products",
  "AI Automation",
  "Long-Term Partnerships",
];

export default function Ticker() {
  return (
    <section
      aria-label="Capabilities"
      className="flex h-16 items-center overflow-hidden border-y border-outline bg-surface"
    >
      <div className="tz-marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-hidden={copy === 1}
            className="flex items-center"
          >
            {ITEMS.map((item) => (
              <li key={item} className="flex items-center">
                <span className="whitespace-nowrap font-label text-[13px] font-semibold uppercase tracking-[0.06em] text-textSec">
                  {item}
                </span>
                <span
                  aria-hidden
                  className="mx-8 h-[5px] w-[5px] rotate-45 bg-primary"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
