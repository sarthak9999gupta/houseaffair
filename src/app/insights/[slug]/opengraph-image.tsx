import { getAllInsights, getInsight } from "@/lib/insights";
import { OG_SIZE, ogCard } from "@/lib/og";
import { areaById } from "@/lib/site";

export const alt = "House Affair Insights";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  const all = getAllInsights();
  return all.length ? all.map((p) => ({ slug: p.slug })) : [{ slug: "__none__" }];
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getInsight((await params).slug);
  const area = post ? areaById(post.area) : undefined;
  return ogCard({ eyebrow: post ? `${area?.short ?? ""} · ${post.category}` : "Insights", title: post?.title ?? "House Affair Insights" });
}
