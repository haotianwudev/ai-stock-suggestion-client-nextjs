"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Mounts `children` only once the placeholder scrolls near the viewport. Use it
 * for below-the-fold sections that call the backend or pull in a big chunk
 * (article comments): crawlers and readers who leave early never trigger them,
 * which keeps Vercel requests and GraphQL/database calls down.
 */
export function LoadWhenVisible({
  children,
  // Small margin on purpose: gated articles are short for signed-out readers,
  // and a large margin would load comments on page load anyway.
  rootMargin = "200px",
  minHeight = 160,
}: {
  children: ReactNode;
  rootMargin?: string;
  minHeight?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  if (visible) return <>{children}</>;
  return <div ref={ref} style={{ minHeight }} aria-hidden />;
}
