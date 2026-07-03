"use client";

import { useState } from "react";

const ICON_PROPS = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "#3B35C9",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/* Only values verifiable in this repo (env config + site metadata).
   WhatsApp and LinkedIn rows go here once their real values are confirmed —
   same rule as the footer socials. */
const CONTACT_LINKS = [
  {
    label: "Email",
    value: "contact@touseefzahid.com",
    href: "mailto:contact@touseefzahid.com",
    external: false,
    icon: (
      <svg {...ICON_PROPS} aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="1" />
        <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
      </svg>
    ),
  },
  {
    label: "X / Twitter",
    value: "@onemanprophecy",
    href: "https://x.com/onemanprophecy",
    external: true,
    icon: (
      <svg {...ICON_PROPS} aria-hidden>
        <path d="M5 4l11.5 16H19L7.5 4H5z" />
        <path d="M5 20l6.8-7.9" />
        <path d="M13.2 11.9L19 4" />
      </svg>
    ),
  },
];

const PROJECT_TYPES = ["Brand", "Website", "Custom Development", "SaaS", "Other"];

const INPUT_CLASS =
  "w-full rounded-[4px] border border-outline bg-bg px-4 py-3 text-[15px] text-text outline-none transition-[border-color,box-shadow] duration-200 ease-[ease] placeholder:text-textSec/60 focus:border-primary focus:shadow-[0_0_0_3px_rgba(59,53,201,0.08)]";

const LABEL_CLASS =
  "mb-2 block font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-textSec";

const ERROR_COLOR = "#C0392B";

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
      <p className="mt-2 text-[13px]" style={{ color: ERROR_COLOR }} role="alert">
        {message}
      </p>
    ) : null;

  return (
    <section
      id="contact"
      className="tz-pad relative overflow-hidden bg-bg py-[110px] max-[640px]:py-16"
    >
      {/* Single soft indigo corner glow (spec §7.3) */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[480px] w-[480px]"
        style={{
          background:
            "radial-gradient(circle, rgba(59,53,201,0.07) 0%, transparent 65%)",
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1200px] grid-cols-[5fr_7fr] gap-16 max-[900px]:grid-cols-1 max-[900px]:gap-12">
        <div className="tz-reveal">
          <div className="mb-5 h-0.5 w-4 bg-primary" />
          <p className="font-label text-[11px] font-semibold uppercase tracking-[0.15em] text-primary">
            04 — Contact
          </p>
          <h2 className="mt-4 max-w-[560px] font-heading text-[clamp(32px,3.4vw,48px)] font-bold leading-[1.15] tracking-[-0.02em]">
            Let&rsquo;s build something{" "}
            <em className="not-italic text-primary">real.</em>
          </h2>
          <p className="mt-5 max-w-[46ch] text-[15px] leading-[1.7] text-textSec">
            Tell me what you&rsquo;re working on — a brand, a website, or the
            platform behind one. I read every message myself and reply within a
            day, usually with a question or two.
          </p>

          <ul className="mt-12 flex flex-col gap-7">
            {CONTACT_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex items-center gap-4"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] border border-outline bg-surface transition-colors duration-200 group-hover:border-primary">
                    {link.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-label text-[10px] font-semibold uppercase tracking-[0.1em] text-textSec">
                      {link.label}
                    </span>
                    <span className="mt-1 flex items-center gap-2 text-[15px] text-text transition-colors duration-200 group-hover:text-primary">
                      <span className="truncate">{link.value}</span>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden
                        className="shrink-0 transition-transform duration-[250ms] ease-[ease] group-hover:translate-x-[3px] group-hover:-translate-y-[3px]"
                      >
                        <path d="M7 17L17 7" />
                        <path d="M8 7h9v9" />
                      </svg>
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="tz-reveal" style={{ transitionDelay: "120ms" }}>
          <div className="rounded-[4px] border border-outline bg-surface p-8 max-[480px]:p-6">
            {status === "success" ? (
              <div
                className="flex min-h-[420px] flex-col items-start justify-center"
                role="status"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-[4px] bg-container">
                  <svg {...ICON_PROPS} aria-hidden>
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <p className="mt-6 font-heading text-[22px] font-semibold tracking-[-0.01em]">
                  Message sent.
                </p>
                <p className="mt-3 max-w-[42ch] text-[15px] leading-[1.7] text-textSec">
                  Thanks — I&rsquo;ll get back to you within a day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 font-label text-[12px] font-semibold uppercase tracking-[0.1em] text-primary underline decoration-1 underline-offset-4 transition-colors duration-200 hover:text-primaryDark"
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

                <div className="grid grid-cols-2 gap-5 max-[640px]:grid-cols-1">
                  <div>
                    <label htmlFor="contact-name" className={LABEL_CLASS}>
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={fields.name}
                      onChange={setField("name")}
                      aria-invalid={Boolean(errors.name)}
                      className={INPUT_CLASS}
                      style={errors.name ? { borderColor: ERROR_COLOR } : undefined}
                    />
                    {errorText(errors.name)}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className={LABEL_CLASS}>
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={fields.email}
                      onChange={setField("email")}
                      aria-invalid={Boolean(errors.email)}
                      className={INPUT_CLASS}
                      style={
                        errors.email ? { borderColor: ERROR_COLOR } : undefined
                      }
                    />
                    {errorText(errors.email)}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-project-type" className={LABEL_CLASS}>
                    Project type
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={fields.projectType}
                    onChange={setField("projectType")}
                    className={`${INPUT_CLASS} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%236B625C%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22%2F%3E%3C%2Fsvg%3E')] bg-[position:right_16px_center] bg-no-repeat pr-11`}
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5">
                  <label htmlFor="contact-message" className={LABEL_CLASS}>
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={fields.message}
                    onChange={setField("message")}
                    aria-invalid={Boolean(errors.message)}
                    className={`${INPUT_CLASS} resize-y`}
                    style={
                      errors.message ? { borderColor: ERROR_COLOR } : undefined
                    }
                  />
                  {errorText(errors.message)}
                </div>

                {submitError && (
                  <p
                    className="mt-5 text-[14px] leading-[1.6]"
                    style={{ color: ERROR_COLOR }}
                    role="alert"
                  >
                    Something went wrong — please email me directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="mt-7 w-full rounded-[4px] bg-primary px-6 py-4 font-label text-[12px] font-bold uppercase tracking-[0.1em] text-white transition-colors duration-200 hover:bg-primaryDark disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? "Sending…" : "Send message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
