export default function SectionHeading({ eyebrow, title, text, center = false, id }: { eyebrow?: string; title: string; text?: string; center?: boolean; id?: string }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="h-display mt-3 text-3xl leading-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg leading-relaxed text-ink-soft">{text}</p>}
    </div>
  );
}
