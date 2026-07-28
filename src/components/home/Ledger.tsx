import Link from "next/link";
import SectionIndex from "@/components/SectionIndex";
import Reveal from "@/components/Reveal";
import { career } from "@/content/career";

/**
 * 05 — THE LEDGER (§5.5). A condensed preview of /career: a ruled list where
 * each year is position:sticky, so it pins to the left while its role scrolls
 * past, then hands off to the next. Pure CSS sticky, no JS in the section
 * itself (only the thin Reveal wrapper). Ends with an underline-draw link.
 */
export default function Ledger() {
  const entries = career.slice(0, 4);

  return (
    <section
      aria-labelledby="ledger-heading"
      className="mx-auto max-w-[90rem] px-6 py-16 md:py-[clamp(6rem,12vh,10rem)] md:px-10"
    >
      <SectionIndex n="05" label="The Ledger" />
      <h2
        id="ledger-heading"
        className="mt-6 max-w-[16ch] font-display text-display-l"
      >
        The <em>ledger</em>.
      </h2>

      <ul className="mt-10 md:mt-16">
        {entries.map((e, i) => (
          <Reveal
            as="li"
            key={`${e.year}-${e.role}`}
            index={i}
            className="grid gap-4 border-t border-rule py-10 md:grid-cols-[12rem_1fr]"
          >
            <span className="self-start font-mono text-3xl text-ink-3 md:sticky md:top-28">
              {e.year}
            </span>
            <div>
              <p className="font-display text-display-m leading-none">{e.role}</p>
              <p className="mt-3 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
                {e.org} <span aria-hidden="true">·</span> {e.dates}
              </p>
            </div>
          </Reveal>
        ))}
      </ul>

      <div className="mt-14 border-t border-rule pt-8">
        <Link
          href="/career"
          className="link font-mono text-meta uppercase tracking-[0.12em]"
        >
          The full career <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
