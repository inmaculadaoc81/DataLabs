"use client";

import { useEffect, useRef } from "react";

export type Dibujo = (c: CanvasRenderingContext2D, w: number, h: number, t: number, d: number) => void;

/** Lienzo animado ligero: densidad limitada, ~30 fps, detenido fuera de pantalla y respeta «reducir movimiento». */
export function useLienzo(dibujar: Dibujo, { fps = 32, densidad = 1.25 } = {}) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const lienzo = ref.current;
    const c = lienzo?.getContext("2d");
    if (!lienzo || !c) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, d = 1, id = 0, ultimo = 0, visible = true;
    const pintar = (ms: number) => {
      if (w < 2 || h < 2) return;
      c.clearRect(0, 0, w, h);
      dibujar(c, w, h, quieto ? 2.4 : ms / 1000, d);
    };
    const bucle = (ms: number) => {
      if (ms - ultimo >= 1000 / fps) { ultimo = ms; pintar(ms); }
      id = visible && !quieto ? requestAnimationFrame(bucle) : 0;
    };
    const medir = () => {
      d = Math.min(window.devicePixelRatio || 1, densidad);
      w = lienzo.clientWidth; h = lienzo.clientHeight;
      lienzo.width = Math.round(w * d); lienzo.height = Math.round(h * d);
      c.setTransform(d, 0, 0, d, 0, 0);
      pintar(performance.now());
    };
    const tam = new ResizeObserver(medir);
    tam.observe(lienzo);
    const vista = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !id && !quieto) id = requestAnimationFrame(bucle);
    });
    vista.observe(lienzo);
    id = requestAnimationFrame(bucle);
    return () => { cancelAnimationFrame(id); tam.disconnect(); vista.disconnect(); };
  }, [dibujar, fps, densidad]);
  return ref;
}
