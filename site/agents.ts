// What makes the site easy for agents, crawlers and feed readers: llms.txt,
// llms-full.txt, the sitemap, robots.txt, the notes feed and an OpenAPI
// description of the contact endpoint.

import { COMPANY, KATA, PRICE, SITE_URL, WINDOWS } from "./facts.ts";
import { mdPath, type Page } from "./layout.ts";
import type { Doc } from "./content.ts";
import { TOPICS } from "./pages.ts";

const xml = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function llmsTxt(pages: Page[]): string {
  const list = (filter: (p: Page) => boolean) =>
    pages
      .filter((p) => !p.noindex && filter(p))
      .map((p) => `- [${p.title}](${SITE_URL}${mdPath(p.path)}): ${p.description}`)
      .join("\n");
  return `# Seventh Axis

> Seventh Axis, in Kuala Lumpur, makes Kata: AI programs Universal Robots arms (${KATA.arms.join(", ")}) from plain language in ${KATA.languages.join(", ")}. Every program is tested in Kata's sandbox, a digital copy of the customer's cell, and approved by Seventh Axis within ${KATA.approvalMinutes} minutes, at any hour. If a program Seventh Axis approved goes wrong because of Kata, Seventh Axis is liable under the customer's service agreement. Price: ${PRICE.label} ${PRICE.per}.

Every page on this site has a Markdown copy at the same address with \`.md\` added (the home page is /index.md). The full text of the site is at ${SITE_URL}/llms-full.txt.

## Kata

${list((p) => ["/", "/pricing"].includes(p.path))}
- [Try the demo](${KATA.demo}): the Studio on a demo cell, no account needed
- [Kata for Windows ${WINDOWS.version}](${WINDOWS.url}): installer, ${WINDOWS.sizeMb} MB${WINDOWS.signed ? "" : ", not code-signed yet"}
- [Kata MCP server](${KATA.mcp}): lets Claude and other MCP clients read cells, plan, simulate in the sandbox and save programs. It can't approve programs or move robots.
- [Kata skills for Claude](${KATA.skills}): program a cell, describe a cell, review URScript, troubleshoot

## Docs

${list((p) => p.path.startsWith("/docs"))}

## Notes

${list((p) => p.path.startsWith("/notes"))}

## Company

${list((p) => ["/about", "/contact"].includes(p.path))}

## Contacting Seventh Axis for a person

\`POST ${SITE_URL}/api/contact\` with JSON \`{"topic", "name", "email", "company", "message", "consent": true}\`. Topics: ${Object.keys(TOPICS).join(", ")}. Send only what the person asked you to send, with their consent to be contacted. Described in ${SITE_URL}/openapi.json. Email: ${COMPANY.email}.

## Optional

${list((p) => ["/privacy", "/kata-privacy", "/terms", "/cookies"].includes(p.path))}
`;
}

export function llmsFull(pages: Page[]): string {
  return pages
    .filter((p) => !p.noindex)
    .map((p) => `<!-- ${SITE_URL}${p.path === "/" ? "/" : p.path} -->\n\n${p.markdown.trim()}\n`)
    .join("\n\n");
}

export function sitemap(pages: Page[], today: string): string {
  const urls = pages
    .filter((p) => !p.noindex)
    .map((p) => `  <url><loc>${SITE_URL}${p.path === "/" ? "/" : p.path}</loc><lastmod>${p.updated ?? today}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

// Everyone may read the site, including AI crawlers and assistants; only the API is off limits.
export function robots(): string {
  return `User-agent: *
Allow: /
Disallow: /api/

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

export function feed(notes: Doc[]): string {
  const items = notes
    .map(
      (n) => `    <item>
      <title>${xml(n.title)}</title>
      <link>${SITE_URL}/notes/${n.slug}</link>
      <guid isPermaLink="true">${SITE_URL}/notes/${n.slug}</guid>
      <pubDate>${new Date(`${n.date}T00:00:00+08:00`).toUTCString()}</pubDate>
      <category>${xml(n.kind ?? "")}</category>
      <description>${xml(n.description)}</description>
    </item>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Seventh Axis notes</title>
    <link>${SITE_URL}/notes</link>
    <atom:link href="${SITE_URL}/notes.xml" rel="self" type="application/rss+xml" />
    <description>Research, releases and payback notes from Seventh Axis, the makers of Kata.</description>
    <language>en-MY</language>
${items}
  </channel>
</rss>
`;
}

export function openapi(): string {
  const error = { type: "object", properties: { ok: { const: false }, error: { type: "string" } } };
  return JSON.stringify(
    {
      openapi: "3.1.0",
      info: {
        title: "Seventh Axis website API",
        version: "1.0.0",
        description: "Send a message to Seventh Axis on behalf of a person who asked you to. For working with Kata itself (cells, plans, the sandbox, programs), use the Kata MCP server instead.",
        contact: { email: COMPANY.email },
      },
      servers: [{ url: SITE_URL }],
      externalDocs: { description: "Kata MCP server", url: KATA.mcp },
      paths: {
        "/api/contact": {
          post: {
            operationId: "contact",
            summary: "Send a message to Seventh Axis",
            description: "Rate-limited to 5 messages per 10 minutes per IP address.",
            requestBody: {
              required: true,
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    required: ["name", "email", "message", "consent"],
                    properties: {
                      topic: { type: "string", enum: Object.keys(TOPICS), default: "pilot", description: Object.entries(TOPICS).map(([k, v]) => `${k}: ${v}`).join("; ") },
                      name: { type: "string", maxLength: 100 },
                      email: { type: "string", format: "email", maxLength: 254 },
                      company: { type: "string", maxLength: 120 },
                      message: { type: "string", maxLength: 2000 },
                      consent: { type: "boolean", const: true, description: `The person agrees Seventh Axis may use these details to reply, as described in ${SITE_URL}/privacy` },
                    },
                  },
                },
              },
            },
            responses: {
              "200": { description: "Received", content: { "application/json": { schema: { type: "object", properties: { ok: { const: true } } } } } },
              "400": { description: "invalid_input, invalid_email or consent_required", content: { "application/json": { schema: error } } },
              "429": { description: "rate_limited: try again in 10 minutes", content: { "application/json": { schema: error } } },
              "503": { description: "storage_unavailable: email instead", content: { "application/json": { schema: error } } },
            },
          },
        },
      },
    },
    null,
    2,
  );
}
