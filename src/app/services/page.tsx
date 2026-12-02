import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { ArrowIcon, CheckIcon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { abs, graph, ORG_ID, webPageSchema } from "@/lib/schema";
import { SERVICES } from "@/lib/site";

const DESC = "House Affair's real estate services in Palam Vihar and Gurugram: build, buy, sell and consult. Construction, plot collaboration, valuation and discreet property deals.";

export const metadata: Metadata = {
  title: "Real Estate Services in Palam Vihar, Gurugram: Build, Buy, Sell, Consult",
  description: DESC,
  alternates: { canonical: "/services/" },
  openGraph: { url: "/services/", title: "House Affair Services", description: DESC },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/services/", name: "House Affair Services", description: DESC, type: "CollectionPage" }),
          {
            "@type": "ItemList",
            itemListElement: SERVICES.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: abs(`/services/${s.slug}/`), name: s.title })),
          },
          ...SERVICES.map((s) => ({ "@type": "Service", name: s.title, description: s.description, provider: { "@id": ORG_ID }, url: abs(`/services/${s.slug}/`), areaServed: "Gurugram" })),
        )}
      />
      <PageHero
        eyebrow="Comprehensive real estate solutions"
        title="Four pathways to a better property outcome"
        text="From custom construction to strategic consulting, every House Affair service is designed for clients who expect excellent results, handled with complete discretion."
        crumbs={[{ name: "Services", href: "/services/" }]}
        image="/images/v2/service-build.jpg"
      />
      <section className="py-20 sm:py-28">
        <div className="container-x space-y-20">
          {SERVICES.map((s, i) => (
            <article key={s.slug} id={s.slug} className="grid items-center gap-12 lg:grid-cols-2">
              <Reveal variant={i % 2 ? "right" : "left"} className={`img-zoom relative aspect-[4/3] overflow-hidden rounded-2xl ${i % 2 ? "lg:order-2" : ""}`}>
                <Image src={s.image} alt={`${s.name} with House Affair`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </Reveal>
              <Reveal variant={i % 2 ? "left" : "right"}>
                <p className="eyebrow">0{i + 1} · {s.name}</p>
                <h2 className="h-display mt-3 text-3xl leading-tight sm:text-4xl">{s.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-ink-soft">{s.description}</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {s.points.slice(0, 4).map((p) => (
                    <li key={p.title} className="flex items-start gap-2 text-sm text-ink"><CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-copper" />{p.title}</li>
                  ))}
                </ul>
                <Link href={`/services/${s.slug}/`} className="btn-primary mt-8">Explore {s.name.toLowerCase()} services <ArrowIcon /></Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <CtaBand title="Ready to experience the difference?" />
    </>
  );
}
