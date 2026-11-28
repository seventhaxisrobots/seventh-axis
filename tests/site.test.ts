// Builds the site into a temporary folder and checks what people and agents
// rely on: every page complete, every internal link resolving, the Markdown
// copies, llms.txt, the sitemap, and the contact endpoint.

import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { build } from "../site/build.ts";
import { mdPath } from "../site/layout.ts";
import { TOPICS as FORM_TOPICS } from "../site/pages.ts";
import { DOC_GROUPS } from "../site/content.ts";
import { POST, TOPICS } from "../api/contact.ts";

const out = mkdtempSync(join(tmpdir(), "sa-site-"));
process.on("exit", () => rmSync(out, { recursive: true, force: true }));
const pages = build(out);
const read = (file: string) => readFileSync(join(out, file), "utf8");
const htmlFiles = (dir = out): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? htmlFiles(p) : p.endsWith(".html") ? [p] : [];
  });

test("every page has a title, a description, one h1 and a Markdown copy", () => {
  for (const page of pages) {
    const file = page.path === "/" ? "index.html" : `${page.path.slice(1)}.html`;
    const html = read(file);
    assert.match(html, /<title>[^<]+<\/title>/, file);
    assert.match(html, /<meta name="description" content="[^"]{40,}">/, `${file} description`);
    assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${file} should have one h1`);
    if (!page.noindex) assert.match(html, /<link rel="canonical" href="https:\/\//, file);
    assert.ok(existsSync(join(out, mdPath(page.path))), `${mdPath(page.path)} missing`);
    assert.match(read(mdPath(page.path)), /^# /m, `${mdPath(page.path)} has no heading`);
  }
});

test("every internal link and asset resolves to a built file", () => {
  const resolves = (href: string) => {
    const path = decodeURIComponent(href.split(/[?#]/)[0]);
    if (path === "/") return true;
    const base = join(out, path);
    return [base, `${base}.html`].some((p) => existsSync(p) && statSync(p).isFile());
  };
  const broken: string[] = [];
  for (const file of htmlFiles()) {
    for (const [, href] of read(relative(out, file)).matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
      if (href.startsWith("/api/") || href.startsWith("/_vercel/")) continue;
      if (!resolves(href)) broken.push(`${relative(out, file)} -> ${href}`);
    }
    for (const [, set] of read(relative(out, file)).matchAll(/srcset="([^"]*)"/g)) {
      for (const src of set.split(",").map((s) => s.trim().split(" ")[0])) if (!resolves(src)) broken.push(`${relative(out, file)} -> ${src}`);
    }
  }
  assert.deepEqual(broken, []);
});

test("the site is about Kata only", () => {
  for (const file of htmlFiles()) {
    const text = read(relative(out, file));
    for (const gone of ["Meridian", "Loom", "Gannet", "Heimdall", "Ask Axis"]) {
      assert.ok(!text.includes(gone), `${relative(out, file)} still mentions ${gone}`);
    }
  }
});

test("orange is kept for the approval path", () => {
  const home = read("index.html");
  const signals = [...home.matchAll(/status--signal">([^<]+)</g)].map((m) => m[1]);
  assert.ok(signals.length > 0);
  for (const s of signals) assert.match(s, /approv/i);
});

test("llms.txt, the sitemap, robots.txt, the feed and openapi.json list the site", () => {
  const llms = read("llms.txt");
  const sitemap = read("sitemap.xml");
  for (const page of pages.filter((p) => !p.noindex)) {
    assert.ok(llms.includes(mdPath(page.path)), `llms.txt misses ${page.path}`);
    assert.ok(sitemap.includes(`<loc>https://`) && sitemap.includes(page.path === "/" ? "/</loc>" : `${page.path}</loc>`), `sitemap misses ${page.path}`);
  }
  assert.ok(!sitemap.includes("/404"));
  assert.match(read("robots.txt"), /Allow: \/\nDisallow: \/api\//);
  assert.match(read("notes.xml"), /<item>/);
  const api = JSON.parse(read("openapi.json"));
  assert.deepEqual(api.paths["/api/contact"].post.requestBody.content["application/json"].schema.properties.topic.enum, [...TOPICS]);
  assert.ok(read("llms-full.txt").length > 20_000);
});

test("the docs sidebar names every doc exactly once", () => {
  const slugs = DOC_GROUPS.flatMap((g) => g.slugs);
  assert.equal(new Set(slugs).size, slugs.length);
  const files = readdirSync(join(import.meta.dirname, "../content/docs")).map((f) => f.replace(/\.md$/, "")).sort();
  assert.deepEqual([...slugs].sort(), files);
});

test("vercel.json is valid and builds the site into dist", () => {
  const config = JSON.parse(readFileSync(join(import.meta.dirname, "../vercel.json"), "utf8"));
  assert.equal(config.outputDirectory, "dist");
  assert.equal(config.buildCommand, "npm run build");
  for (const h of config.headers) assert.ok(!h.source.includes("\\"), `${h.source}: Vercel patterns need no backslashes`);
});

test("the form and the API offer the same topics", () => {
  assert.deepEqual(Object.keys(FORM_TOPICS), [...TOPICS]);
});

// ---------- /api/contact ----------

process.env.CONTACT_DEV_FILE = join(out, "contacts.jsonl");
const send = (body: unknown, ip = "10.0.0.1") =>
  POST(new Request("http://localhost/api/contact", { method: "POST", headers: { "content-type": "application/json", "x-forwarded-for": ip }, body: JSON.stringify(body) }));
const valid = { topic: "investors", name: "Aisyah", email: "Aisyah@Example.com.my", message: "Hello", consent: true };

test("contact: a valid message is stored", async () => {
  const res = await send(valid, "10.0.0.2");
  assert.equal(res.status, 200);
  const saved = JSON.parse(readFileSync(process.env.CONTACT_DEV_FILE!, "utf8").trim().split("\n").pop()!);
  assert.equal(saved.email, "aisyah@example.com.my");
  assert.equal(saved.topic, "investors");
});

test("contact: refuses bad input", async () => {
  assert.equal((await (await send({ ...valid, email: "nope" }, "10.0.0.3")).json()).error, "invalid_email");
  assert.equal((await (await send({ ...valid, consent: "yes" }, "10.0.0.3")).json()).error, "consent_required");
  assert.equal((await (await send({ ...valid, topic: "spam" }, "10.0.0.3")).json()).error, "invalid_input");
  assert.equal((await (await send({ ...valid, message: "" }, "10.0.0.3")).json()).error, "invalid_input");
  assert.equal((await send([1, 2], "10.0.0.3")).status, 400);
});

test("contact: the honeypot is accepted and dropped", async () => {
  const before = existsSync(process.env.CONTACT_DEV_FILE!) ? read("contacts.jsonl") : "";
  const res = await send({ ...valid, website: "http://spam" }, "10.0.0.4");
  assert.equal(res.status, 200);
  assert.equal(existsSync(process.env.CONTACT_DEV_FILE!) ? read("contacts.jsonl") : "", before);
});

test("contact: five messages per 10 minutes per address", async () => {
  for (let i = 0; i < 5; i++) assert.equal((await send(valid, "10.0.0.5")).status, 200);
  assert.equal((await send(valid, "10.0.0.5")).status, 429);
});
