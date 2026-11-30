"use client";
// La esfera de la portada. Para que sea ligera, lo que no se mueve y el arco incandescente (lo caro, con desenfoque)
// se dibujan UNA vez en lienzos aparte; en cada imagen solo se pegan y se giran.
import { useCallback, useRef } from "react";
import { useLienzo } from "./useLienzo";

const TAU = Math.PI * 2;
const azar = (i: number) => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };

type C = CanvasRenderingContext2D;
interface Capas { clave: string; fondo: HTMLCanvasElement; rojo: HTMLCanvasElement; blanco: HTMLCanvasElement; caja: [number, number, number, number] }

/** En pantallas apaisadas la esfera es más alta que la portada (no se ven ni la parte de arriba ni la de abajo); en vertical se recorta por los lados. */
const medidas = (w: number, h: number) => ({ cx: w / 2, cy: h * 0.5, R: w >= h * 1.15 ? Math.min(h * 0.615, w * 0.46) : w * 0.74 });

function lienzo(w: number, h: number, d: number): [HTMLCanvasElement, C] {
  const el = document.createElement("canvas");
  el.width = Math.max(1, Math.round(w * d)); el.height = Math.max(1, Math.round(h * d));
  const c = el.getContext("2d") as C;
  c.setTransform(d, 0, 0, d, 0, 0);
  return [el, c];
}

function preparar(w: number, h: number, d: number, cx: number, cy: number, R: number): Capas {
  const [fondo, c] = lienzo(w, h, d);
  const arco = (r: number, a: number, b: number) => { c.beginPath(); c.arc(cx, cy, r, a, b); c.stroke(); };

  let g = c.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 2.3);
  g.addColorStop(0, "rgba(255,110,70,.34)"); g.addColorStop(0.3, "rgba(255,70,40,.10)"); g.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = g; c.fillRect(0, 0, w, h);

  c.lineWidth = 1;
  [1.1, 1.3].forEach((k, i) => { c.strokeStyle = `rgba(255,215,205,${0.2 - i * 0.07})`; arco(R * k, 0, TAU); });

  const V = R * 1.16;
  c.strokeStyle = "rgba(255,220,212,.2)";
  c.beginPath(); c.moveTo(cx, cy - V); c.lineTo(cx + V * 1.25, cy + V * 0.05); c.lineTo(cx, cy + V * 1.12); c.lineTo(cx - V * 1.25, cy + V * 0.05); c.closePath();
  c.moveTo(0, cy); c.lineTo(cx - R, cy); c.moveTo(cx + R, cy); c.lineTo(w, cy); c.stroke();
  c.fillStyle = "rgba(255,225,215,.95)";
  ([[-1.1, 0], [1.1, 0]] as const).forEach(([x, y]) => { c.beginPath(); c.arc(cx + x * R, cy + y * R, 2.4, 0, TAU); c.fill(); });

  g = c.createRadialGradient(cx, cy, R * 0.1, cx, cy, R);
  g.addColorStop(0, "#4a070a"); g.addColorStop(0.6, "#62090b"); g.addColorStop(0.88, "#97150f"); g.addColorStop(1, "#ee3720");
  c.fillStyle = g; c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.fill();
  c.shadowColor = "rgba(255,90,55,.95)"; c.shadowBlur = Math.min(90, R * 0.14);
  c.strokeStyle = "rgba(255,125,96,.95)"; c.lineWidth = Math.min(6, R * 0.01); arco(R, 0, TAU);
  c.shadowBlur = 0;

  // Arco incandescente centrado en el ángulo 0, en dos temperaturas. Solo se guarda el rectángulo que ocupa y a menor
  // densidad (es un resplandor): así girar una esfera tan grande sigue siendo barato.
  const margen = R * 0.26;
  const caja: [number, number, number, number] = [R * 0.28 - margen, -R * 0.96 - margen, R * 0.72 + margen * 2, R * 1.92 + margen * 2];
  const pintarArco = (calor: number) => {
    const [el, s] = lienzo(caja[2], caja[3], d * 0.55);
    s.translate(-caja[0], -caja[1]);
    s.lineCap = "round"; s.globalCompositeOperation = "lighter";
    s.shadowColor = "rgba(255,60,35,.95)";
    const capas = 16;
    for (let i = 0; i < capas; i++) {
      const k = i / (capas - 1), largo = 2.4 * (1 - k * 0.82);
      s.shadowBlur = Math.min(60, R * (0.06 + k * 0.05));
      s.strokeStyle = `rgba(255,${Math.round(55 + k * (95 + calor * 105))},${Math.round(30 + k * (60 + calor * 145))},${0.085 + k * 0.055})`;
      s.lineWidth = R * (0.008 + Math.sin(k * Math.PI * 0.5) * 0.017);
      s.beginPath(); s.arc(0, 0, R - s.lineWidth * 0.25, -largo / 2, largo / 2); s.stroke();
    }
    s.shadowBlur = 0;
    const brillo = s.createRadialGradient(R * 0.97, 0, 0, R * 0.97, 0, R * 0.34);
    brillo.addColorStop(0, `rgba(255,${160 + calor * 75},${135 + calor * 90},${0.16 + calor * 0.22})`); brillo.addColorStop(1, "rgba(0,0,0,0)");
    s.fillStyle = brillo; s.fillRect(caja[0], caja[1], caja[2], caja[3]);
    return el;
  };

  return { clave: `${w}x${h}x${d}`, fondo, rojo: pintarArco(0), blanco: pintarArco(1), caja };
}

export default function Orbe({ className }: { className?: string }) {
  const cache = useRef<Capas | null>(null);
  const dibujar = useCallback((c: C, w: number, h: number, t: number, d: number) => {
    const { cx, cy, R } = medidas(w, h);
    if (cache.current?.clave !== `${w}x${h}x${d}`) cache.current = preparar(w, h, d, cx, cy, R);
    const { fondo, rojo, blanco, caja } = cache.current;
    const giro = t * 0.9;
    const calor = 0.5 + 0.5 * Math.sin(t * 0.75);

    c.drawImage(fondo, 0, 0, w, h);

    // destellos que recorren los anillos
    c.lineWidth = 1.2;
    [1.1, 1.3].forEach((k, i) => {
      const a = t * (0.14 - i * 0.2) + i * 2;
      c.strokeStyle = `rgba(255,235,228,${0.4 - i * 0.09})`;
      c.beginPath(); c.arc(cx, cy, R * k, a, a + 1.1); c.stroke();
    });

    // corona de marcas que gira (agrupada en tres intensidades)
    c.lineWidth = 2.2; c.lineCap = "round";
    const grupos: number[][] = [[], [], []];
    for (let i = 0; i < 150; i++) {
      const a = (i / 150) * TAU + t * 0.07;
      grupos[Math.min(2, Math.floor(Math.pow(Math.max(0, Math.cos(a - giro * 0.8 + 0.6)), 2) * 3))].push(a);
    }
    grupos.forEach((lista, n) => {
      c.strokeStyle = `rgba(255,200,188,${0.1 + n * 0.2})`;
      c.beginPath();
      for (const a of lista) { c.moveTo(cx + Math.cos(a) * R * 1.045, cy + Math.sin(a) * R * 1.045); c.lineTo(cx + Math.cos(a) * R * 1.07, cy + Math.sin(a) * R * 1.07); }
      c.stroke();
    });

    // luz interior y sombras en aspas
    c.save(); c.beginPath(); c.arc(cx, cy, R, 0, TAU); c.clip();
    const lx = cx + Math.cos(giro) * R * 0.97, ly = cy + Math.sin(giro) * R * 0.97;
    const g = c.createRadialGradient(lx, ly, 0, lx, ly, R * 0.7);
    g.addColorStop(0, `rgba(255,${130 + calor * 85},${95 + calor * 90},${0.36 + calor * 0.18})`); g.addColorStop(1, "rgba(255,60,30,0)");
    c.fillStyle = g; c.fillRect(cx - R, cy - R, R * 2, R * 2);
    c.restore();

    // arco incandescente ya dibujado: solo se gira
    c.save();
    c.globalCompositeOperation = "lighter";
    c.translate(cx, cy); c.rotate(giro);
    c.globalAlpha = 1 - calor * 0.7; c.drawImage(rojo, ...caja);
    c.globalAlpha = calor; c.drawImage(blanco, ...caja);
    c.restore();

    // chispas
    c.fillStyle = "rgba(255,220,200,.65)";
    c.beginPath();
    for (let i = 0; i < 36; i++) {
      const vida = (t * (0.25 + azar(i) * 0.35) + azar(i + 9)) % 1;
      const a = giro - 0.9 + azar(i + 3) * 1.6 - vida * 0.5;
      const r = R * (1.0 + vida * (0.02 + azar(i + 5) * 0.08));
      const s = (1 - vida) * 2;
      c.rect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, s, s);
    }
    c.fill();
  }, []);
  const ref = useLienzo(dibujar);
  return <canvas ref={ref} className={className} aria-hidden />;
}
