"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Detiene las animaciones CSS y SVG de una sección mientras no se ve. */
export default function Pausa({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      el.classList.toggle("nv-fuera", !e.isIntersecting);
      el.querySelectorAll("svg").forEach((s) => {
        if (e.isIntersecting) s.unpauseAnimations?.(); else s.pauseAnimations?.();
      });
    }, { rootMargin: "120px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref}>{children}</div>;
}
