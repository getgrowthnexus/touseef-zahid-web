"use client";

import Clock from "@/components/site/Clock";
import { Reveal, WordReveal } from "@/components/motion/primitives";

/* A live status board, not a promise — only threads that are actually
   running. Facts from the design doc's "Now" chapter: own SaaS tools,
   AI-assisted systems, fewer and deeper client engagements. */
const THREADS = [
  {
    name: "SaaS tools of our own",
    status: "In build",
    note: "Products designed and engineered in-house — the same standard we hold client work to, pointed at our own ideas.",
  },
  {
    name: "AI-assisted systems",
    status: "In build",
    note: "Content and workflow engines that put a model to work inside real products — the ATWIR line of thinking, continued.",
  },
  {
    name: "Client engagements",
    status: "Open — selective",
    note: "A small number of projects at a time, each carried from first brief to launch.",
  },
];

export default function Now() {
  return (
    <section
      id="now"
      className="tz-pad relative overflow-hidden bg-panel py-32 text-paper max-[640px]:py-20"
    >
      <div className="relative mx-auto w-full max-w-[1400px]">
        <Reveal>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            05 — Now
          </p>
          <h2 className="mt-6 max-w-[16ch] font-heading text-[clamp(36px,4.2vw,64px)] font-bold leading-[1.05] tracking-[-0.02em]">
            <WordReveal text="Currently building" />
            <span aria-hidden className="tz-caret ml-2 inline-block h-[0.72em] w-[3px] translate-y-[0.06em] bg-paper" />
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-16 max-[640px]:mt-10">
          <ul>
            {THREADS.map((thread) => (
              <li
                key={thread.name}
                className="grid grid-cols-12 items-baseline gap-x-4 border-t border-hairline py-7 max-[640px]:py-5"
              >
                <div className="col-span-4 flex items-baseline gap-4 max-[900px]:col-span-12">
                  <span
                    aria-hidden
                    className="tz-dot-pulse h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-paper"
                  />
                  <p className="font-heading text-[clamp(19px,1.7vw,24px)] font-bold leading-tight tracking-[-0.01em]">
                    {thread.name}
                  </p>
                </div>
                <p className="col-span-5 text-[14px] leading-[1.7] text-grey max-[900px]:col-span-9 max-[900px]:mt-3 max-[900px]:pl-[22px]">
                  {thread.note}
                </p>
                <p className="col-span-3 justify-self-end font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-grey max-[900px]:mt-3">
                  {thread.status}
                </p>
              </li>
            ))}
            <li aria-hidden className="border-t border-hairline" />
          </ul>

          <p className="mt-12 font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep max-[640px]:mt-8">
            Logged from Karachi ·{" "}
            <Clock timeZone="Asia/Karachi" className="text-grey tabular-nums" />
          </p>
        </Reveal>
      </div>
    </section>
  );
}
