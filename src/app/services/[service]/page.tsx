import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import { ArrowIcon } from "@/components/Icons";
import InsightCard from "@/components/InsightCard";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { getAllInsights } from "@/lib/insights";
import { abs, faqSchema, graph, ORG_ID, webPageSchema } from "@/lib/schema";
import { AREAS, SERVICES, serviceBySlug } from "@/lib/site";

const CATEGORY_FOR: Record<string, string[]> = {
  build: ["Construction"],
  buy: ["Buying Guide", "Legal & Documentation"],
  sell: ["Selling Guide"],
  consult: ["Investment", "Market Insights", "Infrastructure"],
};

export function generateStaticParams() {
  return SERVICES.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[service]">): Promise<Metadata> {
  const s = serviceBySlug((await params).service);
  if (!s) return {};
  const description = `${s.summary} House Affair serves Palam Vihar, Sector 1, 2, 22 and 23, Gurugram. Free first consultation.`;
  return {
    title: s.title,
    description,
    alternates: { canonical: `/services/${s.slug}/` },
    openGraph: { url: `/services/${s.slug}/`, title: s.title, description, images: [s.image] },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[service]">) {
  const s = serviceBySlug((await params).service);
  if (!s) notFound();
  const posts = getAllInsights().filter((p) => CATEGORY_FOR[s.slug].includes(p.category));
  const picks = AREAS.map((a) => posts.find((p) => p.area === a.id)).filter(Boolean).slice(0, 3) as typeof posts;

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: `/services/${s.slug}/`, name: s.title, description: s.description }),
          {
            "@type": "Service",
            name: s.title,
            serviceType: s.name,
            description: s.description,
            provider: { "@id": ORG_ID },
            url: abs(`/services/${s.slug}/`),
            areaServed: AREAS.map((a) => ({ "@type": "Place", name: `${a.name}${a.id === "palam-vihar" ? ", Gurugram" : ""}` })),
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: `${s.name} services`,
              itemListElement: s.points.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.title, description: p.text } })),
            },
          },
          faqSchema(s.faqs),
        )}
      />
      <PageHero eyebrow={`Services · ${s.name}`} title={s.title} text={s.description} crumbs={[{ name: "Services", href: "/services/" }, { name: s.name, href: `/services/${s.slug}/` }]} image={s.image}>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#enquire" className="btn-copper">Request a {s.name.toLowerCase()} consultation</a>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="What's included" title={`How House Affair handles ${s.name.toLowerCase()}`} />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.points.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 110} className="card p-7 transition hover:-translate-y-1 hover:border-copper/50">
                <h3 className="text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Our process" title="Clear steps, no surprises" />
          <ol className="mt-12 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {s.steps.map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 120} className="relative border-t-2 border-copper pt-5">
                <span className="font-serif text-3xl text-copper">{i + 1}</span>
                <h3 className="mt-2 font-semibold text-ink">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{st.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="Areas" title={`${s.name} services by neighbourhood`} />
            <ul className="mt-8 space-y-3">
              {AREAS.map((a) => (
                <li key={a.id}>
                  <Link href={`/areas/${a.slug}/`} className="flex items-center justify-between rounded-xl border border-line px-5 py-4 text-ink transition hover:border-copper">
                    <span className="font-medium">{a.id === "palam-vihar" ? "Palam Vihar" : `${a.short}, Gurugram`}</span>
                    <ArrowIcon />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="FAQ" title="Common questions" />
            <div className="mt-8"><FaqList faqs={s.faqs} /></div>
          </div>
        </div>
      </section>

      {picks.length > 0 && (
        <section className="bg-cream py-20">
          <div className="container-x">
            <SectionHeading eyebrow="Related insights" title="Read before you decide" />
            <div className="mt-10 grid gap-5 md:grid-cols-3">{picks.map((p) => <InsightCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      )}

      <section id="enquire" className="py-20 sm:py-28">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading eyebrow="Enquire" title={`Talk to House Affair about ${s.name.toLowerCase()}`} text="Share a few details and a consultant will call you within 24 hours. The first consultation is free." />
            <div className="relative mt-8 hidden aspect-[4/3] overflow-hidden rounded-2xl lg:block">
              <Image src="/images/v2/gallery-facade-night.jpg" alt="" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <ContactForm defaultService={s.name} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
