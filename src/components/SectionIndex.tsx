/**
 * The numbered plate every section carries in its top-left (§4.3) — the ledger
 * metaphor that ties the wildly varied sections together. Server component.
 */
export default function SectionIndex({
  n,
  label,
}: {
  n: string;
  label: string;
}) {
  return (
    <p className="font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
      {n} <span aria-hidden="true">—</span> {label}
    </p>
  );
}
