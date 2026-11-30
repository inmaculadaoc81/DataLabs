"use client";

import type { PointerEvent, ReactNode } from "react";
import { Reveal } from "@/components/anim/Reveal";

/** Tarjeta de bento: aparece al entrar y su borde se enciende donde está el cursor. */
export default function Tarjeta({ children, area, delay = 0, roja = false }: { children: ReactNode; area?: string; delay?: number; roja?: boolean }) {
  function seguir(e: PointerEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  }
  return (
    <Reveal delay={delay} y={34} className={`h-full ${area ? `nv-area-${area}` : ""}`}>
      <div onPointerMove={seguir} className={`nv-tarjeta h-full ${roja ? "nv-roja" : ""}`}>{children}</div>
    </Reveal>
  );
}
