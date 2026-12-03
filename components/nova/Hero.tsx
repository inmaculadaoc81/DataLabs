import Link from "next/link";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { MAPA, WA } from "@/lib/site";
import Orbe from "./Orbe";
import Fichas from "./Fichas";

// Lo que va cambiando en el centro de la esfera.
const FRASES = ["copiar y pegar", "perseguir firmas", "olvidar avisos", "rehacer documentos"];

export default function Hero() {
  return (
    <section id="inicio" className="nv-hero">
      <Orbe className="nv-orbe" />
      <Fichas />

      <div className="nv-hero-centro">
        <div className="nv-contactos">
          <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp al +34 623 201 011">
            <MessageCircle size={17} className="nv-verde" aria-hidden /><i aria-hidden /> +34 623 201 011
          </a>
          <a href="tel:+34910054012" aria-label="Llamar al +34 910 05 40 12">
            <Phone size={16} className="nv-rojo" aria-hidden /> +34 910 05 40 12
          </a>
        </div>
        <div className="nv-nucleo">
          <span className="nv-nucleo-arriba">Tu equipo, sin</span>
          <span className="nv-frases">
            {FRASES.map((f, i) => <strong key={f} style={{ animationDelay: `${i * 3}s` }}>{f}</strong>)}
          </span>
        </div>
        <h1 className="nv-titular">Automatización de datos estructurados: <span>menos tareas, más fluidez.</span></h1>
        <p className="nv-sub">Convertimos las tareas que se repiten cada día en flujos claros, conectados y fáciles de seguir.</p>
        <Link href="#agendar" className="nv-pildora">Agendar una cita gratuita</Link>
        <a href={MAPA} target="_blank" rel="noopener noreferrer" className="nv-direccion">
          <MapPin size={15} aria-hidden /> Calle Blasco de Garay 63, Local 2 · Madrid
        </a>
      </div>
    </section>
  );
}
