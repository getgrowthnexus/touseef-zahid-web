import Image from "next/image";

/**
 * A self-hosted image in a rounded media frame at a fixed aspect ratio. The
 * aspect ratio + width live in `className` (e.g. "aspect-[3/2] w-full") so
 * callers control the frame; the image always covers it. `large` uses the
 * card radius (photo bands, portrait). Server component.
 */
export default function Photo({
  src,
  alt,
  className = "",
  imgClassName = "",
  sizes = "100vw",
  priority = false,
  large = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  large?: boolean;
}) {
  return (
    <div className={`media ${large ? "media-lg" : ""} ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`object-cover ${imgClassName}`}
      />
    </div>
  );
}
