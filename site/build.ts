// Builds the site into dist/: every page as HTML and as Markdown, the assets in
// public/, the client script, and the files for agents and crawlers.
// Run: npm run build

import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { DOC_GROUPS, load, type Doc } from "./content.ts";
import { mdPath, render, type Page } from "./layout.ts";
import { contact, docPage, docsIndex, home, notePage, notesIndex, notFound, pricing, prose } from "./pages.ts";
import { feed, llmsFull, llmsTxt, openapi, robots, sitemap } from "./agents.ts";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

export function pages(root = ROOT): { pages: Page[]; notes: Doc[] } {
  const docs = new Map(load(join(root, "content/docs")).map((d) => [d.slug, d]));
  const stamp = (d: Doc) => `${d.date ?? ""}T${d.time ?? "00:00"}`;
  const notes = load(join(root, "content/notes")).sort((a, b) => stamp(b).localeCompare(stamp(a)) || a.slug.localeCompare(b.slug));
  const prosePages = new Map(load(join(root, "content/pages")).map((d) => [d.slug, d]));
  const need = (slug: string) => {
    const d = prosePages.get(slug);
    if (!d) throw new Error(`content/pages/${slug}.md is missing`);
    return d;
  };
  return {
    notes,
    pages: [
      home(notes),
      pricing(),
      docsIndex(docs),
      ...DOC_GROUPS.flatMap((g) => g.slugs).map((s) => docPage(docs, docs.get(s)!)),
      notesIndex(notes),
      ...notes.map(notePage),
      prose(need("about"), "about"),
      contact(),
      prose(need("privacy"), "none"),
      prose(need("kata-privacy"), "none"),
      prose(need("terms"), "none"),
      prose(need("cookies"), "none"),
      notFound(),
    ],
  };
}

const htmlFile = (path: string) => (path === "/" ? "index.html" : `${path.slice(1)}.html`);

function write(out: string, file: string, content: string): void {
  const target = join(out, file);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, content);
}

export function build(out = join(ROOT, "dist"), root = ROOT): Page[] {
  const started = Date.now();
  rmSync(out, { recursive: true, force: true });
  cpSync(join(root, "public"), out, { recursive: true });

  const { pages: all, notes } = pages(root);
  for (const page of all) {
    write(out, htmlFile(page.path), render(page));
    write(out, mdPath(page.path).slice(1), page.markdown);
  }

  const today = new Date().toISOString().slice(0, 10);
  write(out, "llms.txt", llmsTxt(all));
  write(out, "llms-full.txt", llmsFull(all));
  write(out, "sitemap.xml", sitemap(all, today));
  write(out, "robots.txt", robots());
  write(out, "notes.xml", feed(notes));
  write(out, "openapi.json", openapi());
  write(out, "site.js", stripTypeScriptTypes(readFileSync(join(root, "site/client.ts"), "utf8")));

  console.log(`Built ${all.length} pages into ${out} in ${Date.now() - started} ms`);
  return all;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) build();
