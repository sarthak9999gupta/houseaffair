import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import FaqList from "@/components/FaqList";
import { CheckIcon, PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import InsightCard from "@/components/InsightCard";
import JsonLd from "@/components/JsonLd";
import Reveal from "@/components/Reveal";
import ScrollProgress from "@/components/ScrollProgress";
import Image from "next/image";
import { getAllInsights, getInsight, getRelated } from "@/lib/insights";
import { abs, faqSchema, graph, ORG_ID, WEBSITE_ID } from "@/lib/schema";
import { areaById, SITE } from "@/lib/site";

export function generateStaticParams() {
  const all = getAllInsights();
  return all.length ? all.map((p) => ({ slug: p.slug })) : [{ slug: "__none__" }];
}

const fmt = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const post = getInsight((await params).slug);
  if (!post) return {};
  const url = `/insights/${post.slug}/`;
  return {
    // Long titles skip the " | House Affair" suffix so search results don't truncate the useful part.
    title: post.title.length > 52 ? { absolute: post.title } : post.title,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: post.author }],
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      modifiedTime: post.updated,
      section: post.category,
      tags: post.keywords,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const post = getInsight((await params).slug);
  if (!post) notFound();
  const area = areaById(post.area)!;
  const related = getRelated(post);
  const url = abs(`/insights/${post.slug}/`);
  const areaName = area.id === "palam-vihar" ? "Palam Vihar" : area.short;

  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            headline: post.title,
            description: post.description,
            abstract: post.tldr,
            url,
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            isPartOf: { "@id": WEBSITE_ID },
            datePublished: post.date,
            dateModified: post.updated,
            inLanguage: "en-IN",
            articleSection: post.category,
            keywords: post.keywords.join(", "),
            wordCount: post.words,
            image: abs(`/insights/${post.slug}/opengraph-image/`),
            author: { "@type": "Organization", name: post.author, url: abs("/about/"), parentOrganization: { "@id": ORG_ID } },
            publisher: { "@id": ORG_ID },
            about: { "@type": "Place", name: area.id === "palam-vihar" ? "Palam Vihar, Gurugram" : area.name, url: abs(`/areas/${area.slug}/`) },
            speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "[data-speakable]"] },
          },
          faqSchema(post.faqs),
        )}
      />

      <ScrollProgress />
      <header className="relative overflow-hidden border-b border-line bg-cream">
        <div className="absolute inset-y-0 right-0 hidden w-[34%] lg:block">
          <Image src={area.image} alt="" fill priority sizes="34vw" className="kenburns object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/40 to-transparent" />
        </div>
        <div className="container-x hero-in relative max-w-6xl py-12 sm:py-16 lg:pr-[36%]">
          <Breadcrumbs items={[{ name: "Insights", href: "/insights/" }, { name: areaName, href: `/areas/${area.slug}/` }, { name: post.title, href: `/insights/${post.slug}/` }]} />
          <div className="mt-8 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider">
            <Link href={`/areas/${area.slug}/`} className="rounded-full bg-white px-3 py-1 text-copper-dark ring-1 ring-line hover:ring-copper">{areaName}</Link>
            <span className="text-muted">{post.category}</span>
          </div>
          <h1 className="h-display mt-5 text-3xl leading-[1.15] sm:text-5xl">{post.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft">{post.description}</p>
          <p className="mt-6 text-sm text-muted">
            By <Link href="/about/" className="font-medium text-ink hover:underline">{post.author}</Link> · Updated <time dateTime={post.updated}>{fmt(post.updated)}</time> · {post.readingMinutes} min read
          </p>
        </div>
      </header>

      <div className="container-x grid max-w-6xl gap-12 py-14 lg:grid-cols-[minmax(0,1fr)_280px]">
        <article className="min-w-0">
          {post.tldr && (
            <section aria-labelledby="quick-answer" className="rounded-2xl border border-copper/30 bg-sand/60 p-6 sm:p-8">
              <h2 id="quick-answer" className="eyebrow">Quick answer</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink" data-speakable>{post.tldr}</p>
              {post.takeaways.length > 0 && (
                <>
                  <h3 className="mt-6 text-sm font-semibold text-ink">Key takeaways</h3>
                  <ul className="mt-3 space-y-2">
                    {post.takeaways.map((t) => (
                      <li key={t} className="flex items-start gap-2.5 text-[0.95rem] leading-relaxed text-ink-soft"><CheckIcon className="mt-1 h-4 w-4 shrink-0 text-copper" />{t}</li>
                    ))}
                  </ul>
                </>
              )}
            </section>
          )}

          <div className="prose-ha mt-10" dangerouslySetInnerHTML={{ __html: post.html }} />

          {post.faqs.length > 0 && (
            <section aria-labelledby="faqs" className="mt-16">
              <h2 id="faqs" className="h-display mb-6 text-3xl">Frequently asked questions</h2>
              <FaqList faqs={post.faqs} />
            </section>
          )}

          <section className="mt-14 flex flex-col gap-5 rounded-2xl bg-night p-7 text-white sm:flex-row sm:items-center">
            <div className="flex-1">
              <p className="font-serif text-xl">About House Affair</p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                House Affair has advised on, bought, sold and built property in Palam Vihar and nearby sectors of Gurugram since {SITE.foundingYear}, with {SITE.projects} floors delivered. This guide was prepared by our research desk from on-the-ground experience; prices and policies change, so speak to us for advice on your specific property.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-2">
              <a href={SITE.phoneHref} className="btn-copper !py-2.5"><PhoneIcon className="h-4 w-4" />Call us</a>
              <a href={SITE.whatsapp} target="_blank" rel="noopener" className="btn-light !py-2.5"><WhatsAppIcon className="h-4 w-4" />WhatsApp</a>
            </div>
          </section>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-28 space-y-8">
            {post.toc.length > 0 && (
              <nav aria-label="On this page">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">On this page</p>
                <ol className="mt-4 space-y-2.5 border-l border-line">
                  {post.toc.map((t) => (
                    <li key={t.id}><a href={`#${t.id}`} className="-ml-px block border-l border-transparent pl-4 text-sm leading-snug text-ink-soft hover:border-copper hover:text-ink">{t.text}</a></li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="rounded-2xl bg-sand p-6">
              <p className="font-serif text-lg text-ink">Need advice on {areaName}?</p>
              <p className="mt-2 text-sm text-ink-soft">Free first consultation with a local House Affair expert.</p>
              <Link href="/contact/" className="btn-primary mt-4 w-full !py-2.5">Book consultation</Link>
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="bg-cream py-16">
          <div className="container-x">
            <h2 className="h-display text-3xl">Related guides</h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">{related.map((p, i) => <Reveal key={p.slug} delay={i * 110}><InsightCard post={p} /></Reveal>)}</div>
          </div>
        </section>
      )}

      <section className="py-16 sm:py-20">
        <div className="container-x grid max-w-6xl items-start gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow">Talk to an expert</p>
            <h2 className="h-display mt-3 text-3xl">Get advice on your {areaName} property</h2>
            <p className="mt-4 leading-relaxed text-ink-soft">Tell us what you are planning and a House Affair consultant will call you within 24 hours.</p>
          </div>
          <ContactForm compact defaultLocation={area.id === "palam-vihar" ? "Palam Vihar" : area.name} />
        </div>
      </section>
    </>
  );
}
