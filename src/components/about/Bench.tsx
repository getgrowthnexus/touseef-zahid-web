"use client";

import { Reveal, WordReveal } from "@/components/motion/primitives";

/* Instruments in active use — grouped the way the work actually splits.
   Every item here is visible in shipped work (or in this very page). */
const GROUPS = [
  {
    name: "Design",
    items: ["Brand & identity systems", "Interface design", "Motion & 3D"],
  },
  {
    name: "Build",
    items: ["Next.js & React", "TypeScript", "Tailwind CSS", "Three.js"],
  },
  {
    name: "Platforms",
    items: ["WordPress", "Shopify", "Wix", "Flutter"],
  },
  {
    name: "Systems",
    items: ["Supabase & Postgres", "REST APIs", "AI automation", "Vercel"],
  },
];

export default function Bench() {
  return (
    <section className="tz-pad relative overflow-hidden bg-panel py-32 text-paper max-[640px]:py-20">
      <div className="relative mx-auto w-full max-w-[1400px]">
        <Reveal>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            03 — Bench
          </p>
          <h2 className="mt-6 max-w-[16ch] font-heading text-[clamp(36px,4.2vw,64px)] font-bold leading-[1.05] tracking-[-0.02em]">
            <WordReveal text="The instruments." />
          </h2>
          <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.7] text-grey">
            Nothing aspirational — every tool listed is in active use on
            shipped work.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 max-[640px]:mt-10">
          <div className="grid grid-cols-4 gap-x-12 gap-y-12 max-[900px]:grid-cols-2 max-[480px]:grid-cols-1">
            {GROUPS.map((group) => (
              <div key={group.name}>
                <p className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
                  {group.name}
                </p>
                <ul className="mt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="border-t border-hairline py-3 text-[14px] text-paper"
                    >
                      {item}
                    </li>
                  ))}
                  <li aria-hidden className="border-t border-hairline" />
                </ul>
              </div>
            ))}
          </div>

          {/* The bench proves itself — this page is on it. */}
          <p className="mt-14 font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep max-[640px]:mt-10">
            Fig. 03 — The page you&rsquo;re reading runs on this bench:{" "}
            <span className="text-grey">
              Next.js · Tailwind CSS · Three.js · Supabase
            </span>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
