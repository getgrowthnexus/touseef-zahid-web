"use server";

import { headers } from "next/headers";
import { contactSchema } from "@/lib/validation";
import { verifyTurnstile } from "@/lib/turnstile";
import { sendContactEmail } from "@/lib/email";
import { rateLimit, clientIp } from "@/lib/ratelimit";

export type ContactState = {
  ok: boolean;
  message?: string;
  errors?: Partial<Record<"name" | "email" | "building" | "budget", string[]>>;
};

/**
 * The one Server Action: Zod validate → Turnstile verify → Resend send (§8.2).
 * Returns a typed state consumed by useActionState; on success the form is
 * replaced in place by a single serif line — no toast, no modal, no redirect.
 */
export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: a hidden field no human fills. If it has a value it's a bot —
  // report success so the bot learns nothing, and send nothing.
  const company = formData.get("company");
  if (typeof company === "string" && company.trim()) {
    return {
      ok: true,
      message: "Got it — a reply will follow as soon as possible.",
    };
  }

  // Rate limit by IP before doing any work (validation, Turnstile, Resend).
  const ip = clientIp(await headers());
  if (!rateLimit(ip).ok) {
    return {
      ok: false,
      message: "That's a few messages in a row — give it a minute and retry.",
    };
  }

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    building: formData.get("building"),
    budget: formData.get("budget") ?? "",
  });

  if (!parsed.success) {
    return { ok: false, errors: parsed.error.flatten().fieldErrors };
  }

  const token = formData.get("cf-turnstile-response");
  const human = await verifyTurnstile(typeof token === "string" ? token : null);
  if (!human) {
    return { ok: false, message: "That didn't verify. Give it another go." };
  }

  const res = await sendContactEmail(parsed.data);
  if (!res.sent) {
    return {
      ok: false,
      message:
        res.reason === "not-configured"
          ? "Email delivery isn't wired up here yet — use the email address below for now."
          : "Something went wrong sending that. Use the email address below for now.",
    };
  }

  return {
    ok: true,
    message: "Got it — a reply will follow as soon as possible.",
  };
}
