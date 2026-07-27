"use client";

import type { ElementType, ReactNode } from "react";
import { useInView } from "@/lib/useInView";

/**
 * A thin client wrapper that fades its (server-rendered) children up on first
 * scroll into view. The children stay RSC — only this wrapper is client — so a
 * section can use it without becoming a client component itself.
 *
 * `index` staggers cascading siblings at 60ms each (§4.4, max ~6 before the
 * rest arrive as one group — the caller caps that).
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className = "",
  index = 0,
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  index?: number;
}) {
  const { ref, inView } = useInView();
  const delay = index > 0 ? `${index * 60}ms` : undefined;

  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={delay ? { transitionDelay: delay } : undefined}
    >
      {children}
    </Tag>
  );
}
