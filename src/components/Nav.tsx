import Link from "next/link";
import { nav, site } from "@/lib/tokens";

/**
 * Server component, zero JS. The split-flap label mechanic (section 4.5) is a
 * later enhancement layered on top of this markup; the nav is fully usable
 * without it.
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
                className="transition-colors duration-[180ms] ease-out hover:text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
