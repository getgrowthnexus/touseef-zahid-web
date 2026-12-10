import Link from "next/link";
import { career } from "@/content/career";

/** The ledger preview: role, organisation and dates; links to /career. */
export default function Ledger() {
  return (
    <section aria-labelledby="ledger-heading" className="band section">
      <div className="page">
        <div className="max-w-measure">
          <h2 id="ledger-heading" className="mb-12 text-d2">
            The ledger.
          </h2>
          <ul className="rows">
            {career.map((e) => (
              <li key={`${e.year}-${e.role}`} className="grid gap-2 sm:grid-cols-[6rem_1fr] sm:gap-6">
                <span className="font-display text-title text-accent">{e.year}</span>
                <div>
                  <h3 className="text-d3">{e.role}</h3>
                  <p className="mt-1 text-small text-muted">
                    {e.org} <span aria-hidden="true">·</span> {e.dates}
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/career" className="link mt-4">
            The full career <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
