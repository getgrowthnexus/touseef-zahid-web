/**
 * A 1px hairline — the site's primary structural device (§4.3). Runs full-bleed
 * edge to edge, so place it as a direct child of a full-width section, outside
 * the horizontal padding. Server component.
 */
export default function Rule({ className = "" }: { className?: string }) {
  return (
    <hr className={`h-px w-full border-0 bg-rule ${className}`} aria-hidden="true" />
  );
}
