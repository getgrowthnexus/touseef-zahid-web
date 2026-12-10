"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/tokens";

/** The primary links. The current page gets aria-current and the soft pill. */
export default function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Primary" className="max-[379px]:-ml-2 max-[379px]:w-full">
      <ul className="flex items-center gap-0.5 sm:gap-1">
        {nav.map((item) => {
          const current = pathname === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={current ? "page" : undefined}
                className="inline-flex min-h-11 items-center rounded-full px-2 text-small whitespace-nowrap text-ink-2 transition-colors duration-150 ease-out hover:bg-accent-soft hover:text-accent aria-[current=page]:bg-accent-soft aria-[current=page]:text-accent min-[400px]:px-3 sm:px-3.5 sm:text-[0.9375rem]"
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
