import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Timeline from "@/components/Timeline";
import SectionHeading from "@/components/SectionHeading";
import { graph, ORG_ID, webPageSchema } from "@/lib/schema";
import { AREAS, SITE, yearsActive } from "@/lib/site";

const DESC = `House Affair has been a trusted real estate consultancy and construction firm in Palam Vihar, Gurugram since ${SITE.foundingYear}, with 150+ floors delivered and 500+ clients served.`;

export const metadata: Metadata = {
  title: "About House Affair: Palam Vihar Real Estate Experts Since 2004",
  description: DESC,
  alternates: { canonical: "/about/" },
  openGraph: { url: "/about/", title: "About House Affair", description: DESC },
};

const EXPERTISE = [
  { t: "House construction and collaboration", d: "Complete construction services and collaborative projects with premium craftsmanship and attention to detail." },
  { t: "Buying and selling property", d: "Expert guidance on transactions with real market knowledge and negotiation experience." },
  { t: "Interior design", d: "Interiors that blend function with aesthetic appeal, planned alongside the build." },
  { t: "Coordination with construction agencies", d: "Seamless coordination with trusted partners for smooth execution and delivery." },
  { t: "Property valuation and consultation", d: "Professional valuations and independent advice for informed decisions." },
  { t: "Project management", d: "Timelines, quality control and execution managed from start to finish." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={graph({ ...webPageSchema({ path: "/about/", name: "About House Affair", description: DESC, type: "AboutPage" }), mainEntity: { "@id": ORG_ID } })} />
      <PageHero
        eyebrow="Welcome to House Affair"
        title="Building dreams, crafting homes, since 2004"
        text={`Every home tells a story, and we are here to help you write yours. With over ${yearsActive()} years in real estate and construction, House Affair has helped shape the landscape of Palam Vihar and its surrounding sectors.`}
        crumbs={[{ name: "About", href: "/about/" }]}
        image="/images/v2/consultant-desk.jpg"
      />

      <section className="py-20 sm:py-28">
        <div className="container-x grid items-start gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our journey" title="From one floor to more than 150" />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>Since {SITE.foundingYear}, House Affair has consulted on and executed more than 150 floors, contributing to the steadily evolving landscape of Palam Vihar. Our commitment to homes that are both functional and beautiful has earned us a reputation for reliability, quality craftsmanship and timely delivery.</p>
              <p>Our vision is simple: create homes that reflect your aspirations, combining modern living with timeless quality. We take a hands-on approach and pay attention to every detail, whether it is a small interior project or the construction of an entire property.</p>
              <p>We deliberately stay focused on a handful of neighbourhoods: {AREAS.map((a) => a.short).join(", ")}. That focus is what lets us give advice that is specific rather than generic.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { v: `${yearsActive()}+`, l: `Years since ${SITE.foundingYear}` },
              { v: SITE.projects, l: "Floors and projects completed" },
              { v: SITE.clients, l: "Clients served" },
              { v: "1", l: "Office, in Palam Vihar Sector 2" },
            ].map((s) => (
              <div key={s.l} className="card p-7">
                <p className="font-serif text-4xl font-medium text-ink">{s.v}</p>
                <p className="mt-2 text-sm text-muted">{s.l}</p>
              </div>
            ))}
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-2xl">
              <Image src="/images/v2/gallery-living.jpg" alt="Living and dining interior to House Affair's finish standard" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Our expertise" title="A new concept in home: consulting to construction, under one roof" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERTISE.map((e, i) => (
              <Reveal key={e.t} delay={(i % 3) * 110} className="card p-7 transition hover:-translate-y-1 hover:border-copper/50">
                <span className="font-serif text-sm text-copper-dark">0{i + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-ink">{e.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{e.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading center eyebrow="Our vision" title="Homes that reflect your aspirations" />
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              { t: "Local focus", d: "Deep specialisation in Palam Vihar gives us unmatched local insight and long-standing community relationships." },
              { t: "End-to-end service", d: "Consultation, construction and project management, all under one trusted roof." },
              { t: "Personal approach", d: "Hands-on attention to every detail, whether a small interior or a whole building." },
            ].map((x) => (
              <div key={x.t} className="border-t-2 border-copper pt-6">
                <h3 className="font-serif text-2xl font-medium text-ink">{x.t}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{x.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link href="/services/" className="btn-ghost">Explore our services</Link>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading eyebrow="Context" title="The neighbourhood we have watched change" text="Two decades on, the roads around Palam Vihar have transformed and a metro is under construction. These are the milestones our clients ask about most." />
          <div className="mt-14"><Timeline /></div>
        </div>
      </section>

      <CtaBand title="Let's build your dream home together" text="Ready to start your journey with House Affair? Let's create something that reflects your style and exceeds your expectations." />
    </>
  );
}
