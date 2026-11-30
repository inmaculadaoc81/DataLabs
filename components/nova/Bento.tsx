import type { ComponentType } from "react";
import { Reveal } from "@/components/anim/Reveal";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SceneApps, ScenePuzzle, SceneWorkflow } from "@/components/iso/Scenes";
import { Luces, type Forma } from "./Visuales";
import EnVista from "./EnVista";
import Tarjeta from "./Tarjeta";

type Area = "a" | "b" | "c" | "d" | "e" | "f";

const SERVICIOS: { area: Area; t: string; d: string; Figura?: ComponentType; ancho?: string; luz?: Forma }[] = [
  { area: "a", t: "Automatización de flujos de trabajo", d: "Conectamos pasos, responsables y herramientas para que cada tarea llegue a quien corresponde.", Figura: SceneWorkflow, ancho: "max-w-[390px]" },
  { area: "b", t: "Aprobaciones sin perseguir a nadie", d: "Solicitudes, validaciones y avisos que siguen su recorrido sin cadenas de mensajes.", luz: "cubo" },
  { area: "c", t: "Integración de aplicaciones", d: "Correo, hojas de cálculo, CRM y otras plataformas comparten la información.", Figura: SceneApps, ancho: "max-w-[330px]" },
  { area: "d", t: "Flujos adaptados a tu empresa", d: "Diseñamos automatizaciones que encajan con vuestro proceso real.", Figura: ScenePuzzle, ancho: "max-w-[270px]" },
  { area: "e", t: "Documentos y formularios", d: "Capturamos información, generamos documentos y organizamos los datos sin volver a copiarlos.", luz: "esfera" },
  { area: "f", t: "Recordatorios y seguimiento", d: "Los plazos dejan de depender de la memoria: avisos y estados para saber qué falta y quién lo lleva.", luz: "onda" },
];

export default function Bento() {
  return (
    <section id="servicios" className="nv-seccion">
      <Reveal className="nv-encabezado">
        <h2 className="nv-h2">Que el trabajo avance. <span>Sin perseguirlo.</span></h2>
        <p>Hay tareas que se repiten cada día. Las convertimos en flujos claros, conectados y fáciles de seguir.</p>
      </Reveal>
      <div className="nv-bento">
        {SERVICIOS.map(({ area, t, d, Figura, ancho, luz }, i) => (
          <Tarjeta key={area} area={area} delay={i * 0.07} roja={!!luz}>
            <div className="nv-servicio">
              <div className="nv-servicio-texto">
                <h3>{t}</h3>
                <p>{d}</p>
                {luz && (
                  <Link href="#agendar" className="nv-franja-boton group !mt-5">
                    Agendar llamada <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
              </div>
              {luz ? (
                <div className="nv-servicio-luces"><Luces forma={luz} className="absolute inset-0 h-full w-full" /></div>
              ) : Figura ? (
                <div className="nv-servicio-figura">
                  <EnVista alto={170} className={`mx-auto flex w-full items-center justify-center ${ancho}`}>
                    <div className="w-full"><Figura /></div>
                  </EnVista>
                </div>
              ) : null}
            </div>
          </Tarjeta>
        ))}
      </div>
    </section>
  );
}
