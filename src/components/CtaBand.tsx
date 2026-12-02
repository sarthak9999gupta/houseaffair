import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";

export default function CtaBand({
  title = "Ready to begin your property journey?",
  text = "Book a private, complimentary consultation with House Affair. Buying, selling, building or just weighing your options, we will give you a straight answer.",
}: { title?: string; text?: string }) {
  return (
    <section className="grain relative isolate overflow-hidden bg-night py-20 text-white">
      <Image src="/images/v2/gallery-facade-night.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover opacity-20" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-night via-night/90 to-night/60" />
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="eyebrow text-copper-light">Private consultation</p>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight sm:text-4xl">{title}</h2>
          <p className="mt-4 max-w-2xl text-white/70">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <Link href="/contact/" className="btn-copper">Schedule consultation</Link>
          <a href={SITE.phoneHref} className="btn-light"><PhoneIcon className="h-4 w-4" />{SITE.phone}</a>
          <a href={SITE.whatsapp} className="btn-light" target="_blank" rel="noopener"><WhatsAppIcon className="h-4 w-4" />WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
