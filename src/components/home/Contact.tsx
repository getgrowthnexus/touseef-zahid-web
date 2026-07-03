"use client";

import { useState } from "react";
import Clock from "@/components/site/Clock";
import {
  GhostNumeral,
  Magnetic,
  Reveal,
  WordReveal,
} from "@/components/motion/primitives";

/* Only values verifiable in this repo (env config + site metadata).
   WhatsApp and LinkedIn rows go here once their real values are confirmed —
   same rule as the footer socials. */
const CONTACT_LINKS = [
  {
    label: "Email",
    value: "contact@touseefzahid.com",
    href: "mailto:contact@touseefzahid.com",
    external: false,
  },
  {
    label: "X / Twitter",
    value: "@onemanprophecy",
    href: "https://x.com/onemanprophecy",
    external: true,
  },
];

const PROJECT_TYPES = ["Brand", "Website", "Custom Development", "SaaS", "Other"];

/* Monochrome fields: no boxes — a single hairline underline that turns
   solid white on focus. Error state = solid white underline + alert text. */
const INPUT_CLASS =
  "w-full border-0 border-b border-hairline bg-transparent px-0 py-3 text-[16px] text-paper outline-none transition-colors duration-200 placeholder:text-greyDeep focus:border-paper";

const LABEL_CLASS =
  "mb-1 block font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep";

type Fields = {
  name: string;
  email: string;
  projectType: string;
  message: string;
  /* Honeypot — hidden from real users, only bots fill it. */
  company: string;
};

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const EMPTY_FIELDS: Fields = {
  name: "",
  email: "",
  projectType: PROJECT_TYPES[0],
  message: "",
  company: "",
};

function validate(fields: Fields): FieldErrors {
  const errors: FieldErrors = {};
  if (!fields.name.trim()) errors.name = "Please add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()))
    errors.email = "That email doesn't look right.";
  if (!fields.message.trim())
    errors.message = "A line or two about the project helps.";
  return errors;
}

export default function Contact() {
  const [fields, setFields] = useState<Fields>(EMPTY_FIELDS);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const [submitError, setSubmitError] = useState(false);

  const setField =
    (key: keyof Fields) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
      >,
    ) => {
      setFields((f) => ({ ...f, [key]: e.target.value }));
      if (key !== "projectType" && key !== "company")
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    setSubmitError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.name,
          email: fields.email,
          project_type: fields.projectType,
          message: fields.message,
          company: fields.company,
        }),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setStatus("success");
      setFields(EMPTY_FIELDS);
    } catch {
      setStatus("idle");
      setSubmitError(true);
    }
  }

  const errorText = (message?: string) =>
    message ? (
      <p className="mt-2 text-[13px] text-paper" role="alert">
        ↳ {message}
      </p>
    ) : null;

  return (
    <section
      id="contact"
      className="tz-pad relative overflow-hidden bg-ink py-32 text-paper max-[640px]:py-20"
    >
      <GhostNumeral n="06" className="-top-8 right-[-0.05em] text-paper/[0.04]" />

      <div className="relative mx-auto w-full max-w-[1400px]">
        <Reveal>
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
            06 — Contact
          </p>
          <p className="mt-8 flex items-center gap-3">
            <span
              aria-hidden
              className="tz-dot-pulse h-1.5 w-1.5 rounded-full bg-paper"
            />
            <span className="font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-grey">
              Open for collaborations — Karachi{" "}
              <Clock timeZone="Asia/Karachi" className="text-paper tabular-nums" />
            </span>
          </p>
          <h2 className="mt-6 max-w-[12ch] font-heading text-[clamp(44px,7vw,110px)] font-bold leading-[1.02] tracking-[-0.03em]">
            <WordReveal text="Let's build something real." />
          </h2>
        </Reveal>

        <div className="mt-20 grid grid-cols-12 gap-x-12 gap-y-14 max-[900px]:mt-12 max-[900px]:grid-cols-1">
          <div className="col-span-4 max-[900px]:col-auto">
            <Reveal delay={0.1}>
              <p className="max-w-[42ch] text-[15px] leading-[1.75] text-grey">
                Tell me what you&rsquo;re working on — a brand, a website, or
                the platform behind one. I read every message myself and reply
                within a day, usually with a question or two.
              </p>

              <ul className="mt-14 flex flex-col max-[900px]:mt-10">
                {CONTACT_LINKS.map((link) => (
                  <li key={link.label} className="border-t border-hairline">
                    <a
                      href={link.href}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group flex items-baseline justify-between gap-6 py-5"
                    >
                      <span className="font-label text-[10px] font-semibold uppercase tracking-[0.22em] text-greyDeep">
                        {link.label}
                      </span>
                      <span className="tz-link flex min-w-0 items-center gap-2 text-[15px] text-paper">
                        <span className="truncate">{link.value}</span>
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 14 14"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden
                          className="shrink-0 transition-transform duration-[250ms] group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                        >
                          <path d="M3 11 11 3" />
                          <path d="M5 3h6v6" />
                        </svg>
                      </span>
                    </a>
                  </li>
                ))}
                <li aria-hidden className="border-t border-hairline" />
              </ul>
            </Reveal>
          </div>

          <div className="col-span-7 col-start-6 max-[900px]:col-auto max-[900px]:col-start-auto">
            <Reveal delay={0.18}>
              {status === "success" ? (
                <div
                  className="flex min-h-[420px] flex-col items-start justify-center border-t border-hairline"
                  role="status"
                >
                  <p className="font-heading text-[clamp(28px,3vw,44px)] font-bold tracking-[-0.02em]">
                    Message sent.
                  </p>
                  <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.75] text-grey">
                    Thanks — I&rsquo;ll get back to you within a day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="tz-link mt-10 py-2 font-label text-xs font-semibold uppercase tracking-[0.18em] text-paper"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Honeypot — offscreen (not display:none, which some bots
                      detect). Real users never see or tab into it. */}
                  <div
                    aria-hidden="true"
                    className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
                  >
                    <label htmlFor="contact-company">Company</label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={fields.company}
                      onChange={setField("company")}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-x-10 gap-y-10 max-[640px]:grid-cols-1">
                    <div>
                      <label htmlFor="contact-name" className={LABEL_CLASS}>
                        01 — Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        placeholder="Your name"
                        value={fields.name}
                        onChange={setField("name")}
                        aria-invalid={Boolean(errors.name)}
                        className={`${INPUT_CLASS} ${
                          errors.name ? "border-paper" : ""
                        }`}
                      />
                      {errorText(errors.name)}
                    </div>
                    <div>
                      <label htmlFor="contact-email" className={LABEL_CLASS}>
                        02 — Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@company.com"
                        value={fields.email}
                        onChange={setField("email")}
                        aria-invalid={Boolean(errors.email)}
                        className={`${INPUT_CLASS} ${
                          errors.email ? "border-paper" : ""
                        }`}
                      />
                      {errorText(errors.email)}
                    </div>
                  </div>

                  <div className="mt-10">
                    <label
                      htmlFor="contact-project-type"
                      className={LABEL_CLASS}
                    >
                      03 — Project type
                    </label>
                    <select
                      id="contact-project-type"
                      name="projectType"
                      value={fields.projectType}
                      onChange={setField("projectType")}
                      className={`${INPUT_CLASS} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%23999999%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_4px_center] bg-no-repeat pr-9 [&>option]:bg-ink [&>option]:text-paper`}
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-10">
                    <label htmlFor="contact-message" className={LABEL_CLASS}>
                      04 — Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="What are you building?"
                      value={fields.message}
                      onChange={setField("message")}
                      aria-invalid={Boolean(errors.message)}
                      className={`${INPUT_CLASS} resize-y ${
                        errors.message ? "border-paper" : ""
                      }`}
                    />
                    {errorText(errors.message)}
                  </div>

                  {submitError && (
                    <p
                      className="mt-8 border-l border-paper pl-4 text-[14px] leading-[1.6] text-paper"
                      role="alert"
                    >
                      Something went wrong — please email me directly at
                      contact@touseefzahid.com.
                    </p>
                  )}

                  <Magnetic className="mt-12 inline-block">
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="group relative overflow-hidden border border-paper px-12 py-5 font-label text-xs font-bold uppercase tracking-[0.2em] text-paper transition-colors duration-300 hover:text-ink disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:text-paper"
                    >
                      {/* Fill sweep — transform-only, rides under the label. */}
                      <span
                        aria-hidden
                        className="absolute inset-0 origin-bottom scale-y-0 bg-paper transition-transform duration-300 ease-out group-hover:scale-y-100 group-disabled:scale-y-0"
                      />
                      <span className="relative">
                        {status === "submitting" ? "Sending…" : "Send message"}
                      </span>
                    </button>
                  </Magnetic>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
