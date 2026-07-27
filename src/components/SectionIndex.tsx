/**
 * The numbered plate every section carries in its top-left (§4.3) — the ledger
 * metaphor that ties the wildly varied sections together. Server component.
 * `tone="light"` for inverted (ink) slabs.
 */
export default function SectionIndex({
  n,
  label,
  tone = "dark",
}: {
  n: string;
  label: string;
  tone?: "dark" | "light";
}) {
  return (
    <p
      className={`font-mono text-meta uppercase tracking-[0.12em] ${
        tone === "light" ? "text-paper/60" : "text-ink-3"
      }`}
    >
      {n} <span aria-hidden="true">—</span> {label}
    </p>
  );
}
