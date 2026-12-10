"use client";

import type { ElementType, ReactNode } from "react";
import { useInView } from "@/lib/useInView";

/**
 * A thin client wrapper that fades its (server-rendered) children up 8px the
 * first time they scroll into view. Children stay server components.
 */
export default function Reveal({
  children,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}) {
  const { ref, state } = useInView();
  const cls = state === "idle" ? "" : state === "armed" ? "reveal" : "reveal is-in";
  return (
    <Tag ref={ref} className={`${cls} ${className}`.trim() || undefined}>
      {children}
    </Tag>
  );
}
