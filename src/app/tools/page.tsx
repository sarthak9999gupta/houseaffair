import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import { ArrowIcon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { abs, graph, webPageSchema } from "@/lib/schema";

const DESC = "Free property tools from House Affair: Gurugram stamp duty calculator, home loan EMI calculator and a plain-English real estate glossary.";

export const metadata: Metadata = {
  title: "Free Property Tools: Stamp Duty & EMI Calculators for Gurugram",
  description: DESC,
  alternates: { canonical: "/tools/" },
  openGraph: { url: "/tools/", title: "House Affair property tools", description: DESC },
};

const TOOLS = [
  { href: "/tools/stamp-duty-calculator/", title: "Stamp duty calculator", text: "Estimate stamp duty and registration costs for property in urban Gurugram, and see how ownership type changes the bill.", tag: "Buying" },
  { href: "/tools/emi-calculator/", title: "Home loan EMI calculator", text: "Work out your monthly EMI, total interest and how your loan balance falls over time.", tag: "Finance" },
  { href: "/glossary/", title: "Real estate glossary", text: "Builder floor, stilt plus four, circle rate, mutation, jamabandi and more, in plain English.", tag: "Learn" },
];

export default function ToolsPage() {
  return (
    <>
      <JsonLd data={graph(webPageSchema({ path: "/tools/", name: "House Affair property tools", description: DESC, type: "CollectionPage" }), { "@type": "ItemList", itemListElement: TOOLS.map((t, i) => ({ "@type": "ListItem", position: i + 1, url: abs(t.href), name: t.title })) })} />
      <PageHero eyebrow="Free tools" title="Do the maths before you sign" text="Quick, private calculators and references for buyers, sellers and owners in Palam Vihar and Gurugram. Nothing you enter leaves your browser." crumbs={[{ name: "Tools", href: "/tools/" }]} />
      <section className="py-20">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {TOOLS.map((t, i) => (
            <Reveal key={t.href} delay={i * 120}>
              <Link href={t.href} className="card group flex h-full flex-col p-8 transition hover:-translate-y-1 hover:border-copper/60 hover:shadow-[0_18px_50px_-24px_rgba(27,23,20,0.4)]">
                <span className="text-xs font-semibold uppercase tracking-wider text-copper-dark">{t.tag}</span>
                <h2 className="mt-4 font-serif text-2xl font-medium text-ink">{t.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">{t.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-copper-dark transition-all group-hover:gap-3">Open <ArrowIcon /></span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
