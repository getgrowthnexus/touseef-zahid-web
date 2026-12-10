import Reveal from "@/components/Reveal";
import { methodQuote, methodStatement, principles } from "@/content/method";

/** How I work: the statement, the quote, three principles. Server component. */
export default function Method() {
  return (
    <section aria-labelledby="method-heading" className="page section">
      <Reveal className="max-w-measure">
        <h2 id="method-heading" className="mb-12 text-d2">
          How I work.
        </h2>
        <div className="prose text-lead">
          {methodStatement.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
        <blockquote className="quote">“{methodQuote}”</blockquote>
        <ul className="rows">
          {principles.map((p) => (
            <li key={p.n} className="grid grid-cols-[1.5rem_1fr] items-baseline gap-3 sm:grid-cols-[2.5rem_1fr] sm:gap-4">
              <span className="text-small text-muted">{p.n}</span>
              <div>
                <h3 className="text-title">{p.head}</h3>
                <p className="mt-1 text-ink-2">{p.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
