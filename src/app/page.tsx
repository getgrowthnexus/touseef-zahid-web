import { color } from "@/lib/tokens";

// Step 1 specimen. Not a real section — its only job is to let the paper, ink,
// brass and type scale be approved before any homepage section is built.

// bg class comes from the @theme tokens (bg-ink, bg-brass …) — no inline style.
const swatches: { name: string; value: string; bg: string; dark?: boolean }[] = [
  { name: "ink", value: color.ink, bg: "bg-ink", dark: true },
  { name: "ink-2", value: color.ink2, bg: "bg-ink-2", dark: true },
  { name: "ink-3", value: color.ink3, bg: "bg-ink-3", dark: true },
  { name: "rule", value: color.rule, bg: "bg-rule" },
  { name: "paper", value: color.paper, bg: "bg-paper" },
  { name: "paper-2", value: color.paper2, bg: "bg-paper-2" },
  { name: "brass", value: color.brass, bg: "bg-brass", dark: true },
  { name: "brass-dim", value: color.brassDim, bg: "bg-brass-dim", dark: true },
];

const scale: { label: string; cls: string; sample: string }[] = [
  { label: "display-xl", cls: "text-display-xl", sample: "Touseef" },
  { label: "display-l", cls: "text-display-l", sample: "Selected work" },
  { label: "display-m", cls: "text-display-m", sample: "How I work" },
];

export default function SpecimenPage() {
  return (
    <div className="mx-auto max-w-[90rem] px-6 md:px-10">
      {/* numbered plate */}
      <p className="border-b border-rule py-6 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
        00 — Specimen · paper, ink &amp; type
      </p>

      {/* the type scale */}
      <section className="border-b border-rule py-16">
        <div className="space-y-10">
          {scale.map((s) => (
            <div key={s.label} className="grid gap-2 md:grid-cols-[10rem_1fr]">
              <span className="pt-3 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
                {s.label}
              </span>
              <span className={`${s.cls} font-display`}>
                {s.sample} <em>italic</em>
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* the three families */}
      <section className="grid gap-10 border-b border-rule py-16 md:grid-cols-3">
        <div>
          <p className="mb-4 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
            Display · Instrument Serif
          </p>
          <p className="font-display text-4xl">
            Ink on paper. <em>Editorial,</em> sharp serifs, one italic word.
          </p>
        </div>
        <div>
          <p className="mb-4 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
            Text · Inter Tight
          </p>
          <p className="max-w-[42ch] text-body text-ink-2">
            Body copy sits here, left-aligned, never justified. The confidence
            comes from precision, not volume. Short sentences. Concrete nouns.
          </p>
        </div>
        <div>
          <p className="mb-4 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
            Mono · JetBrains Mono
          </p>
          <p className="font-mono text-meta uppercase tracking-[0.12em] text-ink-2">
            01 — Masthead
            <br />
            Lead Developer · Lahore, PK ·{" "}
            <span className="text-brass">Available</span>
          </p>
        </div>
      </section>

      {/* the palette */}
      <section className="py-16">
        <p className="mb-6 font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
          Palette
        </p>
        <div className="grid grid-cols-2 gap-px bg-rule sm:grid-cols-4">
          {swatches.map((sw) => (
            <div
              key={sw.name}
              className={`flex h-28 flex-col justify-between p-3 font-mono text-[0.6875rem] uppercase tracking-[0.1em] ${sw.bg}`}
            >
              <span className={sw.dark ? "text-paper" : "text-ink"}>
                {sw.name}
              </span>
              <span className={sw.dark ? "text-paper/70" : "text-ink/60"}>
                {sw.value}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
