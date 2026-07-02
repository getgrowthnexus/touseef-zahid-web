import { Resend } from "resend";

// Lazy so the build doesn't crash when RESEND_API_KEY isn't set —
// the constructor throws on a missing/empty key.
let client: Resend | null = null;

export function getResend(): Resend {
  if (!client) client = new Resend(process.env.RESEND_API_KEY);
  return client;
}

export const CONTACT_NOTIFY_EMAIL =
  process.env.CONTACT_NOTIFY_EMAIL ?? "contact@touseefzahid.com";
