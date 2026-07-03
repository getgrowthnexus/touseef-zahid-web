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
      className="overflow-hidden border-y border-hairline bg-ink py-10 max-[640px]:py-7"
    >
      <div className="tz-marquee-track flex w-max items-center">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex items-center">
            {ITEMS.map((item, i) => (
              <li key={item} className="flex items-center whitespace-nowrap">
                <span
                  className={`font-heading text-[clamp(34px,5vw,72px)] font-bold uppercase leading-none tracking-[-0.02em] ${
                    i % 2 === 0 ? "text-paper" : "tz-stroke"
                  }`}
                >
                  {item}
                </span>
                <span
                  aria-hidden
                  className="mx-10 h-2 w-2 rotate-45 border border-hairline max-[640px]:mx-6"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
