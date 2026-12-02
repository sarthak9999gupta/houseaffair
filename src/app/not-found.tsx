import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow">404</p>
      <h1 className="h-display mt-4 text-4xl sm:text-5xl">This page has moved or doesn&apos;t exist</h1>
      <p className="mt-4 max-w-xl text-lg text-ink-soft">Try one of these instead, or get in touch and we will point you in the right direction.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">Home</Link>
        <Link href="/areas/" className="btn-ghost">Area guides</Link>
        <Link href="/insights/" className="btn-ghost">Insights</Link>
        <Link href="/contact/" className="btn-ghost">Contact</Link>
      </div>
    </section>
  );
}
