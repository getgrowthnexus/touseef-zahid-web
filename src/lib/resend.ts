import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);

export const CONTACT_NOTIFY_EMAIL =
  process.env.CONTACT_NOTIFY_EMAIL ?? "contact@touseefzahid.com";
