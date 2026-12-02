import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import StampDutyCalculator from "@/components/tools/StampDutyCalculator";
import { abs, faqSchema, graph, ORG_ID, webPageSchema } from "@/lib/schema";

const DESC = "Calculate stamp duty and registration charges for property in Gurugram: about 7% for men, 5% for women and 6% joint. Free calculator by House Affair.";
const FAQS = [
  { q: "What is the stamp duty in Gurugram in 2026?", a: "In urban Gurugram, stamp duty is about 7% for men, 5% for women and 6% for joint ownership by a man and a woman, charged on the higher of the deal price and the circle value. A separate slab-based registration fee applies. Verify current rates on the Haryana revenue department portal before registering." },
  { q: "Is stamp duty charged on the circle rate or the actual price?", a: "On whichever is higher. If you agree a price below the circle value, stamp duty is still charged on the circle value, and the gap can have income tax consequences for both buyer and seller." },
  { q: "How much can I save by registering in a woman's name?", a: "Registering solely in a woman's name brings the rate down to about 5%, compared with 7% for a man. On a ₹2.5 crore home, that difference is about ₹5 lakh. Consider ownership and loan implications before deciding." },
  { q: "Do I pay stamp duty on each builder floor separately?", a: "Yes. Builder floors are registered floor-wise with a proportionate share of land, so each floor's sale deed carries its own stamp duty and registration fee." },
  { q: "Is 1% TDS an extra cost?", a: "No. When the price is ₹50 lakh or more, the buyer generally deducts 1% TDS from the payment to a resident seller and deposits it with the tax department. Different rules apply when the seller is an NRI." },
];

export const metadata: Metadata = {
  title: "Stamp Duty Calculator Gurugram (2026): Haryana Rates for Men, Women & Joint",
  description: DESC,
  alternates: { canonical: "/tools/stamp-duty-calculator/" },
  openGraph: { url: "/tools/stamp-duty-calculator/", title: "Gurugram stamp duty calculator", description: DESC },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/tools/stamp-duty-calculator/", name: "Gurugram stamp duty calculator", description: DESC }),
          { "@type": "WebApplication", name: "Gurugram stamp duty calculator", url: abs("/tools/stamp-duty-calculator/"), applicationCategory: "FinanceApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, provider: { "@id": ORG_ID } },
          faqSchema(FAQS),
        )}
      />
      <PageHero eyebrow="Free tool" title="Gurugram stamp duty calculator" text="In urban Gurugram, stamp duty is about 7% for men, 5% for women and 6% for joint ownership, charged on the higher of the deal price and the circle value, plus a registration fee." crumbs={[{ name: "Tools", href: "/tools/" }, { name: "Stamp duty calculator", href: "/tools/stamp-duty-calculator/" }]} />
      <section className="py-16 sm:py-20">
        <div className="container-x"><StampDutyCalculator /></div>
      </section>
      <section className="bg-cream py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading eyebrow="How it works" title="Three numbers decide your stamp duty" />
            <ol className="mt-8 space-y-5 text-ink-soft">
              <li><strong className="text-ink">1. Dutiable value.</strong> The higher of the agreed price and the government circle value for that property.</li>
              <li><strong className="text-ink">2. Rate.</strong> About 7% (man), 5% (woman) or 6% (joint) in urban Gurugram.</li>
              <li><strong className="text-ink">3. Registration fee.</strong> A separate slab-based fee for registering the sale deed.</li>
            </ol>
            <p className="mt-8 text-sm text-ink-soft">Read more: <Link href="/insights/sector-1-gurugram-stamp-duty/" className="underline">stamp duty explained</Link> and <Link href="/insights/sector-23-gurugram-circle-rate/" className="underline">how circle rates affect your deal</Link>.</p>
          </div>
          <FaqList faqs={FAQS} />
        </div>
      </section>
      <CtaBand title="Want your exact registration costs checked?" />
    </>
  );
}
