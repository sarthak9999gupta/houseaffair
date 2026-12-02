import { PlusIcon } from "./Icons";

/** Native <details> accordion: answers stay in the HTML for crawlers and AI engines, no JS needed. */
export default function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((f, i) => (
        <details key={f.q} className="group py-5" open={i === 0}>
          <summary className="flex cursor-pointer items-start justify-between gap-6 text-left">
            <h3 className="text-base font-semibold text-ink sm:text-lg">{f.q}</h3>
            <span className="faq-icon mt-1 shrink-0 text-copper transition-transform"><PlusIcon /></span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
