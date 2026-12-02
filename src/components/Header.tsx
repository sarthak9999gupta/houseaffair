"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { PhoneIcon } from "./Icons";

export default function Header() {
  const pathname = usePathname();
  // Menu is "open for this path": navigating anywhere closes it without an effect.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  return (
    <header className={`sticky top-0 z-50 border-b bg-white/90 backdrop-blur transition-colors ${scrolled ? "border-line" : "border-transparent"}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-ink focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="container-x flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link href="/" className="flex items-center gap-2.5" aria-label="House Affair home">
          <Image src="/images/House-Affair-Logo.png" alt="" width={39} height={35} priority />
          <span className="font-serif text-lg font-semibold tracking-[0.12em] text-ink sm:text-xl">HOUSE AFFAIR</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex xl:gap-7">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`text-sm font-medium transition-colors hover:text-copper-dark ${isActive(n.href) ? "text-copper-dark" : "text-ink-soft"}`}
            >
              <span className="link-underline pb-0.5">{n.label}</span>
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={SITE.phoneHref} className="hidden items-center gap-2 text-sm font-medium text-ink-soft hover:text-ink xl:flex">
            <PhoneIcon className="h-4 w-4 text-copper" />
            {SITE.phone}
          </a>
          <Link href="/contact/" className="btn-primary !px-5 !py-2.5">Book consultation</Link>
        </div>

        <button
          type="button"
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-white lg:hidden">
          <div className="container-x flex flex-col py-4">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className={`py-3 text-base font-medium ${isActive(n.href) ? "text-copper-dark" : "text-ink"}`}>
                {n.label}
              </Link>
            ))}
            <div className="mt-3 flex flex-col gap-3 border-t border-line pt-4">
              <a href={SITE.phoneHref} className="btn-ghost"><PhoneIcon className="h-4 w-4" />{SITE.phone}</a>
              <Link href="/contact/" className="btn-primary">Book consultation</Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
