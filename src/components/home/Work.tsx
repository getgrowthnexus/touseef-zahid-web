import Photo from "@/components/Photo";
import Reveal from "@/components/Reveal";
import { work } from "@/content/work";

/**
 * Selected work: the six builds as a grid of covers (3 / 2 columns). Each
 * card opens the case study on getgrowthnexus.com. Server component; the
 * hover zoom is CSS.
 */
export default function Work() {
  return (
    <section aria-labelledby="work-heading" className="page section">
      <h2 id="work-heading" className="mb-12 text-d2">
        Selected work.
      </h2>
      <Reveal as="ul" className="grid gap-y-8 sm:grid-cols-2 sm:gap-x-4 md:grid-cols-3 md:gap-x-6">
        {work.map((p) => (
          <li key={p.n}>
            <a href={p.href} target="_blank" rel="noopener" className="zoom group block">
              <Photo
                src={p.thumb}
                alt={p.alt}
                sizes="(max-width: 520px) 92vw, (max-width: 768px) 46vw, 384px"
                className="aspect-[3/2] w-full"
              />
              <h3 className="mt-4 text-[1rem] leading-snug tracking-[-0.015em] transition-colors duration-150 group-hover:text-accent sm:text-title">
                {p.name}{" "}
                <span aria-hidden="true" className="text-small text-muted">
                  ↗
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </h3>
              <p className="mt-1 text-small text-muted">
                {p.role} <span aria-hidden="true">·</span> {p.tag}
              </p>
            </a>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
