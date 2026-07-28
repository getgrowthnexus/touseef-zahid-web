import Link from "next/link";
import type { Metadata } from "next";

// The 404 status alone is enough for Google, but the explicit noindex stops
// this page being indexed if it is ever reached with a 200 (a soft 404 from a
// misconfigured host, for instance).
export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false, follow: true },
};

// Editorial 404 — paper, one big serif line, one way back. Server component.
export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-[90rem] flex-col justify-center px-6 md:px-10">
      <p className="font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
        404 <span aria-hidden="true">—</span> Not here
      </p>
      <h1 className="mt-6 max-w-[16ch] font-display text-display-xl leading-[0.9]">
        This page <em>moved on</em>.
      </h1>
      <p className="mt-10">
        <Link
          href="/"
          className="link font-mono text-meta uppercase tracking-[0.12em]"
        >
          Back to the masthead <span aria-hidden="true">→</span>
        </Link>
      </p>
    </section>
  );
}
