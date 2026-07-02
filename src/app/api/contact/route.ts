import { NextResponse } from "next/server";
import { z } from "zod";
import { contactSchema } from "@/lib/validation";
import { createAdminClient } from "@/lib/supabase/admin";
import { getResend, CONTACT_NOTIFY_EMAIL } from "@/lib/resend";

export const runtime = "nodejs";

/* Best-effort in-memory rate limit. On serverless (Vercel) each warm
   instance has its own map, so this only slows abuse rather than hard-caps
   it — acceptable for a portfolio contact form alongside the honeypot. */
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, { count: number; windowStart: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    hits.set(ip, { count: 1, windowStart: now });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: bots fill the hidden "company" field. Pretend success,
  // store nothing, send nothing.
  if (
    typeof body === "object" &&
    body !== null &&
    typeof (body as Record<string, unknown>).company === "string" &&
    ((body as Record<string, unknown>).company as string).length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed.", fields: z.flattenError(parsed.error).fieldErrors },
      { status: 400 },
    );
  }

  const { name, email, project_type, message } = parsed.data;

  const supabase = createAdminClient();
  const { error: dbError } = await supabase.from("contacts").insert({
    name,
    email,
    project_type,
    message,
    source: "homepage-contact",
  });

  if (dbError) {
    console.error("[contact] Supabase insert failed:", dbError.message);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }

  try {
    // TODO: switch to a verified domain sender e.g. hello@touseefzahid.com
    // once the domain is verified in Resend.
    const { error: emailError } = await getResend().emails.send({
      from: "Touseef Zahid <onboarding@resend.dev>",
      to: CONTACT_NOTIFY_EMAIL,
      replyTo: email,
      subject: `New enquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Project type: ${project_type ?? "Not specified"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });
    if (emailError) {
      console.error("[contact] Resend send failed:", emailError.message);
    }
  } catch (err) {
    // Row is already saved — don't fail the request over the notification.
    console.error("[contact] Resend send threw:", err);
  }

  return NextResponse.json({ ok: true });
}
