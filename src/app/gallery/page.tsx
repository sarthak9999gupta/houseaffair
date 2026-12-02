import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { abs, graph, ORG_ID, webPageSchema } from "@/lib/schema";
import { GALLERY } from "@/lib/site";

const DESC = "House Affair's portfolio: villas, builder floors and interiors built and delivered in Palam Vihar and Gurugram, with the quality and detail our clients expect.";

export const metadata: Metadata = {
  title: "Gallery: Builder Floors, Villas & Interiors by House Affair",
  description: DESC,
  alternates: { canonical: "/gallery/" },
  openGraph: { url: "/gallery/", title: "House Affair Portfolio", description: DESC },
};

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={graph(webPageSchema({ path: "/gallery/", name: "House Affair Portfolio", description: DESC, type: "CollectionPage" }), {
          "@type": "ImageGallery",
          name: "House Affair portfolio",
          author: { "@id": ORG_ID },
          image: GALLERY.map((g) => ({ "@type": "ImageObject", contentUrl: abs(g.src), name: g.title, description: g.text })),
        })}
      />
      <PageHero
        eyebrow="Portfolio showcase"
        title="The design and finish standard we build to"
        text="Facades, interiors and construction details that represent the quality House Affair delivers in Palam Vihar and Gurugram. Ask us to arrange a visit to a completed project."
        crumbs={[{ name: "Gallery", href: "/gallery/" }]}
      />
      <section className="py-16 sm:py-20">
        <div className="container-x columns-1 gap-6 sm:columns-2 lg:columns-3">
          {GALLERY.map((g, i) => (
            <Reveal as="figure" variant="scale" delay={(i % 3) * 100} key={g.src} className="mb-6 break-inside-avoid">
              <div className={`img-zoom relative overflow-hidden rounded-2xl ${i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                <Image src={g.src} alt={`${g.title}: ${g.text}`} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-copper-dark">{g.tag}</p>
                <p className="mt-1 font-serif text-lg text-ink">{g.title}</p>
                <p className="text-sm text-ink-soft">{g.text}</p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Ready to create your own success story?" />
    </>
  );
}
