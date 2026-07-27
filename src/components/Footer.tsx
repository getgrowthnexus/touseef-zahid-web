import { colophon, site } from "@/lib/tokens";

/** Server component, zero JS. The colophon is the site's personality in eight
 * words — keep it. */
export default function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-[90rem] flex-col gap-4 px-6 py-8 font-mono text-meta uppercase tracking-[0.12em] text-ink-3 md:flex-row md:items-center md:justify-between md:px-10">
        <p>{colophon}</p>
        <p>
          {site.role} · {site.location}
        </p>
      </div>
    </footer>
  );
}
