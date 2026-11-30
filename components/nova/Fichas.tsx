// Piezas 3D a los lados de la esfera: a la izquierda lo que entra, a la derecha lo que sale hecho.
// Flotan solo con CSS, para no gastar procesador.
import { Defs } from "@/components/iso/Iso";
import { Ficha } from "@/components/iso/Scenes";

type Icono = "correo" | "formulario" | "chat" | "hoja" | "calendario" | "documento";
type Tono = "rose" | "paper" | "amber";

const PIEZAS: { lado: "izq" | "der"; sitio: 1 | 2 | 3; icono: Icono; tono: Tono; texto: string }[] = [
  { lado: "izq", sitio: 1, icono: "correo", tono: "rose", texto: "Llega un correo" },
  { lado: "izq", sitio: 2, icono: "formulario", tono: "paper", texto: "Un formulario" },
  { lado: "izq", sitio: 3, icono: "chat", tono: "amber", texto: "Un WhatsApp" },
  { lado: "der", sitio: 1, icono: "hoja", tono: "paper", texto: "Hoja actualizada" },
  { lado: "der", sitio: 2, icono: "calendario", tono: "amber", texto: "Cita agendada" },
  { lado: "der", sitio: 3, icono: "documento", tono: "rose", texto: "Documento listo" },
];

export default function Fichas() {
  return (
    <div className="nv-fichas" aria-hidden>
      {PIEZAS.map((p, i) => (
        <div key={p.texto} className={`nv-ficha nv-ficha-${p.lado} nv-sitio-${p.sitio}`}>
          <div className="nv-ficha-flota" style={{ animationDelay: `${i * -1.1}s` }}>
            <svg viewBox="0 0 140 104" width="118" height="88">
              <Defs id={`hf${i}`} />
              <Ficha id={`hf${i}`} x={70} y={46} s={72} h={16} tono={p.tono} icono={p.icono} escala={1.05} />
            </svg>
            <span>{p.lado === "der" ? <b>✓</b> : null}{p.texto}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
