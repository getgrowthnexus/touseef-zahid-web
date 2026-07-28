import Link from "next/link";
import { nav, site } from "@/lib/tokens";

/**
 * Server component, zero JS. Each nav label is a split-flap (§4.5): a two-deep
 * column inside an overflow-hidden slot; hovering the link slides the column up
 * so an identical label rises in from below. Pure CSS — the duplicate is
 * aria-hidden so it isn't read twice.
 */
export default function Nav() {
  return (
    <header className="border-b border-rule">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-[90rem] items-baseline justify-between gap-4 px-6 py-4 md:px-10 md:py-5"
      >
        <Link
          href="/"
          aria-label={site.name}
          className="shrink-0 font-display leading-none tracking-tight"
        >
          {/* Monogram on phones (matches the T favicon) so the full name never
              fights the nav labels for room; full name from md up. */}
          <span className="text-2xl md:hidden" aria-hidden="true">
            TZ
          </span>
          <span className="hidden text-2xl md:inline" aria-hidden="true">
            {site.name}
          </span>
        </Link>
        <ul className="flex items-center gap-x-3.5 font-mono text-meta uppercase tracking-[0.06em] text-ink-2 sm:gap-x-5 sm:tracking-[0.12em] md:gap-10">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flap-trigger transition-colors duration-[180ms] ease-out hover:text-ink"
              >
                <span className="flap">
                  <span className="flap__col">
                    <span>{item.label}</span>
                    <span aria-hidden="true">{item.label}</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
