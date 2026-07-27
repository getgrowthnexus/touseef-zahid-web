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
        className="mx-auto flex max-w-[90rem] items-baseline justify-between px-6 py-5 md:px-10"
      >
        <Link
          href="/"
          className="font-display text-2xl leading-none tracking-tight"
        >
          {site.name}
        </Link>
        <ul className="flex items-center gap-6 font-mono text-meta uppercase tracking-[0.12em] text-ink-2 md:gap-10">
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
