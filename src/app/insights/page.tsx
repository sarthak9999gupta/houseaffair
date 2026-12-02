import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import InsightCard from "@/components/InsightCard";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { getAllInsights } from "@/lib/insights";
import { abs, graph, ORG_ID, webPageSchema } from "@/lib/schema";
import { AREAS } from "@/lib/site";

const DESC = "Property guides from House Affair on Palam Vihar, Sector 1, Sector 2, Sector 22 and Sector 23, Gurugram: prices, builder floors, construction, selling, renting and legal steps.";

export const metadata: Metadata = {
  title: "Insights: Palam Vihar & Gurugram Property Guides",
  description: DESC,
  alternates: { canonical: "/insights/" },
  openGraph: { url: "/insights/", title: "House Affair Insights", description: DESC },
};

export default function InsightsPage() {
  const posts = getAllInsights();
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/insights/", name: "House Affair Insights", description: DESC, type: "CollectionPage" }),
          {
            "@type": "Blog",
            "@id": `${abs("/insights/")}#blog`,
            name: "House Affair Insights",
            url: abs("/insights/"),
            publisher: { "@id": ORG_ID },
            blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: abs(`/insights/${p.slug}/`), datePublished: p.date })),
          },
        )}
      />
      <PageHero
        eyebrow="Market insights & analysis"
        title="Property guides for Palam Vihar and north-west Gurugram"
        text={`${posts.length} practical, local guides from the House Affair desk on buying, selling, building, renting and investing in Palam Vihar, Sector 1, Sector 2, Sector 22 and Sector 23.`}
        crumbs={[{ name: "Insights", href: "/insights/" }]}
      >
        <nav aria-label="Jump to area" className="mt-8 flex flex-wrap gap-2">
          {AREAS.map((a) => (
            <a key={a.id} href={`#${a.id}`} className="rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-medium text-ink hover:border-copper">
              {a.short} <span className="text-muted">({posts.filter((p) => p.area === a.id).length})</span>
            </a>
          ))}
        </nav>
      </PageHero>

      {posts.length === 0 && <p className="container-x py-20 text-ink-soft">New guides are on their way.</p>}

      {AREAS.map((a) => {
        const items = posts.filter((p) => p.area === a.id);
        if (!items.length) return null;
        return (
          <section key={a.id} id={a.id} className="border-b border-line py-16 last-of-type:border-0">
            <div className="container-x">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="h-display text-3xl">{a.id === "palam-vihar" ? "Palam Vihar" : `${a.short}, Gurugram`}</h2>
                <Link href={`/areas/${a.slug}/`} className="text-sm font-semibold text-copper-dark hover:underline">{a.short} area guide →</Link>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {items.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 90}><InsightCard post={p} /></Reveal>)}
              </div>
            </div>
          </section>
        );
      })}
      <CtaBand />
    </>
  );
}
