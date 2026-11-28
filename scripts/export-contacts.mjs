// Exports messages sent through /api/contact from Upstash Redis to a CSV file.
// Usage: npm run contacts:export   (reads .env.local or the environment)

import { existsSync, readFileSync, writeFileSync } from "node:fs";

if (existsSync(".env.local")) {
  for (const line of readFileSync(".env.local", "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*"?(.*?)"?\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
}

const url = (process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL)?.replace(/\/$/, "");
const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
if (!url || !token) {
  console.error("Set KV_REST_API_URL and KV_REST_API_TOKEN first (npx vercel env pull .env.local).");
  process.exit(1);
}

const res = await fetch(`${url}/lrange/contacts:entries/0/-1`, { headers: { Authorization: `Bearer ${token}` } });
if (!res.ok) {
  console.error(`Redis responded ${res.status}`);
  process.exit(1);
}
const rows = ((await res.json()).result ?? []).map((s) => JSON.parse(s));
const columns = ["created_at", "topic", "name", "email", "company", "message", "consent"];
const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
const csv = [columns.join(","), ...rows.map((r) => columns.map((c) => cell(r[c])).join(","))].join("\n") + "\n";
const file = `contacts-${new Date().toISOString().slice(0, 10)}.csv`;
writeFileSync(file, csv);
console.log(`Wrote ${rows.length} messages to ${file}`);
