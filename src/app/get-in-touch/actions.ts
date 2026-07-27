"use server";

import { contactSchema } from "@/lib/validation";
import { verifyTurnstile } from "@/lib/turnstile";
import { sendContactEmail } from "@/lib/email";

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
          ? "Email delivery isn't wired up here yet — reach me directly for now."
          : "Something went wrong sending that. Reach me directly for now.",
    };
  }

  return { ok: true, message: "Got it. I'll reply within a day." };
}
