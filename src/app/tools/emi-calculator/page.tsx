import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import FaqList from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import EmiCalculator from "@/components/tools/EmiCalculator";
import { abs, faqSchema, graph, ORG_ID, webPageSchema } from "@/lib/schema";

const DESC = "Home loan EMI calculator for builder floors in Palam Vihar and Gurugram. See monthly EMI, total interest and loan balance by year. Free tool by House Affair.";
const FAQS = [
  { q: "How is home loan EMI calculated?", a: "EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan amount, r is the monthly interest rate (annual rate ÷ 12 ÷ 100) and n is the number of monthly instalments." },
  { q: "How much down payment do I need for a builder floor in Gurugram?", a: "For homes above ₹75 lakh, banks generally lend up to about 75% of the property value, so plan for at least 25% down payment plus stamp duty, registration and interiors, which banks do not usually fund." },
  { q: "Do banks give loans on builder floors?", a: "Yes, on floors with clear title, a sanctioned building plan and the documents the lender asks for, such as an occupation certificate where applicable. House Affair checks these before you commit." },
  { q: "Should I choose a longer tenure for a lower EMI?", a: "A longer tenure lowers the EMI but raises total interest substantially. Many buyers take a longer tenure for flexibility and prepay when they can." },
];

export const metadata: Metadata = {
  title: "Home Loan EMI Calculator for Gurugram Builder Floors",
  description: DESC,
  alternates: { canonical: "/tools/emi-calculator/" },
  openGraph: { url: "/tools/emi-calculator/", title: "Home loan EMI calculator", description: DESC },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={graph(
          webPageSchema({ path: "/tools/emi-calculator/", name: "Home loan EMI calculator", description: DESC }),
          { "@type": "WebApplication", name: "Home loan EMI calculator", url: abs("/tools/emi-calculator/"), applicationCategory: "FinanceApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, provider: { "@id": ORG_ID } },
          faqSchema(FAQS),
        )}
      />
      <PageHero eyebrow="Free tool" title="Home loan EMI calculator" text="See what a builder floor in Palam Vihar or nearby sectors costs each month: EMI, total interest and how your balance falls over the tenure." crumbs={[{ name: "Tools", href: "/tools/" }, { name: "EMI calculator", href: "/tools/emi-calculator/" }]} />
      <section className="py-16 sm:py-20">
        <div className="container-x"><EmiCalculator /></div>
      </section>
      <section className="bg-cream py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <SectionHeading eyebrow="Before you apply" title="EMI is only part of the budget" />
            <p className="mt-6 text-ink-soft">Add stamp duty, registration, brokerage if any, interiors and a buffer for moving costs. Use our <Link href="/tools/stamp-duty-calculator/" className="underline">stamp duty calculator</Link> and read the <Link href="/insights/sector-1-gurugram-home-loan/" className="underline">home loan guide for builder floors</Link>.</p>
          </div>
          <FaqList faqs={FAQS} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
