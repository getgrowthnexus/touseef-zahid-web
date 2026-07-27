/**
 * A labelled placeholder standing in for an owner-supplied asset (§9), at the
 * exact aspect ratio the real image will use — so layout is final before the
 * photo arrives. Server component. Swap for next/image when the file exists.
 */
export default function Placeholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center border border-rule bg-paper-2 p-4 text-center font-mono text-meta uppercase tracking-[0.12em] text-ink-3 ${className}`}
    >
      {label}
    </div>
  );
}
