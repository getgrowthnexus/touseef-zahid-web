"use client";

import Link from "next/link";
import { Magnetic, Reveal, WordReveal } from "@/components/motion/primitives";

/* The dossier closes the way a file does — by pointing at the evidence. */
export default function Handoff() {
  return (
    <section className="tz-pad relative overflow-hidden border-t border-hairline bg-ink py-32 text-paper max-[640px]:py-20">
      <div className="relative mx-auto w-full max-w-[1400px]">
        <Reveal>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            End of file
          </p>
          <h2 className="mt-6 max-w-[14ch] font-heading text-[clamp(40px,5.5vw,88px)] font-bold leading-[1.02] tracking-[-0.03em]">
            <WordReveal text="The rest is in the work." />
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-14 flex items-center gap-10 max-[480px]:flex-col max-[480px]:items-start max-[480px]:gap-6">
            <Magnetic>
              <Link
                href="/#work"
                className="tz-link py-2 font-label text-xs font-bold uppercase tracking-[0.18em] text-paper"
              >
                View the work&ensp;
                <span aria-hidden className="inline-block">
                  ↗
                </span>
              </Link>
            </Magnetic>
            <Link
              href="/#contact"
              className="tz-link py-2 font-label text-xs font-semibold uppercase tracking-[0.18em] text-grey transition-colors duration-200 hover:text-paper"
            >
              Start a project
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
