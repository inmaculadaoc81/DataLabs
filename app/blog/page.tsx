import type { Metadata } from "next";
import TarjetaArticulo from "@/components/TarjetaArticulo";
import { listaArticulos, type Articulo } from "@/lib/blog";

export const revalidate = 600;

export const metadata: Metadata = {
  title: "Blog de automatización y datos para empresas | DataLabs",
  description: "Guías claras sobre automatización y datos en la empresa: limpieza y validación, duplicados, integración entre sistemas, migraciones e informes. DataLabs, Madrid y toda España.",
  alternates: { canonical: "/blog" },
};

export default async function Blog() {
  let articulos: Articulo[] = [];
  try { articulos = await listaArticulos(); } catch (e) {
    // Al compilar se tolera; en marcha se lanza para que Vercel siga sirviendo la copia anterior.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw e;
  }
  return (
    <main className="nv-blog">
      <div className="nv-encabezado">
        <h1 className="nv-h2">Datos ordenados, sistemas conectados <span>y menos trabajo manual.</span></h1>
        <p>Guías para automatizar el trabajo y los datos de tu empresa.</p>
      </div>
      {articulos.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{articulos.map((a) => <TarjetaArticulo key={a.slug} a={a} />)}</div>
      ) : (
        <p className="text-center text-[#7c6664]">Estamos preparando las guías. Vuelve en unos minutos.</p>
      )}
    </main>
  );
}
