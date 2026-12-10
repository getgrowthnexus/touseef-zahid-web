/**
 * A tiny in-memory rate limiter for the contact Server Action. Zero
 * dependencies; it lives in module memory, so it is per server process.
 *
 * Two limits, because the per-IP key comes from X-Forwarded-For, which a client
 * can set to anything:
 *   - per IP: 5 messages a minute, so one real visitor can't hammer the form;
 *   - site-wide: 20 messages in 10 minutes, which no amount of made-up IPs can
 *     get around, so a bot can never burn the email quota or flood the inbox.
 * The per-IP table is pruned and capped, so spoofed IPs can't grow memory.
 * Turnstile (when its keys are set) remains the real bot check.
 */
type Hit = { count: number; resetAt: number };

const IP_WINDOW_MS = 60_000;
const IP_MAX = 5;
const GLOBAL_WINDOW_MS = 10 * 60_000;
const GLOBAL_MAX = 20;
const MAX_TRACKED_IPS = 5_000;

const perIp = new Map<string, Hit>();
let global: Hit = { count: 0, resetAt: 0 };

function prune(now: number) {
  for (const [key, hit] of perIp) {
    if (now > hit.resetAt) perIp.delete(key);
  }
  // Still full of live entries: drop the oldest (Map keeps insertion order).
  while (perIp.size >= MAX_TRACKED_IPS) {
    const oldest = perIp.keys().next().value;
    if (oldest === undefined) break;
    perIp.delete(oldest);
  }
}

export function rateLimit(key: string): { ok: boolean; retryAfter: number } {
  const now = Date.now();

  if (now > global.resetAt) global = { count: 0, resetAt: now + GLOBAL_WINDOW_MS };
  if (global.count >= GLOBAL_MAX) {
    return { ok: false, retryAfter: Math.ceil((global.resetAt - now) / 1000) };
  }

  let hit = perIp.get(key);
  if (!hit || now > hit.resetAt) {
    if (!hit && perIp.size >= MAX_TRACKED_IPS) prune(now);
    hit = { count: 0, resetAt: now + IP_WINDOW_MS };
    perIp.set(key, hit);
  }
  if (hit.count >= IP_MAX) {
    return { ok: false, retryAfter: Math.ceil((hit.resetAt - now) / 1000) };
  }

  hit.count += 1;
  global.count += 1;
  return { ok: true, retryAfter: 0 };
}

/**
 * Best-effort client IP from the proxy headers. It can be spoofed, which is
 * why the site-wide limit above exists. Capped in length so a huge header
 * can't become a huge map key.
 */
export function clientIp(headers: Headers): string {
  const fwd = headers.get("x-forwarded-for");
  const ip = fwd ? fwd.split(",")[0]!.trim() : (headers.get("x-real-ip") ?? "unknown");
  return ip.slice(0, 64) || "unknown";
}
