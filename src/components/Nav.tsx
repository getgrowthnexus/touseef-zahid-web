import Link from "next/link";
import { site } from "@/lib/tokens";
import NavLinks from "@/components/NavLinks";

/**
 * Global header: the name on the left, three pill links on the right. The
 * header itself is a server component; only the links are a (tiny) client
 * component, because marking the current page needs the pathname. Below
 * 380px the links wrap to a second row, aligned to the name's left edge.
 */
export default function Nav() {
  return (
    <header>
      <div className="page flex min-h-18 flex-wrap items-center justify-between gap-x-4 max-[379px]:py-2">
        <Link
          href="/"
          className="inline-flex min-h-11 shrink-0 items-center font-display text-[1.0625rem] font-semibold tracking-[-0.02em] sm:text-[1.1875rem]"
        >
          {site.name}
        </Link>
        <NavLinks />
      </div>
    </header>
  );
}
