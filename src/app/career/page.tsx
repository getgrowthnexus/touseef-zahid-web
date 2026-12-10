import type { Metadata } from "next";
import Reveal from "@/components/Reveal";
import PhotoBand from "@/components/PhotoBand";
import JsonLd from "@/components/JsonLd";
import { breadcrumbGraph, typedPageGraph, pageMeta } from "@/lib/seo";
import { career, capabilities, caseNotes } from "@/content/career";

const careerDescription =
  "The ledger — the roles, capabilities and shipped work behind Touseef Zahid: developer, entrepreneur and founder of Growth Nexus.";

export const metadata: Metadata = pageMeta({
  title: "Touseef Zahid — Career, Roles & Shipped Work",
  ogTitle: "Touseef Zahid — Career",
  path: "/career",
  description:
    careerDescription,
});

const cols = ["Build", "Lead", "Advise"] as const;

// /career — the ledger, a photo band, the capability table, case notes.
export default function CareerPage() {
  return (
    <>
      <JsonLd data={breadcrumbGraph("Career", "/career")} />
      <JsonLd
        data={typedPageGraph("AboutPage", "/career", "Touseef Zahid — Career", careerDescription)}
      />

      <section aria-labelledby="career-heading" className="page section pt-[clamp(2.5rem,6vw,5rem)]">
        <div className="max-w-measure">
          <p className="kicker">Career</p>
          <h1 id="career-heading" className="text-d1">
            The ledger.
          </h1>
          <ul className="rows mt-12">
            {career.map((e) => (
              <li key={`${e.year}-${e.role}`} className="grid gap-2 sm:grid-cols-[6rem_1fr] sm:gap-6">
                <span className="font-display text-title text-accent">{e.year}</span>
                <div>
                  <h2 className="text-d3">{e.role}</h2>
                  <p className="mt-1 text-small text-muted">
                    {e.org} <span aria-hidden="true">·</span> {e.dates}
                  </p>
                  <ul className="dash-list mt-4 text-ink-2">
                    {e.shipped.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PhotoBand
        src="/img/career-band.jpg"
        alt="A laptop on a wooden desk against a plain grey wall"
        caption="The work, up close"
      />

      <section aria-labelledby="capabilities-heading" className="page section">
        <p className="kicker">Capabilities</p>
        <h2 id="capabilities-heading" className="mb-12 text-d2">
          What I do.
        </h2>
        <Reveal className="card">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr>
                <th scope="col" className="pb-4 text-small font-medium text-muted">
                  Capability
                </th>
                {cols.map((c) => (
                  <th
                    key={c}
                    scope="col"
                    className="w-14 px-1 pb-4 text-center text-[0.75rem] font-medium text-muted sm:w-24 sm:text-small"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {capabilities.map((row) => (
                <tr key={row.label} className="border-t border-rule">
                  <th scope="row" className="py-4 pr-2 text-left font-display text-[1rem] font-medium sm:text-title">
                    {row.label}
                  </th>
                  {[row.build, row.lead, row.advise].map((on, i) => (
                    <td key={cols[i]} className="py-4 text-center">
                      {on ? (
                        <span className="inline-block size-2.5 rounded-full bg-accent" role="img" aria-label="yes" />
                      ) : (
                        <span className="inline-block h-px w-2.5 bg-rule align-middle" role="img" aria-label="no" />
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </section>

      <section aria-labelledby="shipping-heading" className="page section">
        <h2 id="shipping-heading" className="mb-12 text-d2">
          Selected shipping.
        </h2>
        <Reveal as="ul" className="grid gap-4 md:grid-cols-3 md:gap-6">
          {caseNotes.map((c) => (
            <li key={c.problem} className="card">
              <dl className="space-y-4">
                {(
                  [
                    ["Problem", c.problem],
                    ["Constraint", c.constraint],
                    ["Did", c.did],
                    ["Result", c.result],
                  ] as const
                ).map(([label, val]) => (
                  <div key={label}>
                    <dt className="text-small font-medium text-accent">{label}</dt>
                    <dd className="mt-0.5 text-[1rem] text-ink-2">{val}</dd>
                  </div>
                ))}
              </dl>
            </li>
          ))}
        </Reveal>
      </section>
    </>
  );
}
