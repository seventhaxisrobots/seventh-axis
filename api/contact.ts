// POST /api/contact: the site's one endpoint. People send it from /contact;
// agents send the same JSON on a person's behalf (see /openapi.json).
// Messages go to Upstash Redis (contacts:entries). Without Redis, in local
// development, they're appended to a file instead.

import { appendFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const TOPICS = ["pilot", "investors", "partner", "other"] as const;
export const CONSENT_VERSION = "privacy-notice-2026-11-29";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_BODY = 8_000;
const LIMIT = 5;
const WINDOW_S = 600;

export interface ContactEntry {
  topic: (typeof TOPICS)[number];
  name: string;
  email: string;
  company: string;
  message: string;
  created_at: string;
  /** Version of the privacy notice the person agreed to. */
  consent: string;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

// ---------- Redis (Upstash REST) ----------

function redis(): { url: string; token: string } | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url: url.replace(/\/$/, ""), token } : null;
}

async function pipeline(commands: (string | number)[][]): Promise<unknown[]> {
  const cfg = redis()!;
  const res = await fetch(`${cfg.url}/pipeline`, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
    body: JSON.stringify(commands),
  });
  if (!res.ok) throw new Error(`Redis responded ${res.status}`);
  const results = (await res.json()) as { result?: unknown; error?: string }[];
  const failed = results.find((r) => r.error);
  if (failed) throw new Error(`Redis error: ${failed.error}`);
  return results.map((r) => r.result);
}

// Fixed-window rate limit per IP: in Redis so it holds across instances, else per instance.
const local = new Map<string, { count: number; resetAt: number }>();

async function allow(ip: string): Promise<boolean> {
  const key = `rl:contact:${ip}`;
  if (redis()) {
    try {
      const [count] = await pipeline([["INCR", key], ["EXPIRE", key, WINDOW_S, "NX"]]);
      return Number(count) <= LIMIT;
    } catch {
      return true; // A Redis hiccup shouldn't lock everyone out.
    }
  }
  const now = Date.now();
  const hit = local.get(key);
  if (!hit || hit.resetAt < now) {
    local.set(key, { count: 1, resetAt: now + WINDOW_S * 1000 });
    return true;
  }
  hit.count += 1;
  return hit.count <= LIMIT;
}

// ---------- Handler ----------

export async function POST(req: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) throw new RangeError("too large");
    const text = await req.text();
    if (text.length > MAX_BODY) throw new RangeError("too large");
    body = JSON.parse(text) as Record<string, unknown>;
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new TypeError("not an object");
  } catch {
    return json({ ok: false, error: "invalid_input" }, 400);
  }

  // Bots fill every field; people never see this one.
  if (typeof body.website === "string" && body.website.trim() !== "") return json({ ok: true });

  const text = (key: string, max: number) => (typeof body[key] === "string" ? (body[key] as string).trim().slice(0, max) : "");
  const topic = (text("topic", 20) || "pilot") as ContactEntry["topic"];
  const entry: ContactEntry = {
    topic,
    name: text("name", 100),
    email: text("email", 254).toLowerCase(),
    company: text("company", 120),
    message: text("message", 2000),
    created_at: new Date().toISOString(),
    consent: CONSENT_VERSION,
  };

  if (!EMAIL.test(entry.email)) return json({ ok: false, error: "invalid_email" }, 400);
  // PDPA: we store only details the person agreed we can use.
  if (body.consent !== true) return json({ ok: false, error: "consent_required" }, 400);
  if (!entry.name || !entry.message || !TOPICS.includes(topic)) return json({ ok: false, error: "invalid_input" }, 400);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (!(await allow(ip))) return json({ ok: false, error: "rate_limited" }, 429);

  if (redis()) {
    try {
      await pipeline([["LPUSH", "contacts:entries", JSON.stringify(entry)]]);
      return json({ ok: true });
    } catch (err) {
      console.error("contact write failed", err);
      return json({ ok: false, error: "storage_unavailable" }, 503);
    }
  }

  if (!process.env.VERCEL) {
    const file = process.env.CONTACT_DEV_FILE ?? join(tmpdir(), "seventh-axis-contacts.jsonl");
    await appendFile(file, JSON.stringify(entry) + "\n");
    return json({ ok: true });
  }

  console.error("contact storage is not configured");
  return json({ ok: false, error: "storage_unavailable" }, 503);
}
