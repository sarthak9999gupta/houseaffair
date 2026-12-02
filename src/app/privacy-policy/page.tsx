import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How House Affair collects, uses and protects the personal information you share through houseaffair.in.",
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" crumbs={[{ name: "Privacy policy", href: "/privacy-policy/" }]} />
      <section className="py-16">
        <div className="container-x prose-ha max-w-3xl">
          <p>This policy explains how House Affair (&ldquo;we&rdquo;, &ldquo;us&rdquo;) handles personal information shared through {SITE.url.replace("https://", "")}.</p>
          <h2>What we collect</h2>
          <p>When you submit an enquiry, we collect the details you enter: your name, phone number, email address (optional), the service and location you are interested in, your preferred contact method and your message. We also record the page the enquiry came from.</p>
          <h2>How we use it</h2>
          <p>We use your details only to respond to your enquiry and provide the consultation or service you asked for. We do not sell, rent or trade your information.</p>
          <h2>How it is delivered</h2>
          <p>Enquiry forms are delivered to our inbox by a third-party form-to-email service. That service processes the submission only to forward it to us. Our website is hosted on Vercel.</p>
          <h2>Confidentiality</h2>
          <p>Client information is handled on a need-to-know basis. For sensitive transactions we are happy to sign a non-disclosure agreement.</p>
          <h2>Your choices</h2>
          <p>You can ask us to update or delete your information at any time by emailing <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or calling {SITE.phone}.</p>
          <h2>Contact</h2>
          <p>House Affair, {SITE.address.street}, Gurugram, Haryana {SITE.address.postalCode}, India.</p>
        </div>
      </section>
    </>
  );
}
