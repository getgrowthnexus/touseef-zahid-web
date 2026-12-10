"use client";

import { useActionState, useEffect, useState } from "react";
import { submitContact, type ContactState } from "@/app/get-in-touch/actions";

const initial: ContactState = { ok: false };
const budgets = ["Under $5k", "$5–15k", "$15–40k", "$40k+", "Not sure"];
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type FieldName = "name" | "email" | "building";

/**
 * The contact form. Labelled, bordered fields; budget is a row of toggle
 * chips, not a <select>; one primary button. Same pipeline as before: Server
 * Action → Zod → rate limit → Turnstile → Resend. On success the form is
 * replaced in place by one line. Turnstile mounts only when a site key is
 * configured, so the default deploy stays third-party-free.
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
      <p aria-live="polite" className="max-w-[26ch] font-display text-d3 text-accent">
        {state.message}
      </p>
    );
  }

  const err = state.errors;
  const fieldProps = (name: FieldName) => ({
    id: name,
    name,
    required: true,
    "aria-invalid": err?.[name] ? true : undefined,
    "aria-describedby": err?.[name] ? `${name}-error` : undefined,
    className: "field mt-2",
  });
  const errorLine = (name: FieldName) =>
    err?.[name] ? (
      <p id={`${name}-error`} className="mt-2 text-small text-accent">
        {err[name]![0]}
      </p>
    ) : null;
  const label = "block text-small font-medium text-ink-2";

  return (
    <form action={action} className="space-y-6">
      {/* Honeypot: off-screen, not tab-reachable, autofill off. A filled
          value silently short-circuits the send. Not display:none so naive
          bots that skip hidden inputs still see it. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className={label}>
          Name
        </label>
        <input {...fieldProps("name")} autoComplete="name" />
        {errorLine("name")}
      </div>

      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input {...fieldProps("email")} type="email" autoComplete="email" />
        {errorLine("email")}
      </div>

      <div>
        <label htmlFor="building" className={label}>
          What you&apos;re building
        </label>
        <textarea {...fieldProps("building")} rows={4} className="field mt-2 resize-y" />
        {errorLine("building")}
      </div>

      <fieldset>
        <legend className={label}>Budget band</legend>
        <input type="hidden" name="budget" value={budget} />
        <div className="mt-2 flex flex-wrap gap-2">
          {budgets.map((b) => {
            const on = budget === b;
            return (
              <button
                key={b}
                type="button"
                aria-pressed={on}
                onClick={() => setBudget(on ? "" : b)}
                className="chip"
              >
                {b}
              </button>
            );
          })}
        </div>
      </fieldset>

      {siteKey && <div className="cf-turnstile" data-sitekey={siteKey} data-theme="light" />}

      {state.message && (
        <p aria-live="polite" className="text-small text-accent">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn">
        {pending ? "Sending…" : "Send it"}
      </button>
    </form>
  );
}
