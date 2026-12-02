import Link from "next/link";
import type { Insight } from "@/lib/insights";
import { areaById } from "@/lib/site";

export default function InsightCard({ post, compact = false }: { post: Insight; compact?: boolean }) {
  const area = areaById(post.area);
  return (
    <article className="card group relative flex h-full flex-col p-6 transition hover:-translate-y-0.5 hover:border-copper/50 hover:shadow-[0_12px_40px_-20px_rgba(27,23,20,0.35)]">
      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider">
        <span className="rounded-full bg-sand px-2.5 py-1 text-copper-dark">{area?.short}</span>
        <span className="text-muted">{post.category}</span>
      </div>
      <h3 className={`mt-4 font-serif font-medium leading-snug text-ink ${compact ? "text-lg" : "text-xl"}`}>
        <Link href={`/insights/${post.slug}/`} className="after:absolute after:inset-0 focus:outline-none">
          <span className="relative">{post.title}</span>
        </Link>
      </h3>
      {!compact && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-soft">{post.description}</p>}
      <p className="mt-auto pt-5 text-xs text-muted">{post.readingMinutes} min read</p>
    </article>
  );
}
