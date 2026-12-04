import { Plus, MapPin, Clock, Phone, MessageCircle, Star } from "lucide-react";
import Reserva from "@/components/Reserva";
import { Reveal } from "@/components/anim/Reveal";
import Hero from "@/components/nova/Hero";
import Carrusel from "@/components/nova/Carrusel";
import Bento from "@/components/nova/Bento";
import Pasos from "@/components/nova/Pasos";
import Panel from "@/components/nova/Panel";
import Casos from "@/components/nova/Casos";
import Franja from "@/components/nova/Franja";
import Pausa from "@/components/nova/Pausa";
import EnVista from "@/components/nova/EnVista";
import { MAPA, RESENAS, WA } from "@/lib/site";

const FAQ = [
  { q: "¿Cuánto tarda en ponerse en marcha un flujo?", a: "Depende del proceso y de las herramientas que conecte. Un flujo sencillo puede estar listo en una o dos semanas; los procesos más amplios se planifican por fases." },
  { q: "¿Tengo que cambiar las herramientas que uso?", a: "No. Conectamos las que ya tenéis (correo, hojas de cálculo, CRM, formularios…) para que compartan la información sin copiar y pegar." },
  { q: "¿Qué tipo de tareas se pueden automatizar?", a: "Aprobaciones, avisos y recordatorios, captura de datos de formularios, generación de documentos y el paso de información entre aplicaciones." },
  { q: "¿Incluye soporte y mantenimiento?", a: "Sí. Revisamos que el flujo siga funcionando y lo ajustamos cuando cambian vuestras necesidades." },
  { q: "¿Cómo empiezo?", a: "Agenda una cita gratuita o escríbenos por WhatsApp: nos cuentas el proceso que te quita tiempo y te proponemos cómo simplificarlo." },
];

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <Pausa><Carrusel /></Pausa>
      <Pausa><Bento /></Pausa>
      <Pausa><Pasos /></Pausa>
      <Pausa><div className="nv-panel"><Panel /></div></Pausa>

      <section id="casos" className="nv-seccion !pt-6">
        <Reveal className="nv-encabezado"><h2 className="nv-h2">Así se ve en el día a día <span>de tu equipo.</span></h2></Reveal>
        <EnVista alto={620}><Casos /></EnVista>
      </section>

      <Pausa><Franja /></Pausa>

      <section id="preguntas" className="nv-seccion">
        <Reveal className="nv-encabezado"><h2 className="nv-h2">Lo que suelen <span>preguntarnos.</span></h2></Reveal>
        <div className="mx-auto max-w-[900px] space-y-3">
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.07} y={20}>
              <details className="nv-tarjeta group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[16.5px] font-semibold text-[#2b1e1d]">
                  {f.q}
                  <Plus size={20} className="shrink-0 text-[#d51f10] transition group-open:rotate-45" />
                </summary>
                <p className="!mt-3 !text-[14px]">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─────────── AGENDAR + CONTACTO ─────────── */}
      <section id="agendar" className="nv-seccion pb-16">
        <div>
          <Reveal className="nv-encabezado"><h2 className="nv-h2">Hablemos de ese proceso <span>que te roba tiempo.</span></h2><p>¿Cuánto tiempo se pierde en tareas que podrían hacerse solas? Agenda una llamada gratuita de 30 minutos.</p></Reveal>
          <div className="space-y-4">
            <div id="ubicacion" className="nv-tarjeta p-6 md:p-8">
              <ul className="nv-datos">
                  <li><a href={WA} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-[#d51f10]"><span className="nv-icono"><MessageCircle size={18} /></span>WhatsApp · +34 696 66 05 98</a></li>
                  <li><a href="tel:+34623201011" className="flex items-center gap-3 hover:text-[#d51f10]"><span className="nv-icono"><Phone size={18} /></span>Atención telefónica 24 h · 365 días</a></li>
                  <li><a href="tel:+34910054012" className="flex items-center gap-3 hover:text-[#d51f10]"><span className="nv-icono"><Phone size={18} /></span>Teléfono · +34 910 05 40 12</a></li>
                  <li className="flex items-center gap-3"><span className="nv-icono"><Clock size={18} /></span>Lunes a viernes · 09:30–18:00</li>
                  <li><a href={MAPA} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-[#d51f10]"><span className="nv-icono"><MapPin size={18} /></span>C/ Blasco de Garay 63, Local 2 · Chamberí · 28015 Madrid</a></li>
                  <li><a href={RESENAS} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-[#d51f10]"><span className="nv-icono"><Star size={18} /></span>Ver nuestras reseñas en Google</a></li>
                </ul>
              <p className="mt-5 text-center text-[12.5px] text-[#7c6664]">Aparcamiento público cercano: C. Blasco de Garay, 61.</p>
            </div>
            <div className="nv-tarjeta p-2 md:p-4"><EnVista alto={520} una><Reserva /></EnVista></div>
            <div className="nv-tarjeta p-2">
              <iframe title="Mapa" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Calle+Blasco+de+Garay+63+Chamberí+Madrid&output=embed" className="block h-[360px] w-full rounded-xl border-0" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
