import { now, stack } from "@/content/now";

/** Currently: three tiles (now / reading / since) and the stack as tags. */
export default function Currently() {
  const tiles = [
    { label: "Now", value: now.building },
    { label: "Reading", value: now.reading },
    { label: "Since", value: now.since },
  ];
  return (
    <section aria-labelledby="currently-heading" className="page section">
      <div className="max-w-measure">
        <h2 id="currently-heading" className="kicker">
          Currently
        </h2>
        <dl className="grid gap-4 sm:grid-cols-3">
          {tiles.map((t) => (
            <div key={t.label} className="rounded-media bg-surface p-6">
              <dt className="text-small text-muted">{t.label}</dt>
              <dd className="mt-1 font-display text-title">{t.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Stack">
          {stack.map((s) => (
            <li key={s} className="tag">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
