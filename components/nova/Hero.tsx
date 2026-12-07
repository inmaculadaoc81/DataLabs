import { MapPin, Clock, Phone, MessageCircle, Star } from "lucide-react";
import { MAPA, WA, RESENAS } from "@/lib/site";
import FormularioPortada from "@/components/FormularioPortada";
import Orbe from "./Orbe";

type Dato = { icono: typeof Star; texto: string; href?: string; externo?: boolean; ancho?: boolean };
const CONTACTO: Dato[] = [
  { icono: MessageCircle, texto: "+34 696 66 05 98 (WhatsApp)", href: WA, externo: true },
  { icono: Phone, texto: "Atención 24 h · 365 días", href: "tel:+34623201011" },
  { icono: Phone, texto: "+34 910 05 40 12", href: "tel:+34910054012" },
  { icono: Clock, texto: "Lunes a viernes · 09:30–18:00" },
  { icono: MapPin, texto: "C/ Blasco de Garay 63, Local 2 · Chamberí · 28015 Madrid", href: MAPA, externo: true, ancho: true },
  { icono: Star, texto: "Ver nuestras reseñas en Google", href: RESENAS, externo: true, ancho: true },
];

export default function Hero() {
  return (
    <section id="inicio" className="nv-hero">
      {/* La esfera animada queda como decoración en un rincón, detrás de todo. */}
      <div className="nv-orbe-rincon" aria-hidden><Orbe className="nv-orbe" /></div>

      <div className="nv-hero-grid">
        <div className="nv-hero-texto">
          <h1 className="nv-titular">
            <span className="sr-only">Automatización de datos estructurados: </span>
            Menos tareas,<span>más fluidez.</span>
          </h1>
          <p className="nv-sub">Escríbenos o reserva una llamada gratuita de 30 minutos y vemos qué proceso puedes automatizar.</p>
          <ul className="nv-hdatos">
            {CONTACTO.map((c) => {
              const Icono = c.icono;
              const fila = (<><span className="nv-dato-icono"><Icono size={18} aria-hidden /></span><span>{c.texto}</span></>);
              return (
                <li key={c.texto} className={c.ancho ? "nv-dato-ancho" : undefined}>
                  {c.href
                    ? <a href={c.href} {...(c.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="nv-dato">{fila}</a>
                    : <span className="nv-dato">{fila}</span>}
                </li>
              );
            })}
          </ul>
        </div>

        <div id="agendar-hero" className="nv-cristal">
          <FormularioPortada cita="#agendar" privacidad="/politica-de-privacidad" />
        </div>
      </div>
    </section>
  );
}
