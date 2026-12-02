// Validates insight articles against BRIEF.md. Usage: node validate.mjs [slug ...]  (no args = all)
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const matter = require("../node_modules/gray-matter");
const dir = path.join(path.dirname(new URL(import.meta.url).pathname), "insights");
const plan = JSON.parse(fs.readFileSync(path.join(dir, "..", "plan.json"), "utf8"));
const bySlug = Object.fromEntries(plan.map((p) => [p.slug, p]));
const areaPage = { "palam-vihar": "/areas/palam-vihar/", "sector-1": "/areas/sector-1-gurugram/", "sector-2": "/areas/sector-2-gurugram/", "sector-22": "/areas/sector-22-gurugram/", "sector-23": "/areas/sector-23-gurugram/" };
const banned = ["in conclusion", "fast-paced world", "nestled", "boasts", "vibrant", "bustling", "delve", "navigate the complexities", "look no further", "game-changer", "game changer"];
let slugs = process.argv.slice(2);
if (!slugs.length) slugs = plan.map((p) => p.slug);
let bad = 0, ok = 0;
for (const slug of slugs) {
  const f = path.join(dir, slug + ".md");
  const errs = [];
  if (!fs.existsSync(f)) { console.log(`MISSING ${slug}`); bad++; continue; }
  let d;
  try { d = matter(fs.readFileSync(f, "utf8")); } catch (e) { console.log(`YAML ERROR ${slug}: ${e.message.split("\n")[0]}`); bad++; continue; }
  const m = d.data, body = d.content, p = bySlug[slug];
  if (!p) errs.push("slug not in plan");
  else {
    if (m.title !== p.title) errs.push(`title mismatch`);
    if (m.area !== p.area) errs.push(`area should be ${p.area}`);
    if (m.category !== p.category) errs.push(`category should be ${p.category}`);
  }
  if (m.slug !== slug) errs.push("slug field mismatch");
  const dl = (m.description || "").length;
  if (dl < 120 || dl > 165) errs.push(`description length ${dl} (want 140-158)`);
  if (!/House Affair/.test(m.description || "")) errs.push("description lacks 'House Affair'");
  const tw = (m.tldr || "").split(/\s+/).filter(Boolean).length;
  if (tw < 35 || tw > 75) errs.push(`tldr ${tw} words (want 40-60)`);
  if (!Array.isArray(m.takeaways) || m.takeaways.length < 3 || m.takeaways.length > 5) errs.push("takeaways must be 3-5");
  if (!Array.isArray(m.faqs) || m.faqs.length < 4 || m.faqs.length > 6 || m.faqs.some((x) => !x.q || !x.a)) errs.push("faqs must be 4-6 with q and a");
  if (!Array.isArray(m.keywords) || m.keywords.length < 3) errs.push("keywords missing");
  if (!Array.isArray(m.related) || m.related.length !== 3) errs.push("related must be 3 slugs");
  else for (const r of m.related) if (!bySlug[r] || r === slug) errs.push(`related bad slug: ${r}`);
  const words = body.split(/\s+/).filter(Boolean).length;
  if (words < 1000 || words > 1800) errs.push(`body ${words} words (want 1100-1500)`);
  if (/^# /m.test(body)) errs.push("body has an H1");
  const h2 = (body.match(/^## /gm) || []).length;
  if (h2 < 5 || h2 > 9) errs.push(`${h2} H2s (want 5-8)`);
  if (!/^\|.*\|\s*$/m.test(body) || !/^\|\s*:?-{3,}/m.test(body)) errs.push("no markdown table");
  const ha = ((body + m.tldr).match(/House Affair/g) || []).length;
  if (ha < 6 || ha > 13) errs.push(`'House Affair' ${ha} times (want 6-10)`);
  if (p && !body.includes(areaPage[p.area])) errs.push(`missing area link ${areaPage[p.area]}`);
  if (!/\]\(\/services\/(buy|sell|build|consult)\/\)/.test(body)) errs.push("missing service link");
  if (!body.includes("](/contact/)")) errs.push("missing /contact/ link");
  const links = [...body.matchAll(/\]\(\/insights\/([a-z0-9-]+)\/\)/g)].map((x) => x[1]);
  if (links.length < 2) errs.push("fewer than 2 article links");
  for (const l of links) if (!bySlug[l]) errs.push(`broken article link: ${l}`);
  for (const l of body.matchAll(/\]\((\/[^)]*)\)/g)) if (!l[1].endsWith("/")) errs.push(`link missing trailing slash: ${l[1]}`);
  if (/\]\(https?:/.test(body)) errs.push("external link present");
  const low = (body + m.tldr).toLowerCase();
  for (const b of banned) if (low.includes(b)) errs.push(`banned phrase: "${b}"`);
  const dashes = (body.match(/—/g) || []).length;
  if (dashes > 3) errs.push(`${dashes} em dashes (max 2)`);
  if (errs.length) { bad++; console.log(`FAIL ${slug}: ${errs.join("; ")}`); } else ok++;
}
console.log(`\n${ok} ok, ${bad} with issues, of ${slugs.length}`);
process.exit(bad ? 1 : 0);
