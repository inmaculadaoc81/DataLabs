"use client";
// Figuras de puntos de luz (cubo, esfera y oleaje). Cada nivel de brillo se dibuja una vez y luego se pega: cuesta muy poco.
import { useCallback, useRef } from "react";
import { useLienzo } from "./useLienzo";

const TAU = Math.PI * 2;
const NIVELES = 14, LADO = 32;
export type Forma = "cubo" | "esfera" | "onda";

function puntos(): HTMLCanvasElement[] {
  return Array.from({ length: NIVELES }, (_, n) => {
    const v = Math.max(0.05, (n + 1) / NIVELES);
    const el = document.createElement("canvas");
    el.width = el.height = LADO;
    const c = el.getContext("2d") as CanvasRenderingContext2D;
    if (v > 0.55) {
      c.fillStyle = `rgba(255,90,60,${(v - 0.55) * 0.5})`;
      c.beginPath(); c.arc(16, 16, 15, 0, TAU); c.fill();
    }
    c.fillStyle = `rgba(255,${Math.round(60 + v ** 3 * 190)},${Math.round(42 + v ** 4 * 190)},${0.25 + v * 0.75})`;
    c.beginPath(); c.arc(16, 16, 5 * (0.6 + v * 0.65), 0, TAU); c.fill();
    return el;
  });
}

/** Puntos de cada figura, en un espacio de -1 a 1. */
function nube(forma: Forma): [number, number, number][] {
  const p: [number, number, number][] = [];
  if (forma === "cubo") {
    const N = 9, borde = (v: number) => v === 0 || v === N - 1;
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (let k = 0; k < N; k++) {
      if (j === 0 || borde(i) || borde(k)) p.push([(i / (N - 1)) * 2 - 1, (j / (N - 1)) * 2 - 1, (k / (N - 1)) * 2 - 1]);
    }
  } else if (forma === "esfera") {
    const N = 280, oro = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y);
      p.push([Math.cos(oro * i) * r * 1.2, y * 1.2, Math.sin(oro * i) * r * 1.2]);
    }
  } else {
    for (let i = 0; i < 26; i++) for (let k = 0; k < 10; k++) p.push([(i / 25) * 3.4 - 1.7, 0, (k / 9) * 1.9 - 0.95]);
  }
  return p;
}

export function Luces({ forma = "cubo", className }: { forma?: Forma; className?: string }) {
  const datos = useRef<{ sprites: HTMLCanvasElement[]; p: [number, number, number][] } | null>(null);
  const dibujar = useCallback((c: CanvasRenderingContext2D, w: number, h: number, t: number) => {
    datos.current ??= { sprites: puntos(), p: nube(forma) };
    const { sprites, p } = datos.current;
    const escala = forma === "onda" ? Math.min(w * 0.27, h * 0.62) : Math.min(w, h) * (forma === "cubo" ? 0.27 : 0.33);
    const ay = forma === "onda" ? -0.42 + Math.sin(t * 0.25) * 0.12 : t * 0.42;
    const ax = forma === "onda" ? -0.62 : -0.58;
    const ca = Math.cos(ay), sa = Math.sin(ay), cb = Math.cos(ax), sb = Math.sin(ax);
    const tam = escala * (forma === "onda" ? 0.17 : 0.18);
    for (const [x, base, z] of p) {
      const y = forma === "onda" ? Math.sin(x * 2.6 + z * 1.5 - t * 1.7) * 0.24 : base;
      const x1 = x * ca + z * sa, z1 = -x * sa + z * ca;
      const y2 = y * cb - z1 * sb, z2 = y * sb + z1 * cb;
      const fase = forma === "onda" ? y * 5 + x : x * 1.7 + y * 1.1 + z * 1.4 - t * 2.3;
      const luz = (0.5 + 0.5 * Math.sin(fase)) ** 4;
      const brillo = 0.18 + ((1.7 - z2) / 3.4) * (0.42 + luz * 0.95);
      const s = sprites[Math.min(NIVELES - 1, Math.max(0, Math.floor(brillo * NIVELES)))];
      c.drawImage(s, w / 2 + x1 * escala * (1 - z2 * 0.1) - tam / 2, h / 2 + y2 * escala * (1 - z2 * 0.1) - tam / 2, tam, tam);
    }
  }, [forma]);
  // son puntos suaves: con menos imágenes por segundo y menos densidad se ven igual y cuestan bastante menos
  const ref = useLienzo(dibujar, { fps: 22, densidad: 1 });
  return <canvas ref={ref} className={className} aria-hidden />;
}
