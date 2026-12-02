import { OG_SIZE, ogCard } from "@/lib/og";
import { AREAS, areaBySlug } from "@/lib/site";

export const alt = "House Affair area guide";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return AREAS.map((a) => ({ area: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ area: string }> }) {
  const a = areaBySlug((await params).area);
  return ogCard({ eyebrow: "Area guide", title: a ? a.headline : "Area guide" });
}
