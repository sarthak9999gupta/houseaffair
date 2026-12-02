import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { abs, graph, ORG_ID, webPageSchema } from "@/lib/schema";
import { GLOSSARY } from "@/lib/site";

const DESC = "Plain-English glossary of Gurugram real estate terms: builder floor, stilt plus four, circle rate, stamp duty, mutation, jamabandi, OC, HSVP, DTCP and more.";

export const metadata: Metadata = {
  title: "Gurugram Real Estate Glossary: Builder Floor, Circle Rate, Mutation & More",
  description: DESC,
  alternates: { canonical: "/glossary/" },
  openGraph: { url: "/glossary/", title: "Real estate glossary", description: DESC },
};

const id = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function GlossaryPage() {
  const terms = [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term));
  const letters = [...new Set(terms.map((t) => t.term[0].toUpperCase()))];
  return (
    <>
      <JsonLd
        data={graph(webPageSchema({ path: "/glossary/", name: "Gurugram real estate glossary", description: DESC }), {
          "@type": "DefinedTermSet",
          "@id": `${abs("/glossary/")}#terms`,
          name: "Gurugram real estate glossary",
          publisher: { "@id": ORG_ID },
          hasDefinedTerm: terms.map((t) => ({ "@type": "DefinedTerm", name: t.term, description: t.def, url: `${abs("/glossary/")}#${id(t.term)}` })),
        })}
      />
      <PageHero eyebrow="Glossary" title="Real estate terms, explained simply" text="The words you will hear when buying, selling or building in Palam Vihar and Gurugram, defined in a sentence or two by the House Affair team." crumbs={[{ name: "Glossary", href: "/glossary/" }]}>
        <nav aria-label="Jump to letter" className="mt-8 flex flex-wrap gap-2">
          {letters.map((l) => <a key={l} href={`#letter-${l}`} className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white text-sm font-semibold text-ink hover:border-copper">{l}</a>)}
        </nav>
      </PageHero>
      <section className="py-16 sm:py-20">
        <dl className="container-x grid max-w-4xl gap-4">
          {terms.map((t, i) => {
            const first = i === 0 || terms[i - 1].term[0].toUpperCase() !== t.term[0].toUpperCase();
            return (
              <Reveal key={t.term} className="scroll-mt-28" delay={(i % 4) * 60}>
                {first && <p id={`letter-${t.term[0].toUpperCase()}`} className="mb-3 mt-6 font-serif text-3xl text-copper first:mt-0">{t.term[0].toUpperCase()}</p>}
                <div id={id(t.term)} className="card scroll-mt-28 p-6">
                  <dt className="font-serif text-xl font-medium text-ink">{t.term}</dt>
                  <dd className="mt-2 leading-relaxed text-ink-soft">
                    {t.def}
                    {t.link && <> <Link href={t.link} className="font-medium text-copper-dark underline decoration-copper-light underline-offset-4">Learn more</Link></>}
                  </dd>
                </div>
              </Reveal>
            );
          })}
        </dl>
      </section>
      <CtaBand title="Still unsure what a document means?" text="Bring it to a free consultation and a House Affair consultant will walk you through it." />
    </>
  );
}
