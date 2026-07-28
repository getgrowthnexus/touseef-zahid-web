/**
 * A tiny in-memory sliding-window rate limiter for the contact Server Action.
 *
 * Zero dependencies, keyed by client IP. This is the low-traffic first line —
 * combined with the honeypot and Turnstile it stops casual abuse and quota
 * burn. It lives in module memory, so on a serverless platform the window is
 * per-instance, not global; for a personal site that is acceptable. If traffic
 * ever warrants a hard global limit, swap this for @upstash/ratelimit + KV
 * behind the same `rateLimit()` signature — nothing else has to change.
 */
type Hit = { count: number; resetAt: number };

const WINDOW_MS = 60_000; // 1 minute
const MAX_HITS = 5; // per IP per window
const store = new Map<string, Hit>();

export function rateLimit(key: string): { ok: boolean; retryAfter: number } {
  const now = Date.now();
  const hit = store.get(key);

  if (!hit || now > hit.resetAt) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { ok: true, retryAfter: 0 };
  }

  hit.count += 1;
  if (hit.count > MAX_HITS) {
    return { ok: false, retryAfter: Math.ceil((hit.resetAt - now) / 1000) };
  }
  return { ok: true, retryAfter: 0 };
}

/**
 * Best-effort client IP from the standard proxy headers Vercel/most CDNs set.
 * Falls back to a shared bucket when no header is present (local dev), which
 * simply means the limiter is global there — safe.
 */
export function clientIp(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]!.trim();
  return headers.get("x-real-ip") ?? "unknown";
}
