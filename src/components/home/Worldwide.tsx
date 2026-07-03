"use client";

import dynamic from "next/dynamic";
import Clock from "@/components/site/Clock";
import { Reveal, WordReveal } from "@/components/motion/primitives";

/* The globe canvas is decorative — lazy, client-only, IO-paused. */
const GlobeScene = dynamic(() => import("./GlobeScene"), { ssr: false });

/* Real deployments only: Jamaica = ShipEast, Nigeria = ATWIR, Finland =
   shipped SaaS platform, Karachi = where all of it is engineered. */
const LOCATIONS = [
  {
    city: "Karachi",
    country: "Pakistan",
    note: "Home base — Growth Nexus",
    timeZone: "Asia/Karachi",
  },
  {
    city: "Kingston",
    country: "Jamaica",
    note: "ShipEast — delivery network",
    timeZone: "America/Jamaica",
  },
  {
    city: "Lagos",
    country: "Nigeria",
    note: "ATWIR — AI publishing engine",
    timeZone: "Africa/Lagos",
  },
  {
    city: "Helsinki",
    country: "Finland",
    note: "SaaS platform in production",
    timeZone: "Europe/Helsinki",
  },
];

export default function Worldwide() {
  return (
    <section
      id="worldwide"
      className="tz-pad relative overflow-hidden border-t border-hairline bg-ink py-32 text-paper max-[640px]:py-20"
    >
      <div className="relative mx-auto w-full max-w-[1400px]">
        <Reveal>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            03 — Worldwide
          </p>
          <h2 className="mt-6 max-w-[16ch] font-heading text-[clamp(36px,4.2vw,64px)] font-bold leading-[1.05] tracking-[-0.02em]">
            <WordReveal text="Shipped across time zones." />
          </h2>
          <p className="mt-6 max-w-[52ch] text-[15px] leading-[1.7] text-grey">
            Every system on this page is running somewhere right now. These
            clocks are live.
          </p>
        </Reveal>

        <div className="mt-20 grid grid-cols-12 items-center gap-x-12 gap-y-14 max-[900px]:mt-12 max-[900px]:grid-cols-1">
          {/* The station board — one row per running deployment. */}
          <Reveal delay={0.1} className="col-span-6 max-[900px]:col-auto">
            <ul>
              {LOCATIONS.map((location) => (
                <li
                  key={location.city}
                  className="grid grid-cols-12 items-baseline gap-x-4 border-t border-hairline py-6 max-[640px]:py-5"
                >
                  <div className="col-span-5 max-[640px]:col-span-12">
                    <p className="font-heading text-[clamp(20px,1.8vw,26px)] font-bold leading-tight tracking-[-0.01em]">
                      {location.city}
                    </p>
                    <p className="mt-1 font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
                      {location.country}
                    </p>
                  </div>
                  <p className="col-span-4 text-[13px] leading-[1.6] text-grey max-[640px]:col-span-8 max-[640px]:mt-3">
                    {location.note}
                  </p>
                  <Clock
                    timeZone={location.timeZone}
                    className="col-span-3 justify-self-end font-label text-[13px] font-semibold tracking-[0.08em] text-paper tabular-nums max-[640px]:col-span-4 max-[640px]:mt-3"
                  />
                </li>
              ))}
              <li aria-hidden className="border-t border-hairline" />
            </ul>
          </Reveal>

          {/* The globe — the hero's particle dust, resolved into a world. */}
          <div className="relative col-span-6 aspect-square max-h-[560px] w-full max-[900px]:col-auto max-[900px]:mx-auto max-[900px]:max-w-[480px]">
            <GlobeScene />
          </div>
        </div>
      </div>
    </section>
  );
}
