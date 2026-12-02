import { AREAS, SITE } from "./site";

export const abs = (p: string) => (p.startsWith("http") ? p : `${SITE.url}${p}`);

export const ORG_ID = `${SITE.url}/#organization`;
export const WEBSITE_ID = `${SITE.url}/#website`;

/** RealEstateAgent is a LocalBusiness subtype: gives Google and AI engines name, address, phone, area and hours. */
export function organizationSchema() {
  return {
    "@type": ["RealEstateAgent", "HomeAndConstructionBusiness"],
    "@id": ORG_ID,
    name: SITE.name,
    legalName: SITE.legalName,
    url: `${SITE.url}/`,
    logo: abs("/images/House-Affair-Logo.png"),
    image: abs("/images/home_hero_section.webp"),
    description: SITE.description,
    slogan: "Trust. Quality. Distinction.",
    foundingDate: String(SITE.foundingYear),
    telephone: "+91-9999102030",
    email: SITE.email,
    priceRange: "₹₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postalCode,
      addressCountry: SITE.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapLink,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "12:00",
        closes: "17:00",
      },
    ],
    areaServed: [
      ...AREAS.map((a) => ({ "@type": "Place", name: `${a.name}${a.id === "palam-vihar" ? ", Gurugram" : ""}`, url: abs(`/areas/${a.slug}/`) })),
      { "@type": "City", name: "Gurugram" },
    ],
    knowsAbout: [
      "Builder floors in Gurugram",
      "Palam Vihar real estate",
      "Residential construction",
      "Plot collaboration and joint development",
      "Property valuation",
      "Buying and selling property in Gurugram",
      "Interior design",
    ],
    sameAs: Object.values(SITE.social),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9999102030",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE.url}/`,
    name: SITE.name,
    description: SITE.tagline,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.href),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function webPageSchema(opts: { path: string; name: string; description: string; type?: string }) {
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${abs(opts.path)}#webpage`,
    url: abs(opts.path),
    name: opts.name,
    description: opts.description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    inLanguage: "en-IN",
    speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "[data-speakable]"] },
  };
}

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
