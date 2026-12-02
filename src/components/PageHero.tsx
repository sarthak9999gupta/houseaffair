import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";

function Roofline({ light = false }: { light?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 420 260" className={`draw-now pointer-events-none absolute -right-10 bottom-0 hidden h-[85%] max-h-80 lg:block ${light ? "text-white/15" : "text-copper/35"}`} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round">
      <path className="draw-path" style={{ "--len": 900 } as React.CSSProperties} d="M20 150 L210 20 L400 150 M70 116 V250 M350 116 V250 M150 250 V150 H270 V250 M110 60 V100" />
      <path className="draw-path" style={{ "--len": 400, "--d": "600ms" } as React.CSSProperties} d="M180 250 V190 H240 V250 M0 250 H420" />
    </svg>
  );
}

export default function PageHero({
  eyebrow,
  title,
  text,
  crumbs,
  image,
  children,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  crumbs: { name: string; href: string }[];
  image?: string;
  children?: React.ReactNode;
}) {
  if (image) {
    return (
      <section className="grain relative isolate overflow-hidden bg-night text-white">
        <Image src={image} alt="" fill priority sizes="100vw" className="kenburns -z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/85 to-night/30" />
        <div className="container-x hero-in py-16 sm:py-24">
          <Breadcrumbs items={crumbs} light />
          {eyebrow && <p className="eyebrow mt-8 text-copper-light">{eyebrow}</p>}
          <h1 className="mt-4 max-w-4xl font-serif text-4xl font-medium leading-[1.1] tracking-tight sm:text-5xl">{title}</h1>
          {text && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-white/75" data-speakable>{text}</p>}
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className="relative overflow-hidden border-b border-line bg-cream">
      <Roofline />
      <div className="container-x hero-in relative py-14 sm:py-20">
        <Breadcrumbs items={crumbs} />
        {eyebrow && <p className="eyebrow mt-8">{eyebrow}</p>}
        <h1 className="h-display mt-4 max-w-4xl text-4xl leading-[1.1] sm:text-5xl">{title}</h1>
        {text && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-ink-soft" data-speakable>{text}</p>}
        {children}
      </div>
    </section>
  );
}
