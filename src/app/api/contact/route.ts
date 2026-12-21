import { site } from "@/content/site";
import { cleanContact, validateContact } from "@/lib/contact";
import { contactEmail } from "@/lib/contact-email";
import { createRateLimiter } from "@/lib/rate-limit";

/**
 * Contact form endpoint: validates the message and sends it through Resend.
 *
 * Environment (server only, never NEXT_PUBLIC_):
 *   RESEND_API_KEY      required
 *   CONTACT_FROM_EMAIL  sender; its domain must be verified in Resend
 *   CONTACT_TO_EMAIL    inbox that receives the messages
 */

const MAX_BODY = 32_000;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const limiter = createRateLimiter({ windowMs: 60 * 60 * 1000, perKey: 5, total: 40 });

const reply = (status: number, body: object) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

/** Browsers send Origin on POST; only this site's own pages may use the form. */
function isAllowedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const own = new URL(site.url).host;
  const allowed = [request.headers.get("host"), request.headers.get("x-forwarded-host"), own, `www.${own}`];
  try {
    return allowed.includes(new URL(origin).host);
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) return reply(403, { ok: false, error: "Forbidden." });
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return reply(415, { ok: false, error: "Invalid request." });
  }
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) {
    return reply(413, { ok: false, error: "That message is too long." });
  }

  let raw: Record<string, unknown>;
  try {
    const body = await request.text();
    if (body.length > MAX_BODY) return reply(413, { ok: false, error: "That message is too long." });
    const parsed: unknown = JSON.parse(body);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error("not an object");
    raw = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { ok: false, error: "Invalid request." });
  }

  // Honeypot: people never see this field, so anything in it comes from a bot.
  if (raw.website) return reply(400, { ok: false, error: "Invalid request." });

  const input = cleanContact(raw);
  const errors = validateContact(input);
  if (Object.keys(errors).length) {
    return reply(422, { ok: false, error: "Please check the highlighted fields.", errors });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY is not set in this environment.");
    return reply(503, { ok: false, error: "The contact form is not configured." });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  const release = limiter.take(ip);
  if (!release) {
    return reply(429, { ok: false, error: `Too many messages for now. Please try again later or email ${site.email}.` });
  }

  try {
    const id = typeof raw.requestId === "string" && UUID.test(raw.requestId) ? raw.requestId : crypto.randomUUID();
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-contact-form/2.0",
        // Resend sends a given key only once, so a retry can't deliver the message twice.
        "Idempotency-Key": `contact-${id}`,
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL?.trim() || `Portfolio Contact <contact@${new URL(site.url).host}>`,
        to: [process.env.CONTACT_TO_EMAIL?.trim() || site.email],
        reply_to: input.email,
        ...contactEmail(input),
      }),
      signal: AbortSignal.timeout(12_000),
    });
    const result = (await res.json().catch(() => null)) as { id?: string; name?: string; message?: string } | null;
    if (!res.ok || !result?.id) {
      throw new Error(`Resend HTTP ${res.status} ${result?.name ?? ""}: ${result?.message ?? "no email id returned"}`);
    }
    console.info(`[contact] Accepted by Resend, id ${result.id}`);
    return reply(200, { ok: true });
  } catch (error) {
    release();
    // The reason goes to the server log only; visitors get a generic message.
    console.error("[contact] Not sent.", error instanceof Error ? error.message : error);
    return reply(502, { ok: false, error: "The message could not be sent." });
  }
}
