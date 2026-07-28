import Photo from "@/components/Photo";

/**
 * A single full-bleed editorial image band with a mono caption tucked to one
 * side — the site's one place where a photograph carries a section on its own.
 * Cinematic ratio, hairline caption. Server component. Swap the file in
 * /public/img to change the image — no code change needed.
 */
export default function FullBleedFigure({
  src,
  alt,
  caption,
  priority = false,
}: {
  src: string;
  alt: string;
  caption: string;
  priority?: boolean;
}) {
  return (
    <figure className="relative">
      <Photo
        src={src}
        alt={alt}
        priority={priority}
        sizes="100vw"
        className="aspect-[2/1] w-full md:aspect-[21/9]"
      />
      <figcaption className="mx-auto flex max-w-[90rem] justify-end px-6 py-4 font-mono text-meta uppercase tracking-[0.12em] text-ink-3 md:px-10">
        {caption}
      </figcaption>
    </figure>
  );
}
