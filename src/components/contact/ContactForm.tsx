"use client";

import { useActionState, useEffect, useState } from "react";
import { submitContact, type ContactState } from "@/app/get-in-touch/actions";

const initial: ContactState = { ok: false };
const budgets = ["Under $5k", "$5–15k", "$15–40k", "$40k+", "Not sure"];
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

/**
 * 02 — THE FORM (§8.2). Fields are underlined only — no box, no fill, no radius;
 * the mono label lifts to brass on focus (CSS focus-within). Budget is a row of
 * mono chips, not a <select>. Submit is the wiping ink button. On success the
 * form is replaced in place by a single serif line. Turnstile only mounts when a
 * site key is configured, so the default deploy stays third-party-free.
 */
export default function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const [budget, setBudget] = useState("");

  useEffect(() => {
    if (!siteKey) return;
    if (document.querySelector("script[data-turnstile]")) return;
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js";
    s.async = true;
    s.defer = true;
    s.setAttribute("data-turnstile", "true");
    document.head.appendChild(s);
  }, []);

  if (state.ok) {
    return (
      <p
        aria-live="polite"
        className="max-w-[22ch] font-display text-display-m italic text-ink"
      >
        {state.message}
      </p>
    );
  }

  const err = state.errors;

  return (
    <form action={action} className="max-w-[42rem] space-y-10">
      {/* Honeypot: hidden from humans (off-screen, not tab-reachable, autofill
          off). Bots fill every field; a filled value silently short-circuits
          the send. Not display:none so naive bots that skip hidden inputs
          still see it. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input
          id="company"
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="field-row">
        <label
          htmlFor="name"
          className="field-label block font-mono text-meta uppercase tracking-[0.12em] text-ink-3"
        >
          Name
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          className="field mt-2 w-full py-2 text-body"
        />
        {err?.name && (
          <p className="mt-2 font-mono text-meta text-ink-2">— {err.name[0]}</p>
        )}
      </div>

      <div className="field-row">
        <label
          htmlFor="email"
          className="field-label block font-mono text-meta uppercase tracking-[0.12em] text-ink-3"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="field mt-2 w-full py-2 text-body"
        />
        {err?.email && (
          <p className="mt-2 font-mono text-meta text-ink-2">— {err.email[0]}</p>
        )}
      </div>

      <div className="field-row">
        <label
          htmlFor="building"
          className="field-label block font-mono text-meta uppercase tracking-[0.12em] text-ink-3"
        >
          What you&apos;re building
        </label>
        <textarea
          id="building"
          name="building"
          required
          rows={3}
          className="field mt-2 w-full resize-none py-2 text-body"
        />
        {err?.building && (
          <p className="mt-2 font-mono text-meta text-ink-2">
            — {err.building[0]}
          </p>
        )}
      </div>

      <fieldset>
        <legend className="font-mono text-meta uppercase tracking-[0.12em] text-ink-3">
          Budget band
        </legend>
        <input type="hidden" name="budget" value={budget} />
        <div className="mt-3 flex flex-wrap gap-3">
          {budgets.map((b) => {
            const on = budget === b;
            return (
              <button
                key={b}
                type="button"
                aria-pressed={on}
                onClick={() => setBudget(on ? "" : b)}
                className={`border px-4 py-2 font-mono text-meta uppercase tracking-[0.12em] transition-colors duration-[180ms] ease-out ${
                  on
                    ? "border-ink bg-ink text-paper"
                    : "border-rule text-ink-2 hover:border-ink"
                }`}
              >
                {b}
              </button>
            );
          })}
        </div>
      </fieldset>

      {siteKey && (
        <div className="cf-turnstile" data-sitekey={siteKey} data-theme="light" />
      )}

      {state.message && (
        <p aria-live="polite" className="font-mono text-meta text-ink-2">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn px-7 py-4 font-mono text-meta uppercase tracking-[0.12em] disabled:opacity-50"
      >
        {pending ? "Sending…" : "Send it"}
      </button>
    </form>
  );
}
