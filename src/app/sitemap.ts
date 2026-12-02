import type { MetadataRoute } from "next";
import { getAllInsights } from "@/lib/insights";
import { abs } from "@/lib/schema";
import { AREAS, SERVICES } from "@/lib/site";

const UPDATED = "2026-12-02";

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (p: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly", lastModified = UPDATED) => ({
    url: abs(p),
    lastModified,
    changeFrequency,
    priority,
  });
  return [
    page("/", 1, "weekly"),
    page("/services/", 0.9),
    ...SERVICES.map((s) => page(`/services/${s.slug}/`, 0.9)),
    page("/areas/", 0.9),
    ...AREAS.map((a) => page(`/areas/${a.slug}/`, 0.9, "weekly")),
    page("/insights/", 0.8, "weekly"),
    ...getAllInsights().map((p) => page(`/insights/${p.slug}/`, 0.7, "monthly", p.updated)),
    page("/tools/", 0.7),
    page("/tools/stamp-duty-calculator/", 0.8),
    page("/tools/emi-calculator/", 0.7),
    page("/glossary/", 0.7),
    page("/about/", 0.6),
    page("/gallery/", 0.5),
    page("/contact/", 0.7),
    page("/privacy-policy/", 0.2, "yearly"),
  ];
}
