import Image from "next/image";
import Link from "next/link";
import { getAllInsights } from "@/lib/insights";
import { AREAS, POPULAR_GUIDES, SERVICES, SITE, yearsActive } from "@/lib/site";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "./Icons";

async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

const areaLabel = (a: (typeof AREAS)[number]) => (a.id === "palam-vihar" ? "Palam Vihar" : `${a.short}, Gurugram`);

export default function Footer() {
  const posts = getAllInsights();
  const guides = POPULAR_GUIDES.map((s) => posts.find((p) => p.slug === s)).filter(Boolean) as typeof posts;

  return (
    <footer className="relative bg-night text-white/65">
      {/* Quick facts */}
      <div className="border-b border-white/10">
        <dl className="container-x grid grid-cols-2 gap-6 py-10 text-center md:grid-cols-4">
          {[
            { v: String(SITE.foundingYear), l: "Founded in Palam Vihar" },
            { v: SITE.projects, l: "Floors & projects delivered" },
            { v: `${yearsActive()}+ yrs`, l: "Local market experience" },
            { v: String(posts.length), l: "Free local guides" },
          ].map((f) => (
            <div key={f.l} className="flex flex-col-reverse">
              <dt className="mt-1 text-xs uppercase tracking-wider text-white/45">{f.l}</dt>
              <dd className="font-serif text-3xl text-white">{f.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Link columns */}
      <div className="container-x grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Link href="/" className="flex items-center gap-2.5">
            <Image src="/images/Logo_house_affair_light.png" alt="" width={39} height={35} />
            <span className="font-serif text-lg font-semibold tracking-[0.12em] text-white">HOUSE AFFAIR</span>
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            House Affair is a Palam Vihar, Gurugram real estate consultancy and builder-floor construction firm. Since {SITE.foundingYear} we have helped families buy, sell, build and invest across Palam Vihar and Sectors 1, 2, 22 and 23.
          </p>
          <p className="mt-4 font-serif text-sm italic text-copper-light">Trust. Quality. Distinction.</p>
          <ul className="mt-6 flex flex-wrap gap-2 text-xs">
            {Object.entries(SITE.social).map(([k, v]) => (
              <li key={k}>
                <a href={v} target="_blank" rel="noopener" className="inline-block rounded-full border border-white/15 px-3 py-1.5 capitalize transition hover:border-copper-light hover:text-white">{k}</a>
              </li>
            ))}
          </ul>
        </div>

        <FooterCol title="Areas" className="lg:col-span-2">
          {AREAS.map((a) => <FLink key={a.id} href={`/areas/${a.slug}/`}>{areaLabel(a)}</FLink>)}
          <FLink href="/areas/">Compare areas</FLink>
        </FooterCol>

        <FooterCol title="Services" className="lg:col-span-2">
          {SERVICES.map((s) => <FLink key={s.slug} href={`/services/${s.slug}/`}>{s.name === "Consult" ? "Valuation & consulting" : s.name === "Build" ? "Construction & collaboration" : `${s.name} property`}</FLink>)}
          <FLink href="/gallery/">Design gallery</FLink>
          <FLink href="/about/">About us</FLink>
        </FooterCol>

        <FooterCol title="Tools & resources" className="lg:col-span-2">
          <FLink href="/tools/stamp-duty-calculator/">Stamp duty calculator</FLink>
          <FLink href="/tools/emi-calculator/">Home loan EMI calculator</FLink>
          <FLink href="/glossary/">Real estate glossary</FLink>
          <FLink href="/insights/">All insights</FLink>
          <FLink href="/llms.txt" plain>llms.txt</FLink>
        </FooterCol>

        <div className="lg:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Visit us</h2>
          <address className="mt-5 space-y-3.5 text-sm not-italic">
            <a href={SITE.mapLink} target="_blank" rel="noopener" className="flex items-start gap-3 hover:text-white"><PinIcon className="mt-0.5 h-4 w-4 shrink-0 text-copper-light" /><span>{SITE.address.street}, Gurugram, Haryana {SITE.address.postalCode}</span></a>
            <a href={SITE.phoneHref} className="flex items-center gap-3 hover:text-white"><PhoneIcon className="h-4 w-4 shrink-0 text-copper-light" />{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 break-all hover:text-white"><MailIcon className="h-4 w-4 shrink-0 text-copper-light" />{SITE.email}</a>
            <span className="flex items-start gap-3"><ClockIcon className="mt-0.5 h-4 w-4 shrink-0 text-copper-light" /><span>Mon–Sun, 12–5 PM<br />By appointment</span></span>
          </address>
        </div>
      </div>

      {/* Popular guides */}
      {guides.length > 0 && (
        <div className="border-t border-white/10">
          <div className="container-x py-10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">Popular guides</h2>
            <ul className="mt-5 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => (
                <li key={g.slug}><Link href={`/insights/${g.slug}/`} className="link-underline hover:text-white">{g.title}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Keyword strip + disclaimer */}
      <div className="border-t border-white/10">
        <div className="container-x space-y-4 py-8 text-xs leading-relaxed text-white/45">
          <p>
            <span className="text-white/70">Real estate services in: </span>
            {AREAS.map((a, i) => (
              <span key={a.id}>
                <Link href={`/areas/${a.slug}/`} className="hover:text-white">{a.id === "palam-vihar" ? "Palam Vihar Gurgaon" : `${a.short} Gurgaon`}</Link>
                {i < AREAS.length - 1 ? " · " : ""}
              </span>
            ))}
            {" · "}Sector 21 · Sector 23A · Builder floors · Plots · Construction · Collaboration · Interiors
          </p>
          <p>
            Prices, circle rates, policies and infrastructure timelines mentioned on this website are indicative and based on publicly available information at the time of writing. They change often; verify with the relevant authority or speak to House Affair before making a decision. Gallery images are representative of our design and finish standards.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© <CurrentYear /> House Affair. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy-policy/" className="hover:text-white">Privacy policy</Link>
            <Link href="/glossary/" className="hover:text-white">Glossary</Link>
            <Link href="/sitemap.xml" className="hover:text-white" prefetch={false}>Sitemap</Link>
            <a href="#main" className="hover:text-white">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-white">{title}</h2>
      <ul className="mt-5 space-y-2.5 text-sm">{children}</ul>
    </div>
  );
}

function FLink({ href, children, plain = false }: { href: string; children: React.ReactNode; plain?: boolean }) {
  return (
    <li>
      {plain ? (
        <a href={href} className="link-underline hover:text-white">{children}</a>
      ) : (
        <Link href={href} className="link-underline hover:text-white">{children}</Link>
      )}
    </li>
  );
}
