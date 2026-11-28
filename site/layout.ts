// The page shell every page shares: head tags for search, sharing and agents,
// the 48 px top bar, and the footer.

import { COMPANY, KATA, SITE_URL } from "./facts.ts";

export const esc = (v: string | number): string =>
  String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export type Section = "kata" | "docs" | "notes" | "pricing" | "about" | "contact" | "none";

export interface Page {
  /** URL path without a trailing slash: "/", "/about", "/docs/cells". */
  path: string;
  /** Title without the site name. */
  title: string;
  description: string;
  section: Section;
  /** The page's main content, inside <main>. */
  body: string;
  /** The same content as Markdown, served at path + ".md" for agents. */
  markdown: string;
  /** Schema.org objects for this page. */
  jsonLd?: Record<string, unknown>[];
  image?: string;
  noindex?: boolean;
  /** Last change, YYYY-MM-DD, for the sitemap. */
  updated?: string;
}

export const mdPath = (path: string) => (path === "/" ? "/index.md" : `${path}.md`);

const NAV: [Section, string, string][] = [
  ["kata", "/", "Kata"],
  ["docs", "/docs", "Docs"],
  ["notes", "/notes", "Notes"],
  ["pricing", "/pricing", "Pricing"],
  ["about", "/about", "About"],
];

const MARK = `<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M11.1 8H52.9L22.2 56H16L43.1 13.7H11.1ZM17.7 34.2a14.4 14.4 0 1 0 28.8 0a14.4 14.4 0 1 0-28.8 0Z"/></svg>`;

function topbar(section: Section): string {
  const links = NAV.map(
    ([key, href, label]) => `<a href="${href}"${key === section ? ` aria-current="page"` : ""}>${label}</a>`,
  ).join("");
  return `<header class="topbar">
  <div class="topbar__in">
    <div class="topbar__left">
      <a class="mark" href="/">${MARK}Seventh Axis</a>
      <span class="topbar__slash" aria-hidden="true">/</span>
      <nav class="nav" aria-label="Main">${links}</nav>
    </div>
    <div class="topbar__right">
      <a class="btn btn-quiet" href="${KATA.signIn}">Sign in</a>
      <a class="btn btn-ink" href="${KATA.demo}">Try the demo</a>
      <details class="menu">
        <summary class="btn" aria-label="Menu">Menu</summary>
        <nav class="menu__panel" aria-label="Main">${links}<a href="/contact">Talk to us</a><a href="${KATA.signIn}">Sign in</a></nav>
      </details>
    </div>
  </div>
</header>`;
}

function footer(): string {
  return `<footer class="footer">
  <div class="footer__in">
    <div style="display:flex;flex-direction:column;gap:6px;max-width:320px">
      <strong style="color:var(--i-ink)">Seventh Axis</strong>
      <span class="muted">${COMPANY.city}. We make Kata, so AI can program robot arms safely.</span>
    </div>
    <div class="footer__cols">
      <div><a href="/">Kata</a><a href="/docs">Docs</a><a href="/notes">Notes</a><a href="/pricing">Pricing</a><a href="/docs/safety">Safety</a></div>
      <div><a href="/about">About</a><a href="/contact">Talk to us</a><a href="${KATA.skills}">Claude skills</a><a href="${COMPANY.github}">GitHub</a></div>
      <div><a href="/privacy">Privacy</a><a href="/kata-privacy">Kata privacy</a><a href="/terms">Terms</a><a href="/cookies">Cookies</a><button type="button" data-cookie-settings>Cookie settings</button></div>
      <div><span class="muted">For agents</span><a class="mono small" href="/llms.txt">/llms.txt</a><a class="mono small" href="/openapi.json">/openapi.json</a><a class="mono small" href="${KATA.mcp}">Kata MCP</a></div>
    </div>
  </div>
  <div class="footer__base"><span>© ${new Date().getFullYear()} ${esc(COMPANY.legalEntity)}</span><span>Made in Malaysia</span></div>
</footer>`;
}

export function render(page: Page): string {
  const url = `${SITE_URL}${page.path === "/" ? "/" : page.path}`;
  const title = page.path === "/" ? `Seventh Axis · ${page.title}` : `${page.title} · Seventh Axis`;
  const image = `${SITE_URL}${page.image ?? "/og.png"}`;
  const ld = (page.jsonLd ?? [])
    .map((d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`)
    .join("\n  ");
  return `<!doctype html>
<html lang="en-MY">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(page.description)}">
  ${page.noindex ? `<meta name="robots" content="noindex">` : `<link rel="canonical" href="${url}">`}
  <link rel="alternate" type="text/markdown" href="${mdPath(page.path)}" title="This page as Markdown">
  <link rel="alternate" type="application/rss+xml" href="/notes.xml" title="Seventh Axis notes">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preload" href="/fonts/ibm-plex-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/styles/site.css">
  <meta name="theme-color" content="#ffffff">
  <meta property="og:type" content="${page.path.startsWith("/notes/") ? "article" : "website"}">
  <meta property="og:site_name" content="Seventh Axis">
  <meta property="og:locale" content="en_MY">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:image" content="${image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  ${ld}
  <script type="module" src="/site.js"></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${topbar(page.section)}
<main id="main">
${page.body}
</main>
${footer()}
</body>
</html>
`;
}
