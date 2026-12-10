import Link from "next/link";
import { colophon, nav, site } from "@/lib/tokens";
import { links } from "@/content/links";

/**
 * Global footer: every page link and the email in one row, then role ·
 * location and the colophon. Server component, zero JS.
 */
export default function Footer() {
  const pages = [
    ...nav,
    { label: "Questions", href: "/faq" },
    { label: "Press kit", href: "/press" },
  ];
  return (
    <footer className="page">
      <div className="grid gap-x-8 gap-y-2 border-t border-rule pt-8 pb-12 lg:grid-cols-[1fr_auto]">
        <ul className="flex flex-wrap gap-x-6">
          {pages.map((p) => (
            <li key={p.href}>
              <Link
                href={p.href}
                className="inline-flex min-h-11 items-center text-small text-ink-2 transition-colors duration-150 hover:text-accent"
              >
                {p.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={`mailto:${links.email}`}
              className="inline-flex min-h-11 items-center text-small text-ink-2 transition-colors duration-150 hover:text-accent"
            >
              {links.email}
            </a>
          </li>
        </ul>
        <p className="text-small text-muted lg:self-center">
          {site.role} <span aria-hidden="true">·</span> {site.location}
        </p>
        <p className="text-small text-muted lg:col-span-2">{colophon}</p>
      </div>
    </footer>
  );
}
