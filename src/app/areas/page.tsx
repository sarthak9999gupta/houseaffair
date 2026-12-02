import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { ArrowIcon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import AreaMap from "@/components/AreaMap";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { getInsightsByArea } from "@/lib/insights";
import { abs, graph, webPageSchema } from "@/lib/schema";
import { AREA_COMPARE, AREAS } from "@/lib/site";

const DESC = "Area guides from House Affair for Palam Vihar, Sector 1, Sector 2, Sector 22 and Sector 23, Gurugram: housing types, prices, connectivity, schools and what to watch out for.";

export const metadata: Metadata = {
  title: "Areas We Serve: Palam Vihar, Sector 1, 2, 22 & 23 Gurugram",
  description: DESC,
  alternates: { canonical: "/areas/" },
  openGraph: { url: "/areas/", title: "Areas House Affair serves in Gurugram", description: DESC },
};

export default function AreasPage() {
  return (
    <>
      <JsonLd
        data={graph(webPageSchema({ path: "/areas/", name: "Areas House Affair serves", description: DESC, type: "CollectionPage" }), {
          "@type": "ItemList",
          itemListElement: AREAS.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/areas/${a.slug}/`), name: a.name })),
        })}
      />
      <PageHero
        eyebrow="Where we work"
        title="Five neighbourhoods, known street by street"
        text="House Affair works in a deliberately small part of north-west Gurugram. That focus means our advice on prices, builders, approvals and day-to-day living is specific and current."
        crumbs={[{ name: "Areas", href: "/areas/" }]}
      />
      <section className="py-16">
        <div className="container-x">
          <AreaMap />
        </div>
      </section>

      <section className="pb-16">
        <div className="container-x">
          <Reveal>
            <h2 className="h-display text-3xl">Compare the five areas at a glance</h2>
            <p className="mt-3 max-w-3xl text-ink-soft">A quick, qualitative comparison. Prices are indicative listing-portal asking ranges for 2026, not valuations.</p>
          </Reveal>
          <Reveal delay={120} className="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[820px] border-collapse text-sm">
              <thead>
                <tr className="bg-sand text-left">
                  <th scope="col" className="p-4 font-semibold text-ink"> </th>
                  {AREAS.map((a) => <th key={a.id} scope="col" className="p-4 font-serif text-base font-medium text-ink"><Link href={`/areas/${a.slug}/`} className="hover:text-copper-dark">{a.short}</Link></th>)}
                </tr>
              </thead>
              <tbody>
                {AREA_COMPARE.map((row) => (
                  <tr key={row.label} className="border-t border-line align-top transition-colors hover:bg-cream">
                    <th scope="row" className="p-4 text-left text-xs font-semibold uppercase tracking-wider text-muted">{row.label}</th>
                    {AREAS.map((a) => <td key={a.id} className="p-4 text-ink-soft">{row.values[a.id]}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-x grid gap-8">
          {AREAS.map((a, i) => (
            <Reveal as="article" key={a.id} delay={i * 60} className="card img-zoom grid overflow-hidden md:grid-cols-[1fr_1.5fr]">
              <div className="relative min-h-60 overflow-hidden">
                <Image src={a.image} alt="" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="p-8 sm:p-10">
                <h2 className="h-display text-3xl">
                  <Link href={`/areas/${a.slug}/`} className="hover:text-copper-dark">{a.id === "palam-vihar" ? "Palam Vihar, Gurugram" : a.name}</Link>
                </h2>
                <p className="mt-4 leading-relaxed text-ink-soft">{a.summary}</p>
                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                  {a.highlights.slice(0, 4).map((h) => (
                    <div key={h.label}>
                      <dt className="text-xs uppercase tracking-wider text-muted">{h.label}</dt>
                      <dd className="mt-1 text-sm font-medium text-ink">{h.value}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link href={`/areas/${a.slug}/`} className="btn-primary">{a.short} guide <ArrowIcon /></Link>
                  <span className="text-sm text-muted">{getInsightsByArea(a.id).length} articles</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
