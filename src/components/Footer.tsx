import Link from "next/link";
import { site } from "@/lib/tokens";
import { links } from "@/content/links";

/**
 * Global chrome footer. The personality colophon lives in the contact slabs
 * (§5.6, §8.3), so this stays a thin ledger line — role · location and one way
 * in — and doesn't repeat it. Server component, zero JS.
 */
export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-4 px-6 py-8 font-mono text-meta uppercase tracking-[0.12em] text-ink-3 md:flex-row md:items-center md:justify-between md:px-10">
        <p>
          {site.role} <span aria-hidden="true">·</span> {site.location}
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-2">
          <Link href="/faq" className="link text-ink-2">
            Questions
          </Link>
          <Link href="/press" className="link text-ink-2">
            Press kit
          </Link>
          <Link href={`mailto:${links.email}`} className="link text-ink-2">
            {links.email}
          </Link>
        </p>
      </div>
    </footer>
  );
}
