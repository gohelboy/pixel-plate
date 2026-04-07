"use client";

import { useEffect, useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const REVEAL_FALLBACK_MS = 2500;

export function AnimatedSection({ children, delay = 0, className = "" }) {
  const [ref, isVisible] = useIntersectionObserver();
  const [fallbackVisible, setFallbackVisible] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(
      () => setFallbackVisible(true),
      REVEAL_FALLBACK_MS,
    );
    return () => window.clearTimeout(id);
  }, []);

  const visible = isVisible || fallbackVisible;

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 cubic-bezier(0.22, 1, 0.36, 1) ${
        visible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-12 scale-95"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
