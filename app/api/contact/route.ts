import { Resend } from "resend";
import { mandir } from "@/content/site";
import { contactSchema, fieldErrors } from "@/lib/contact";

// Per-instance guard against bursts, as on the ABCD site. Not a hard quota.
const WINDOW_MS = 10 * 60 * 1000;
const MAX = 5;
const hits = new Map<string, number[]>();
function limited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.size > 5000) hits.clear();
  hits.set(key, recent.length < MAX ? [...recent, now] : recent);
  return recent.length >= MAX;
}

const reply = (body: unknown, status = 200) => Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  if (limited(request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown")) return reply({ ok: false }, 429);
  const raw: unknown = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) return reply({ ok: false, fields: fieldErrors(parsed.error) }, 400);
  const d = parsed.data;
  if (d.website) return reply({ ok: true }); // Hidden field: only bots fill it.

  const key = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM;
  if (!key || !from) {
    console.error("contact: RESEND_API_KEY or RESEND_FROM is not set; message not sent");
    return reply({ ok: false }, 503);
  }
  try {
    const { error } = await new Resend(key).emails.send({
      from,
      to: process.env.CONTACT_TO ?? mandir.email,
      replyTo: d.email,
      subject: `Website: ${d.topic}`,
      text: `Subject: ${d.topic}\nName: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || "(not given)"}\n\n${d.message}`,
    });
    if (error) throw new Error(error.message);
    return reply({ ok: true });
  } catch (err) {
    console.error("contact: send failed", err instanceof Error ? err.message : "unknown");
    return reply({ ok: false }, 502);
  }
}
