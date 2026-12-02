import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import type { AreaId } from "./site";

export type Faq = { q: string; a: string };

export type Insight = {
  slug: string;
  title: string;
  description: string;
  area: AreaId;
  category: string;
  keywords: string[];
  date: string;
  updated: string;
  author: string;
  tldr: string;
  takeaways: string[];
  faqs: Faq[];
  related: string[];
  words: number;
  readingMinutes: number;
};

export type InsightWithBody = Insight & { html: string; toc: { id: string; text: string }[] };

const DIR = path.join(process.cwd(), "content", "insights");

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z]+;|&#\d+;/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);

const toStr = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? ""));

function parse(file: string): { meta: Insight; body: string } {
  const raw = fs.readFileSync(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = (data.slug as string) || file.replace(/\.md$/, "");
  const words = content.split(/\s+/).filter(Boolean).length;
  const date = toStr(data.date) || "2026-12-02";
  return {
    meta: {
      slug,
      title: data.title,
      description: data.description,
      area: data.area,
      category: data.category,
      keywords: data.keywords ?? [],
      date,
      updated: toStr(data.updated) || date,
      author: data.author || "House Affair Research Desk",
      tldr: data.tldr ?? "",
      takeaways: data.takeaways ?? [],
      faqs: data.faqs ?? [],
      related: data.related ?? [],
      words,
      readingMinutes: Math.max(3, Math.round(words / 220)),
    },
    body: content,
  };
}

let cache: Insight[] | null = null;

/** All published insights, newest first, then alphabetical. */
export function getAllInsights(): Insight[] {
  if (cache) return cache;
  if (!fs.existsSync(DIR)) return (cache = []);
  cache = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => parse(f).meta)
    .filter((m) => m.title && m.area)
    .sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : b.date.localeCompare(a.date)));
  return cache;
}

export const getInsightsByArea = (area: AreaId) => getAllInsights().filter((i) => i.area === area);

export function getInsight(slug: string): InsightWithBody | null {
  const file = `${slug}.md`;
  if (!/^[a-z0-9-]+$/.test(slug) || !fs.existsSync(path.join(DIR, file))) return null;
  const { meta, body } = parse(file);
  const toc: { id: string; text: string }[] = [];
  const seen = new Map<string, number>();
  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        let id = slugify(text);
        const n = seen.get(id) ?? 0;
        seen.set(id, n + 1);
        if (n) id = `${id}-${n}`;
        if (depth === 2) toc.push({ id, text: text.replace(/<[^>]+>/g, "") });
        return `<h${depth} id="${id}">${text}</h${depth}>`;
      },
      table(token) {
        const head = token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join("");
        const rows = token.rows
          .map((r) => `<tr>${r.map((c) => `<td>${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`)
          .join("");
        return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
      },
    },
  });
  const html = marked.parse(body, { async: false }) as string;
  return { ...meta, html, toc };
}

export function getRelated(post: Insight, n = 3): Insight[] {
  const all = getAllInsights();
  const picked = post.related.map((s) => all.find((i) => i.slug === s)).filter(Boolean) as Insight[];
  for (const i of all) {
    if (picked.length >= n) break;
    if (i.slug !== post.slug && i.area === post.area && !picked.includes(i)) picked.push(i);
  }
  return picked.slice(0, n);
}

export const CATEGORIES = [
  "Locality Guide",
  "Buying Guide",
  "Selling Guide",
  "Market Insights",
  "Investment",
  "Infrastructure",
  "Construction",
  "Rental Guide",
  "Legal & Documentation",
  "Comparison",
  "Lifestyle",
];
