import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AreaMap from "@/components/AreaMap";
import CountUp from "@/components/CountUp";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import { ArrowIcon, BuildIcon, CompassIcon, KeyIcon, TagIcon } from "@/components/Icons";
import InsightCard from "@/components/InsightCard";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import Timeline from "@/components/Timeline";
import { getAllInsights } from "@/lib/insights";
import { faqSchema, graph, webPageSchema } from "@/lib/schema";
import { AREAS, GALLERY, POPULAR_GUIDES, SERVICES, SITE, TESTIMONIALS, yearsActive } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const ICONS = { build: BuildIcon, buy: KeyIcon, sell: TagIcon, consult: CompassIcon };

const HOME_FAQS = [
  {
    q: "What does House Affair do?",
    a: "House Affair is a real estate consultancy and construction firm based in Palam Vihar, Gurugram. Since 2004 it has helped clients buy, sell, build and invest in property, and has consulted on and built more than 150 builder floors in Palam Vihar and neighbouring sectors.",
  },
  {
    q: "Which areas of Gurugram does House Affair cover?",
    a: "House Affair focuses on Palam Vihar, Sector 1, Sector 2, Sector 22 and Sector 23 of Gurugram, along with adjoining sectors such as 21 and 23A. Concentrating on a small area lets the team know individual blocks, builders and recent deal prices closely.",
  },
  {
    q: "Is a consultation with House Affair free?",
    a: "Yes. The first consultation is complimentary and by appointment. Detailed valuation reports, feasibility studies or extended advisory work are quoted and agreed in advance.",
  },
  {
    q: "Can House Affair build on my plot through collaboration?",
    a: "Yes. Plot owners can either hire House Affair to build, or enter a collaboration where they contribute the plot and receive an agreed share of finished floors. Specifications, shares and timelines are written into the agreement before work starts.",
  },
  {
    q: "How do I contact House Affair?",
    a: `Call or WhatsApp ${SITE.phone}, email ${SITE.email}, or use the consultation form on the contact page. The office is in Palam Vihar, Sector 2, Gurugram, and meetings are by appointment.`,
  },
];

const PROCESS = [
  { t: "Listen", d: "A free, unhurried conversation about your goals, budget and timeline." },
  { t: "Assess", d: "Site visits, comparable deals, construction checks and legal groundwork." },
  { t: "Plan", d: "A clear recommendation in rupees: buy, sell, renovate, rebuild or collaborate." },
  { t: "Execute", d: "Negotiation, paperwork or construction, managed end to end." },
  { t: "Hand over", d: "Registry, keys and after-handover support. Then we stay in touch." },
];

const MARQUEE = ["Palam Vihar", "Builder floors", "Sector 1", "Plot collaboration", "Sector 2", "Valuation", "Sector 22", "Construction", "Sector 23", "Interiors", "Discreet selling"];

export default function Home() {
  const posts = getAllInsights();
  const popular = POPULAR_GUIDES.slice(0, 3).map((s) => posts.find((p) => p.slug === s)).filter(Boolean) as typeof posts;
  const years = yearsActive();

  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/", name: "House Affair | Real Estate Consultants & Builders in Palam Vihar, Gurugram", description: SITE.description }),
          faqSchema(HOME_FAQS),
        )}
      />

      {/* Hero */}
      <section className="grain relative isolate overflow-hidden bg-night">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <Image src="/images/v2/hero-street.jpg" alt="Modern builder floors on a tree-lined street in Gurugram at dusk" fill priority sizes="100vw" className="kenburns object-cover opacity-70" />
        </div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/75 to-night/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-night/80 to-transparent" />
        <div className="container-x grid min-h-[min(88vh,820px)] items-center gap-10 py-24 lg:grid-cols-[1.4fr_1fr]">
          <div className="hero-in">
            <p className="eyebrow inline-flex items-center gap-3 text-copper-light"><span className="h-px w-10 bg-copper-light" />Since {SITE.foundingYear} · Palam Vihar, Gurugram</p>
            <h1 className="mt-6 max-w-3xl font-serif text-5xl font-medium leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Homes, built on <em className="text-copper-light">trust</em>.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80" data-speakable>
              House Affair helps families buy, sell, build and invest in Palam Vihar, Sector 1, Sector 2, Sector 22 and Sector 23, with the discretion of a private advisor and the know-how of a builder.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn-copper">Schedule a private consultation <ArrowIcon /></Link>
              <Link href="/areas/" className="btn-light">Explore the areas</Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/70">
              <span><strong className="font-serif text-2xl font-normal text-white">{SITE.projects}</strong> floors delivered</span>
              <span><strong className="font-serif text-2xl font-normal text-white">{years}+</strong> years local</span>
              <span><strong className="font-serif text-2xl font-normal text-white">{posts.length}</strong> free guides</span>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="float-slow ml-auto max-w-sm rounded-2xl border border-white/15 bg-white/10 p-6 text-white shadow-2xl backdrop-blur-md">
              <p className="text-xs uppercase tracking-wider text-copper-light">What&apos;s changing nearby</p>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-copper" /><span><strong className="text-white">Dwarka Expressway</strong> open in Haryana since March 2024</span></li>
                <li className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-copper" /><span><strong className="text-white">Gurugram Metro</strong> stations planned at Palam Vihar, Sector 23A and Sector 22</span></li>
                <li className="flex gap-3"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-copper" /><span><strong className="text-white">Circle rates</strong> revised from 1 April 2026</span></li>
              </ul>
              <Link href="/insights/palam-vihar-metro-connectivity/" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-copper-light hover:gap-3">What it means for prices <ArrowIcon /></Link>
            </div>
          </div>
        </div>
        <a href="#marquee" aria-label="Scroll down" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/60 sm:block">
          <span className="block h-10 w-6 rounded-full border border-white/40 p-1"><span className="float-slow mx-auto block h-2 w-1 rounded-full bg-white/70" /></span>
        </a>
      </section>

      {/* Marquee */}
      <div id="marquee" className="marquee overflow-hidden border-b border-line bg-cream py-5" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((w, i) => (
            <span key={i} className="flex items-center gap-6 px-6 font-serif text-2xl text-ink/80">
              {w}
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-copper" fill="currentColor"><path d="M12 3 2 11h3v9h5v-6h4v6h5v-9h3z" /></svg>
            </span>
          ))}
        </div>
      </div>

      {/* Stats */}
      <section className="py-16">
        <dl className="container-x grid grid-cols-2 gap-y-10 text-center lg:grid-cols-4">
          {[
            { v: years, s: "+", l: "Years in Palam Vihar" },
            { v: 150, s: "+", l: "Floors & projects delivered" },
            { v: 500, s: "+", l: "Clients served" },
            { v: posts.length, s: "", l: "Free local guides" },
          ].map((s, i) => (
            <Reveal key={s.l} delay={i * 100} className="flex flex-col-reverse">
              <dt className="mt-2 text-xs uppercase tracking-wider text-muted">{s.l}</dt>
              <dd className="font-serif text-5xl font-medium text-ink"><CountUp value={s.v} suffix={s.s} /></dd>
            </Reveal>
          ))}
        </dl>
      </section>

      {/* About snapshot */}
      <section className="pb-20 sm:pb-28">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal variant="left" className="relative">
            <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/images/v2/consultant-desk.jpg" alt="Plans and an architectural model on a House Affair consultant's desk" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="img-zoom absolute -bottom-10 -right-4 hidden aspect-square w-48 overflow-hidden rounded-2xl border-8 border-white shadow-xl sm:block lg:-right-10 lg:w-56">
              <Image src="/images/v2/service-build.jpg" alt="" fill sizes="224px" className="object-cover" />
            </div>
            <div className="absolute -left-4 -top-6 hidden rounded-2xl bg-copper px-5 py-4 text-white shadow-lg sm:block">
              <p className="font-serif text-3xl leading-none">{SITE.foundingYear}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-white/80">Founded</p>
            </div>
          </Reveal>
          <Reveal variant="right">
            <p className="eyebrow">About House Affair</p>
            <h2 className="h-display mt-3 text-3xl leading-tight sm:text-4xl">A local advisor that also knows how homes are built</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft" data-speakable>
              House Affair is a Palam Vihar, Gurugram real estate consultancy and construction firm founded in {SITE.foundingYear}. It has consulted on and built more than 150 builder floors in Palam Vihar and nearby sectors, and advises clients on buying, selling, construction, plot collaboration and property investment.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Builder's eye for quality", "Off-market network", "Honest, data-led pricing", "Discreet by default"].map((x) => (
                <li key={x} className="flex items-center gap-3 text-sm font-medium text-ink"><span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-sand text-copper-dark">✓</span>{x}</li>
              ))}
            </ul>
            <Link href="/about/" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-copper-dark transition-all hover:gap-3">Our story <ArrowIcon /></Link>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <Reveal><SectionHeading eyebrow="Our expertise" title="Four ways House Affair can help" text="One trusted team for every stage of your property journey, from the first valuation to the last coat of paint." /></Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s, i) => {
              const Icon = ICONS[s.slug];
              return (
                <Reveal key={s.slug} delay={i * 110}>
                  <Link href={`/services/${s.slug}/`} className="card img-zoom group flex h-full flex-col overflow-hidden transition hover:-translate-y-1 hover:border-copper/50 hover:shadow-[0_18px_50px_-24px_rgba(27,23,20,0.45)]">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                      <span className="absolute left-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-copper-dark backdrop-blur"><Icon className="h-5 w-5" /></span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-serif text-2xl font-medium text-ink">{s.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.summary}</p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-copper-dark transition-all group-hover:gap-3">Learn more <ArrowIcon /></span>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Map + areas */}
      <section className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.35fr]">
          <Reveal>
            <SectionHeading eyebrow="Where we work" title="Five neighbourhoods, known street by street" text="We stay focused on north-west Gurugram, between the Delhi border, the Dwarka Expressway and NH-48, so our advice is specific, current and honest." />
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {AREAS.map((a) => (
                <li key={a.id}>
                  <Link href={`/areas/${a.slug}/`} className="group flex items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block font-serif text-xl text-ink transition-colors group-hover:text-copper-dark">{a.id === "palam-vihar" ? "Palam Vihar" : `${a.short}, Gurugram`}</span>
                      <span className="mt-0.5 block text-sm text-muted">{a.highlights[1]?.value}</span>
                    </span>
                    <span className="text-copper transition-transform group-hover:translate-x-1"><ArrowIcon /></span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
          <AreaMap />
        </div>
      </section>

      {/* Process */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-x">
          <Reveal><SectionHeading center eyebrow="How we work" title="A calm, clear process from first call to keys" /></Reveal>
          <ol className="relative mt-16 grid gap-10 md:grid-cols-5 md:gap-6">
            <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-copper/60 to-transparent md:block" />
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 140} className="relative text-center">
                <span className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-copper/40 bg-white font-serif text-xl text-copper-dark shadow-sm">{i + 1}</span>
                <h3 className="mt-5 font-serif text-xl text-ink">{p.t}</h3>
                <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-ink-soft">{p.d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Infrastructure timeline */}
      <section className="grain relative bg-night py-20 text-white sm:py-28">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow text-copper-light">Why this corner of Gurugram</p>
            <h2 className="mt-3 max-w-3xl font-serif text-3xl font-medium leading-tight sm:text-4xl">The infrastructure story, in five dates</h2>
            <p className="mt-4 max-w-2xl text-white/65">Better roads are already here and a metro is on the way. House Affair advises buying on today&apos;s value and treating the metro as upside.</p>
          </Reveal>
          <div className="mt-14"><Timeline dark /></div>
        </div>
      </section>

      {/* Gallery strip */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal><SectionHeading eyebrow="Design & finish" title="The standard we build to" /></Reveal>
            <Link href="/gallery/" className="btn-ghost">View gallery</Link>
          </div>
        </div>
        <div className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 [scrollbar-width:thin] lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {GALLERY.slice(0, 7).map((g, i) => (
            <Reveal key={g.src} as="figure" variant="scale" delay={i * 80} className="img-zoom w-[78vw] shrink-0 snap-start sm:w-[420px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
                <Image src={g.src} alt={g.title} fill sizes="420px" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <p className="text-xs uppercase tracking-wider text-copper-light">{g.tag}</p>
                  <p className="mt-1 font-serif text-xl">{g.title}</p>
                </figcaption>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Tools teaser */}
      <section className="pb-20 sm:pb-28">
        <div className="container-x grid gap-5 md:grid-cols-3">
          <Reveal className="md:col-span-1">
            <SectionHeading eyebrow="Free tools" title="Run the numbers first" text="Private calculators: nothing you enter leaves your browser." />
          </Reveal>
          {[
            { href: "/tools/stamp-duty-calculator/", t: "Stamp duty calculator", d: "About 7% for men, 5% for women, 6% joint, in urban Gurugram.", k: "7% · 6% · 5%" },
            { href: "/tools/emi-calculator/", t: "Home loan EMI calculator", d: "EMI, total interest and your balance year by year.", k: "₹ / month" },
          ].map((x, i) => (
            <Reveal key={x.href} delay={120 + i * 120}>
              <Link href={x.href} className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-night p-8 text-white transition hover:-translate-y-1">
                <span aria-hidden="true" className="absolute -bottom-3 right-5 font-serif text-5xl text-white/[0.07] transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-105">{x.k}</span>
                <h3 className="relative font-serif text-2xl">{x.t}</h3>
                <p className="relative mt-3 flex-1 text-sm text-white/65">{x.d}</p>
                <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-copper-light transition-all group-hover:gap-3">Open calculator <ArrowIcon /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Insights */}
      {popular.length > 0 && (
        <section className="bg-cream py-20 sm:py-28">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <Reveal><SectionHeading eyebrow="Insights" title="Local guides from the House Affair desk" text={`${posts.length} in-depth guides on prices, construction, buying, selling and living in Palam Vihar and nearby sectors.`} /></Reveal>
              <Link href="/insights/" className="btn-ghost">All insights</Link>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {popular.map((p, i) => <Reveal key={p.slug} delay={i * 110}><InsightCard post={p} /></Reveal>)}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      <section className="py-20 sm:py-28">
        <div className="container-x">
          <Reveal><SectionHeading center eyebrow="Client experiences" title="Discretion and excellence in every relationship" /></Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.role} as="figure" delay={i * 120} className="card flex flex-col p-8 transition hover:-translate-y-1 hover:shadow-[0_18px_50px_-24px_rgba(27,23,20,0.35)]">
                <span className="font-serif text-6xl leading-none text-copper">&ldquo;</span>
                <blockquote className="mt-1 flex-1 leading-relaxed text-ink-soft">{t.quote}</blockquote>
                <figcaption className="mt-6 border-t border-line pt-4">
                  <p className="font-semibold text-ink">{t.role}</p>
                  <p className="text-sm text-muted">{t.org}</p>
                </figcaption>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <Reveal><SectionHeading eyebrow="FAQ" title="Questions people ask House Affair" text="Short, straight answers. For anything specific to your property, book a free consultation." /></Reveal>
          <Reveal delay={120}><FaqList faqs={HOME_FAQS} /></Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
