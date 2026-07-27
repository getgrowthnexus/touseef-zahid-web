import Image from "next/image";

/**
 * A self-hosted image at a fixed aspect ratio. Sources live in /public/img and
 * are optimised by next/image at request time. The aspect ratio + width live in
 * `className` (e.g. "aspect-[3/2] w-full") so callers control the frame; the
 * image always covers it. Zero border-radius, paper backing while it loads.
 *
 * The stock imagery is monochrome by design (it sits on warm paper next to the
 * single brass accent). When the owner supplies real photos, only the file in
 * /public/img changes — no component edits needed. Server component.
 */
export default function Photo({
  src,
  alt,
  className = "",
  sizes = "100vw",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden bg-paper-2 ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
