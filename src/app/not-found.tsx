import Link from "next/link";
import type { Metadata } from "next";

// The 404 status alone is enough for Google, but the explicit noindex stops
// this page being indexed if it is ever reached with a 200 (a soft 404 from a
// misconfigured host, for instance).
export const metadata: Metadata = {
  title: "Not found",
  robots: { index: false, follow: true },
};

// 404 — one line and one way back. Server component.
export default function NotFound() {
  return (
    <section className="page section flex min-h-[60svh] flex-col justify-center">
      <div className="max-w-measure">
        <p className="kicker">
          404 <span aria-hidden="true">—</span> Not here
        </p>
        <h1 className="text-d1">This page moved on.</h1>
        <Link href="/" className="link mt-6">
          Back to the masthead <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
