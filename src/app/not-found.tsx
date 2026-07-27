import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Not found" };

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
