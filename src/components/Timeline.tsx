import { TIMELINE } from "@/lib/site";
import Reveal from "./Reveal";

/** Horizontal (desktop) / vertical (mobile) infrastructure timeline with an animated rail. */
export default function Timeline({ dark = false }: { dark?: boolean }) {
  return (
    <Reveal variant="fade">
      <ol className="relative grid gap-8 md:grid-cols-5 md:gap-6">
        <svg aria-hidden="true" className="absolute left-0 top-[11px] hidden h-1 w-full md:block" preserveAspectRatio="none" viewBox="0 0 100 2">
          <path className="draw-path" style={{ "--len": 100 } as React.CSSProperties} d="M0 1 H100" stroke="#b9773d" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <span aria-hidden="true" className="absolute bottom-0 left-[11px] top-0 w-px bg-copper/50 md:hidden" />
        {TIMELINE.map((t, i) => (
          <Reveal as="li" key={t.title} delay={200 + i * 150} className="relative pl-10 md:pl-0 md:pt-10">
            <span className={`absolute left-0 top-0 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-copper ${dark ? "bg-night" : "bg-white"}`}>
              <span className="h-2 w-2 rounded-full bg-copper" />
            </span>
            <p className={`text-xs font-semibold uppercase tracking-wider ${dark ? "text-copper-light" : "text-copper-dark"}`}>{t.date}</p>
            <h3 className={`mt-2 font-serif text-lg leading-snug ${dark ? "text-white" : "text-ink"}`}>{t.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/65" : "text-ink-soft"}`}>{t.text}</p>
          </Reveal>
        ))}
      </ol>
    </Reveal>
  );
}
