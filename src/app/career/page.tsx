import type { Metadata } from "next";
import SectionIndex from "@/components/SectionIndex";
import Rule from "@/components/Rule";
import Reveal from "@/components/Reveal";
import FullBleedFigure from "@/components/FullBleedFigure";
import { career, capabilities, caseNotes, cv } from "@/content/career";

export const metadata: Metadata = {
  title: "Career",
  description:
    "The ledger — roles, capabilities and case notes for Touseef Zahid, Lead Developer.",
  alternates: { canonical: "/career" },
  openGraph: { url: "/career", title: "Career — Touseef Zahid" },
};

// /career — four sections (§7). Server component apart from Reveal wrappers.
export default function CareerPage() {
  return (
    <>
      {/* 01 — THE LEDGER: full ruled timeline, sticky year rail. */}
      <section
        aria-labelledby="career-heading"
        className="mx-auto max-w-[90rem] px-6 pt-16 md:px-10"
      >
        <SectionIndex n="01" label="The ledger" />
        <h1
          id="career-heading"
          className="mt-6 max-w-[16ch] font-display text-display-xl leading-[0.9]"
        >
          The <em>ledger</em>.
        </h1>

        <ul className="mt-16">
          {career.map((e, i) => (
            <Reveal
              as="li"
              key={`${e.year}-${e.role}`}
              index={Math.min(i, 5)}
              className="pt-10"
            >
              <div className="draw-rule mb-10" aria-hidden="true" />
              <div className="grid gap-4 md:grid-cols-[12rem_1fr]">
                <span className="self-start font-mono text-3xl text-ink-3 md:sticky md:top-28">
                  {e.year}
                </span>
                <div>
                  <p className="font-display text-display-m leading-none">
                    {e.role}
                  </p>
                  <p className="mt-3 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
                    {e.org} <span aria-hidden="true">·</span> {e.dates}
                  </p>
                  <ul className="mt-6 max-w-[60ch] space-y-2 text-body text-ink-2">
                    {e.shipped.map((s, j) => (
                      <li key={j} className="grid grid-cols-[1.25rem_1fr]">
                        <span aria-hidden="true" className="text-brass">
                          —
                        </span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <FullBleedFigure
        src="/img/career-band.jpg"
        alt="Editorial band image (placeholder stock)"
        caption="In the work · TODO(owner): replace with your own"
        priority={false}
      />

      {/* 02 — CAPABILITIES: a spec-sheet matrix, not skill bars. */}
      <section
        aria-labelledby="capabilities-heading"
        className="mx-auto max-w-[90rem] px-6 py-[clamp(6rem,12vh,10rem)] md:px-10"
      >
        <SectionIndex n="02" label="Capabilities" />
        <h2
          id="capabilities-heading"
          className="mt-6 max-w-[18ch] font-display text-display-l"
        >
          What I <em>do</em>.
        </h2>

        <table className="mt-14 w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-rule">
              <th className="py-4 font-mono text-meta font-normal uppercase tracking-[0.12em] text-ink-3">
                Capability
              </th>
              {(["Build", "Lead", "Advise"] as const).map((c) => (
                <th
                  key={c}
                  className="w-[6rem] py-4 text-right font-mono text-meta font-normal uppercase tracking-[0.12em] text-ink-3 md:w-[9rem]"
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {capabilities.map((row) => (
              <tr key={row.label} className="border-b border-rule">
                <td className="py-5 font-display text-xl">{row.label}</td>
                {[row.build, row.lead, row.advise].map((on, i) => (
                  <td key={i} className="py-5">
                    <div className="flex justify-end">
                      {on ? (
                        <span
                          className="block h-px w-8 bg-brass md:w-12"
                          aria-label="yes"
                        />
                      ) : (
                        <span className="sr-only">no</span>
                      )}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <Rule />

      {/* 03 — SELECTED SHIPPING: case notes. Real numbers only. */}
      <section
        aria-labelledby="shipping-heading"
        className="mx-auto max-w-[90rem] px-6 py-[clamp(6rem,12vh,10rem)] md:px-10"
      >
        <SectionIndex n="03" label="Selected shipping" />
        <h2
          id="shipping-heading"
          className="mt-6 max-w-[18ch] font-display text-display-l"
        >
          Selected <em>shipping</em>.
        </h2>

        <div className="mt-14 grid gap-x-16 gap-y-14 md:grid-cols-2">
          {caseNotes.map((c, i) => (
            <Reveal key={i} index={Math.min(i, 5)} className="border-t border-rule pt-8">
              <dl className="space-y-5">
                {[
                  ["Problem", c.problem],
                  ["Constraint", c.constraint],
                  ["Did", c.did],
                  ["Result", c.result],
                ].map(([label, val]) => (
                  <div key={label} className="grid gap-1 md:grid-cols-[8rem_1fr] md:gap-6">
                    <dt className="font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
                      {label}
                    </dt>
                    <dd className="max-w-[46ch] text-body text-ink-2">{val}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 04 — DOWNLOAD: inverted slab, one line. */}
      <section
        aria-labelledby="download-heading"
        className="bg-ink py-[clamp(5rem,10vh,8rem)] text-paper"
      >
        <div className="mx-auto max-w-[90rem] px-6 md:px-10">
          <SectionIndex n="04" label="Download" tone="light" />
          <h2 id="download-heading" className="sr-only">
            Download
          </h2>
          <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
            <a
              href={cv.href}
              className="link font-display text-display-m text-paper"
              download
            >
              Curriculum vitae <span aria-hidden="true">↓</span>
            </a>
            <span className="font-mono text-meta uppercase tracking-[0.12em] text-paper/50">
              {cv.meta}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
