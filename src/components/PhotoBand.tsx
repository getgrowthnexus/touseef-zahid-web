import Photo from "@/components/Photo";

/**
 * One wide photograph across the page width with a small caption under it.
 * Used once on the home page and once on /career. Server component.
 */
export default function PhotoBand({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <section className="page section">
      <figure>
        <Photo
          src={src}
          alt={alt}
          large
          sizes="(max-width: 1328px) 92vw, 1200px"
          className="aspect-[4/3] w-full sm:aspect-[16/7]"
        />
        <figcaption className="mt-3 text-small text-muted">{caption}</figcaption>
      </figure>
    </section>
  );
}
