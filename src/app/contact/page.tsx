import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import FaqList from "@/components/FaqList";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { faqSchema, graph, ORG_ID, webPageSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const DESC = `Contact House Affair in Palam Vihar, Sector 2, Gurugram. Call or WhatsApp ${SITE.phone} or book a free, private real estate consultation online.`;

export const metadata: Metadata = {
  title: "Contact House Affair: Book a Free Property Consultation",
  description: DESC,
  alternates: { canonical: "/contact/" },
  openGraph: { url: "/contact/", title: "Contact House Affair", description: DESC },
};

const FAQS = [
  { q: "How do you keep client information confidential?", a: "We handle every enquiry on a need-to-know basis, share client details with no one without consent and can sign NDAs for sensitive transactions. Viewings for private sales are screened and scheduled." },
  { q: "Which areas do you serve?", a: "We focus on Palam Vihar and Sectors 1, 2, 21, 22, 23 and 23A of Gurugram. That focus is what lets us give specific, reliable advice." },
  { q: "How long does a consultation take?", a: "Initial consultations usually last 60 to 90 minutes. We reply to enquiries within 24 hours and can usually meet within two to three days; same-day meetings are sometimes possible." },
  { q: "How are you different from a typical property dealer?", a: "We act as long-term advisors rather than transactional agents, and because we also build, we can judge construction quality and redevelopment potential. We take on fewer clients so each gets personal attention." },
  { q: "Do you charge for consultations?", a: "The first consultation is free. Detailed valuation reports, feasibility studies and extended advisory services may carry a fee, always agreed in advance." },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={graph({ ...webPageSchema({ path: "/contact/", name: "Contact House Affair", description: DESC, type: "ContactPage" }), mainEntity: { "@id": ORG_ID } }, faqSchema(FAQS))} />
      <PageHero
        eyebrow="Ready to begin?"
        title="Begin your real estate journey with House Affair"
        text="Connect with our team for a confidential consultation. Call, WhatsApp, email or send the form below and we will respond within 24 hours."
        crumbs={[{ name: "Contact", href: "/contact/" }]}
      />

      <section className="py-16">
        <div className="container-x grid gap-5 md:grid-cols-3">
          {[
            { icon: PhoneIcon, t: "Call us", d: "Speak directly with a consultant.", v: SITE.phone, href: SITE.phoneHref },
            { icon: WhatsAppIcon, t: "WhatsApp", d: "Quick answers on WhatsApp.", v: "Chat on WhatsApp", href: SITE.whatsapp },
            { icon: MailIcon, t: "Email us", d: "Detailed replies within 24 hours.", v: SITE.email, href: `mailto:${SITE.email}` },
          ].map((c) => (
            <a key={c.t} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="card group p-7 transition hover:border-copper">
              <c.icon className="h-6 w-6 text-copper" />
              <h2 className="mt-5 text-lg font-semibold text-ink">{c.t}</h2>
              <p className="mt-1 text-sm text-ink-soft">{c.d}</p>
              <p className="mt-4 break-all font-medium text-copper-dark group-hover:underline">{c.v}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="pb-20">
        <div className="container-x grid items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionHeading title="Schedule your private consultation" text="Share your requirements and we will connect you with the right specialist." />
            <div className="mt-8"><ContactForm /></div>
          </div>
          <aside className="space-y-6 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-2xl border border-line">
              <iframe title="House Affair office location in Palam Vihar, Gurugram" src={SITE.mapEmbed} className="h-72 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="card space-y-5 p-7">
              <h2 className="font-serif text-2xl font-medium text-ink">Visit our office</h2>
              <p className="flex items-start gap-3 text-sm text-ink-soft"><PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-copper" /><span>{SITE.address.street}<br />Gurugram, Haryana {SITE.address.postalCode}, India</span></p>
              <p className="flex items-start gap-3 text-sm text-ink-soft"><ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-copper" /><span>{SITE.hours}<br />Evening and weekend appointments on request</span></p>
              <div className="border-t border-line pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">Nearby landmarks</p>
                <ul className="mt-3 space-y-1.5 text-sm text-ink-soft">
                  <li>Near Palam Vihar Club and Vyapar Kendra</li>
                  <li>About 5 minutes from NH-48</li>
                  <li>Around 30 minutes from IGI Airport</li>
                </ul>
              </div>
              <a href={SITE.mapLink} target="_blank" rel="noopener" className="btn-ghost w-full">Open in Google Maps</a>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <SectionHeading eyebrow="FAQ" title="About working with us" />
          <FaqList faqs={FAQS} />
        </div>
      </section>
    </>
  );
}
