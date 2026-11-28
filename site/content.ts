// Markdown content: pages, docs and notes, each with a small front matter block.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { Marked } from "marked";
import { COMPANY } from "./facts.ts";

export interface Doc {
  slug: string;
  title: string;
  description: string;
  /** The Markdown body, front matter removed and placeholders filled. */
  markdown: string;
  html: string;
  date?: string;
  /** Orders notes published on the same day (HH:MM, Malaysia time). */
  time?: string;
  kind?: string;
  updated?: string;
}

const marked = new Marked({ gfm: true });

// {{email}} and {{legalEntity}} in content come from facts.ts, so the legal pages never go stale.
const fill = (md: string) =>
  md.replace(/\{\{(email|legalEntity)\}\}/g, (_, key: "email" | "legalEntity") => COMPANY[key]);

export function parse(slug: string, raw: string): Doc {
  const m = raw.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n+([\s\S]*)$/);
  if (!m) throw new Error(`${slug}: missing front matter`);
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  if (!meta.title || !meta.description) throw new Error(`${slug}: front matter needs a title and a description`);
  const markdown = fill(m[2]).trim() + "\n";
  return {
    slug,
    title: meta.title,
    description: meta.description,
    markdown,
    html: marked.parse(markdown, { async: false }),
    date: meta.date,
    time: meta.time,
    kind: meta.kind,
    updated: meta.updated ?? meta.date,
  };
}

/** Every .md file in a folder. A leading date (2026-11-29-) is dropped from the slug. */
export function load(dir: string): Doc[] {
  return readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, ""), readFileSync(join(dir, f), "utf8")));
}

/** The docs in reading order, grouped for the sidebar. */
export const DOC_GROUPS: { title: string; slugs: string[] }[] = [
  { title: "Using Kata", slugs: ["getting-started", "cells", "what-you-can-say", "simulation", "approving-and-running", "urscript-export"] },
  { title: "Reference", slugs: ["step-language"] },
  { title: "Install and safety", slugs: ["bridge", "network", "safety"] },
  { title: "Claude", slugs: ["claude-connector"] },
  { title: "Help", slugs: ["troubleshooting"] },
];
