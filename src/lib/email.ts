import { Resend } from "resend";
import type { ContactInput } from "@/lib/validation";

/**
 * Sends the contact message via Resend (§3). Guarded by RESEND_API_KEY — if it's
 * absent the send is skipped and the caller tells the visitor to email directly,
 * so the site is honest on a fresh deploy rather than silently dropping mail.
 *
 * Env: RESEND_API_KEY, CONTACT_TO, CONTACT_FROM (a verified Resend sender).
 */
export async function sendContactEmail(
  input: ContactInput,
): Promise<{ sent: boolean; reason?: "not-configured" | "send-failed" }> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return { sent: false, reason: "not-configured" };

  const to = process.env.CONTACT_TO ?? "hello@touseefzahid.com";
  const from = process.env.CONTACT_FROM ?? "Touseef Zahid <hello@touseefzahid.com>";

  // Defence in depth: the subject is a header, so strip any CR/LF and cap the
  // length even though the Zod schema already rejects newlines in `name`.
  const safeName = input.name.replace(/[\r\n]+/g, " ").slice(0, 120);

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: input.email,
    subject: `New message from ${safeName}`,
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      `Budget: ${input.budget || "—"}`,
      "",
      input.building,
    ].join("\n"),
  });

  if (error) return { sent: false, reason: "send-failed" };
  return { sent: true };
}
