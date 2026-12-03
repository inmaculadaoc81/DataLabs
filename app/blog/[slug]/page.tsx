/* eslint-disable @next/next/no-img-element -- imágenes de la API del blog */
import type { Metadata } from "next";
import { tituloSeo, descripcionSeo } from "@/lib/seo-meta";
import Link from "next/link";
import { notFound } from "next/navigation";
import TarjetaArticulo from "@/components/TarjetaArticulo";
import { aHtml, articulo, fechaLarga, listaSegura } from "@/lib/blog";
import { SITE_URL, WA } from "@/lib/site";

export const revalidate = 600;
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await listaSegura()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = await articulo((await params).slug);
  if (!a) return { title: "Artículo no encontrado | DataLabs", robots: { index: false, follow: true } };
  return {
    title: tituloSeo(a.title, "DataLabs"), description: descripcionSeo(a.description || a.title), alternates: { canonical: `/blog/${a.slug}` },
    openGraph: { title: a.title, description: a.description, url: `/blog/${a.slug}`, type: "article", images: a.image ? [a.image] : ["/og-compartir.png"] },
  };
}

export default async function Pagina({ params }: { params: Promise<{ slug: string }> }) {
  const a = await articulo((await params).slug);
  if (!a) notFound();
  const relacionados = (await listaSegura()).filter((x) => x.slug !== a.slug).slice(0, 3);
  const url = `${SITE_URL}/blog/${a.slug}`;
  const ficha = {
    "@context": "https://schema.org", "@type": "BlogPosting", headline: a.title, description: a.description, datePublished: String(a.date).slice(0, 10),
    dateModified: String(a.updated || a.date).slice(0, 10), inLanguage: "es", mainEntityOfPage: url, ...(a.image ? { image: a.image } : {}),
    author: { "@type": "Organization", name: "DataLabs", url: SITE_URL }, publisher: { "@type": "Organization", name: "DataLabs", url: SITE_URL },
  };
  return (
    <main className="nv-blog">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ficha).replace(/</g, "\\u003c") }} />
      <article className="mx-auto max-w-[800px]">
        <nav aria-label="Migas de pan" className="text-[13px] text-[#9a8280]"><Link href="/">Inicio</Link> › <Link href="/blog">Blog</Link></nav>
        <p className="mt-5 text-[12px] tracking-[0.1em] text-[#c4210f] uppercase">{a.category}</p>
        <h1 className="mt-2 text-[clamp(28px,4vw,44px)] leading-tight font-semibold tracking-tight">{a.title}</h1>
        <p className="mt-3 text-[13.5px] text-[#9a8280]">Publicado el {fechaLarga(a.date)}{a.readingMinutes ? ` · ${Number(a.readingMinutes)} min de lectura` : ""} · DataLabs</p>
        {a.image && <img src={a.image} alt={a.imageAlt || a.title} className="mt-6 w-full rounded-2xl" />}
        {a.imageCredit && <p className="mt-2 text-[12px] text-[#9a8280]">Foto: {a.imageCredit}</p>}
        <div className="nv-articulo" dangerouslySetInnerHTML={{ __html: aHtml(a.body || "") }} />
        <aside className="nv-franja mt-12 p-8 md:p-10">
          <h2>¿Qué proceso necesitas automatizar?</h2>
          <p>Cuéntanos qué sistemas usáis y qué se repite. En una llamada gratuita de 30 minutos lo estudiamos contigo.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/#agendar" className="nv-franja-boton">Agendar llamada</Link>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="nv-franja-boton">WhatsApp</a>
          </div>
        </aside>
      </article>
      {relacionados.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-center text-[24px] font-semibold">Sigue leyendo</h2>
          <div className="grid gap-5 md:grid-cols-3">{relacionados.map((x) => <TarjetaArticulo key={x.slug} a={x} />)}</div>
        </section>
      )}
    </main>
  );
}
