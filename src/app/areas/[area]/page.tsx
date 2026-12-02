import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import InsightCard from "@/components/InsightCard";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { CATEGORIES, getInsightsByArea } from "@/lib/insights";
import { abs, faqSchema, graph, ORG_ID, webPageSchema } from "@/lib/schema";
import { AREAS, areaById, areaBySlug, SERVICES } from "@/lib/site";

export function generateStaticParams() {
  return AREAS.map((a) => ({ area: a.slug }));
}

const displayName = (a: { id: string; name: string }) => (a.id === "palam-vihar" ? "Palam Vihar, Gurugram" : a.name);

export async function generateMetadata({ params }: PageProps<"/areas/[area]">): Promise<Metadata> {
  const a = areaBySlug((await params).area);
  if (!a) return {};
  const title = `${displayName(a)}: Property Guide, Prices & Builder Floors`;
  const description = `${a.summary.replace(/\.$/, "")}. Local guide by House Affair, Palam Vihar real estate experts since 2004.`.slice(0, 300);
  return {
    title,
    description,
    alternates: { canonical: `/areas/${a.slug}/` },
    openGraph: { url: `/areas/${a.slug}/`, title, description, images: [a.image] },
  };
}

export default async function AreaPage({ params }: PageProps<"/areas/[area]">) {
  const a = areaBySlug((await params).area);
  if (!a) notFound();
  const posts = getInsightsByArea(a.id);
  const grouped = CATEGORIES.map((c) => ({ c, items: posts.filter((p) => p.category === c) })).filter((g) => g.items.length);
  const name = displayName(a);

  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageSchema({ path: `/areas/${a.slug}/`, name: `${name} property guide`, description: a.summary }), mainEntity: { "@id": `${abs(`/areas/${a.slug}/`)}#place` } },
          {
            "@type": "Place",
            "@id": `${abs(`/areas/${a.slug}/`)}#place`,
            name,
            description: a.summary,
            address: { "@type": "PostalAddress", addressLocality: "Gurugram", addressRegion: "Haryana", postalCode: "122017", addressCountry: "IN" },
            containedInPlace: { "@type": "City", name: "Gurugram" },
          },
          { "@type": "ItemList", name: `${name} guides`, itemListElement: posts.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/insights/${p.slug}/`), name: p.title })) },
          { "@type": "Service", name: `Real estate services in ${name}`, provider: { "@id": ORG_ID }, areaServed: { "@id": `${abs(`/areas/${a.slug}/`)}#place` } },
          faqSchema(a.faqs),
        )}
      />
      <PageHero eyebrow="Area guide" title={a.headline} text={a.summary} crumbs={[{ name: "Areas", href: "/areas/" }, { name: a.short, href: `/areas/${a.slug}/` }]} image={a.image}>
        <dl className="mt-10 grid max-w-4xl grid-cols-2 gap-6 border-t border-white/15 pt-8 lg:grid-cols-4">
          {a.highlights.map((h) => (
            <div key={h.label}>
              <dt className="text-xs uppercase tracking-wider text-white/55">{h.label}</dt>
              <dd className="mt-1 text-sm font-medium text-white">{h.value}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <section className="py-20">
        <div className="container-x grid gap-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h2 className="h-display text-3xl">What is {a.id === "palam-vihar" ? "Palam Vihar" : a.name} like?</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              {a.intro.map((p, i) => <p key={i} data-speakable={i === 0 ? true : undefined}>{p}</p>)}
            </div>

            <div className="mt-14 grid gap-10 sm:grid-cols-2">
              <Reveal><Block title="Property types" items={a.propertyTypes} /></Reveal>
              <Reveal delay={120}><Block title="Everyday living" items={a.living} /></Reveal>
              <Reveal><Block title="Connectivity" items={a.connectivity} /></Reveal>
              <Reveal delay={120}><Block title="Things to check" items={a.watchOuts} muted /></Reveal>
            </div>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl bg-sand p-7">
              <p className="eyebrow">How House Affair helps</p>
              <p className="mt-3 leading-relaxed text-ink">{a.howWeHelp}</p>
              <ul className="mt-5 space-y-2">
                {SERVICES.map((s) => (
                  <li key={s.slug}><Link href={`/services/${s.slug}/`} className="inline-flex items-center gap-2 text-sm font-semibold text-copper-dark hover:gap-3">{s.name} in {a.short} <ArrowIcon /></Link></li>
                ))}
              </ul>
            </div>
            <ContactForm compact defaultLocation={a.id === "palam-vihar" ? "Palam Vihar" : a.name} heading={`Enquire about ${a.short}`} />
          </aside>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="bg-cream py-20 sm:py-24">
          <div className="container-x">
            <SectionHeading eyebrow={`${posts.length} guides`} title={`Everything about ${a.id === "palam-vihar" ? "Palam Vihar" : a.short} property`} text="In-depth guides from the House Affair desk on buying, selling, building, renting and living here." />
            <div className="mt-12 space-y-12">
              {grouped.map((g) => (
                <div key={g.c}>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">{g.c}</h3>
                  <div className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {g.items.map((p, i) => <Reveal key={p.slug} delay={(i % 3) * 90}><InsightCard post={p} compact /></Reveal>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title={`${a.short} questions, answered`} />
            <div className="mt-10">
              <p className="text-sm font-semibold uppercase tracking-wider text-muted">Nearby areas</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {a.neighbours.map((n) => {
                  const nb = areaById(n)!;
                  return <li key={n}><Link href={`/areas/${nb.slug}/`} className="inline-block rounded-full border border-line px-4 py-2 text-sm hover:border-copper">{nb.short}</Link></li>;
                })}
              </ul>
            </div>
          </div>
          <FaqList faqs={a.faqs} />
        </div>
      </section>
      <CtaBand title={`Buying, selling or building in ${a.short}?`} />
    </>
  );
}

function Block({ title, items, muted = false }: { title: string; items: string[]; muted?: boolean }) {
  return (
    <div>
      <h3 className="font-serif text-xl font-medium text-ink">{title}</h3>
      <ul className="mt-4 space-y-3">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-3 text-sm leading-relaxed text-ink-soft">
            <CheckIcon className={`mt-0.5 h-4 w-4 shrink-0 ${muted ? "text-muted" : "text-copper"}`} />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
