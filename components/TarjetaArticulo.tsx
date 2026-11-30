/* eslint-disable @next/next/no-img-element -- imágenes de la API del blog */
import Link from "next/link";
import { fechaLarga, type Articulo } from "@/lib/blog";

export default function TarjetaArticulo({ a }: { a: Articulo }) {
  return (
    <article className="nv-tarjeta">
      <Link href={`/blog/${a.slug}`} className="flex h-full flex-col">
        {a.image && <img src={a.image} alt={a.imageAlt || a.title} loading="lazy" className="h-48 w-full object-cover" />}
        <div className="flex flex-1 flex-col p-6">
          <span className="text-[11.5px] tracking-[0.1em] text-[#c4210f] uppercase">{a.category}</span>
          <h2 className="mt-2 text-[19px] leading-snug font-semibold text-[#2b1e1d]">{a.title}</h2>
          <p className="!mt-2">{a.description}</p>
          <span className="mt-auto pt-4 text-[12.5px] text-[#9a8280]">{fechaLarga(a.date)}{a.readingMinutes ? ` · ${Number(a.readingMinutes)} min` : ""} · Leer →</span>
        </div>
      </Link>
    </article>
  );
}
