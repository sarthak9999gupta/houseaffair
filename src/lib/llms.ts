import { getAllInsights } from "./insights";
import { abs } from "./schema";
import { AREAS, SERVICES, SITE } from "./site";

const header = () => `# ${SITE.name}

> ${SITE.description}

Key facts:
- Business: real estate consultancy and residential construction (builder floors, independent houses), founded ${SITE.foundingYear}
- Office: ${SITE.address.street}, Gurugram, Haryana ${SITE.address.postalCode}, India
- Areas served: Palam Vihar, Sector 1, Sector 2, Sector 22 and Sector 23 of Gurugram (also Sectors 21 and 23A)
- Track record: ${SITE.projects} floors/projects consulted on and built, ${SITE.clients} clients
- Services: buying, selling, construction, plot collaboration (joint development), interiors, property valuation and investment consulting
- Contact: ${SITE.phone} (call/WhatsApp), ${SITE.email}; consultations by appointment, first consultation free
`;

export function buildLlmsTxt() {
  const posts = getAllInsights();
  const lines = [header()];
  lines.push("## Main pages", `- [Home](${abs("/")}): overview of House Affair`, `- [About](${abs("/about/")}): history since ${SITE.foundingYear} and approach`, `- [Contact](${abs("/contact/")}): phone, WhatsApp, office address and consultation form`, `- [Gallery](${abs("/gallery/")}): design and finish standard`, "");
  lines.push("## Tools and reference", `- [Gurugram stamp duty calculator](${abs("/tools/stamp-duty-calculator/")}): about 7% men, 5% women, 6% joint in urban Gurugram`, `- [Home loan EMI calculator](${abs("/tools/emi-calculator/")}): EMI, total interest and balance by year`, `- [Real estate glossary](${abs("/glossary/")}): builder floor, stilt plus four, circle rate, mutation, jamabandi and more`, "");
  lines.push("## Services", ...SERVICES.map((s) => `- [${s.title}](${abs(`/services/${s.slug}/`)}): ${s.summary}`), "");
  lines.push("## Area guides", ...AREAS.map((a) => `- [${a.name}](${abs(`/areas/${a.slug}/`)}): ${a.summary}`), "");
  for (const a of AREAS) {
    const items = posts.filter((p) => p.area === a.id);
    if (!items.length) continue;
    lines.push(`## Insights: ${a.name}`, ...items.map((p) => `- [${p.title}](${abs(`/insights/${p.slug}/`)}): ${p.description}`), "");
  }
  lines.push("## Optional", `- [Full summaries with FAQs](${abs("/llms-full.txt")})`, `- [Sitemap](${abs("/sitemap.xml")})`, "");
  return lines.join("\n");
}

export function buildLlmsFullTxt() {
  const posts = getAllInsights();
  const out = [header()];
  for (const a of AREAS) {
    out.push(`\n## ${a.name}\nURL: ${abs(`/areas/${a.slug}/`)}\n\n${a.intro.join("\n\n")}\n`);
    out.push(...a.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}\n`));
  }
  for (const s of SERVICES) {
    out.push(`\n## ${s.title}\nURL: ${abs(`/services/${s.slug}/`)}\n\n${s.description}\n`);
    out.push(...s.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}\n`));
  }
  for (const p of posts) {
    out.push(
      `\n## ${p.title}\nURL: ${abs(`/insights/${p.slug}/`)}\nArea: ${AREAS.find((a) => a.id === p.area)?.name} | Category: ${p.category} | Updated: ${p.updated}\n\n${p.tldr}\n`,
      ...p.takeaways.map((t) => `- ${t}`),
      "",
      ...p.faqs.map((f) => `Q: ${f.q}\nA: ${f.a}\n`),
    );
  }
  return out.join("\n");
}
