"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  children: React.ReactNode;
  as?: "div" | "section" | "li" | "article" | "figure" | "span";
  variant?: "up" | "fade" | "left" | "right" | "scale";
  delay?: number;
  className?: string;
};

/** Fades/slides children in when scrolled into view. Content is always in the HTML. */
export default function Reveal({ children, as: Tag = "div", variant = "up", delay = 0, className }: Props) {
  const ref = useRef<HTMLElement>(null);
  // Visibility lives in React state (not a classList mutation) so re-renders never undo it.
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [visible]);
  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-reveal={variant === "up" ? "" : variant}
      className={[className, visible ? "is-visible" : ""].filter(Boolean).join(" ") || undefined}
      style={delay ? ({ "--d": `${delay}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
