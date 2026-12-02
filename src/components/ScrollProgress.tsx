"use client";

import { useEffect, useRef } from "react";

/** Thin copper reading-progress bar pinned under the header. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <div aria-hidden="true" ref={ref} className="fixed left-0 right-0 top-16 z-40 h-0.5 origin-left scale-x-0 bg-copper lg:top-20" />;
}
