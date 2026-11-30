import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import { Luces } from "./Visuales";

/** Franja roja de llamada a la acción, con el cubo de luces. */
export default function Franja() {
  return (
    <section className="nv-seccion">
      <Reveal y={40}>
        <div className="nv-franja">
          <div className="relative z-10 px-7 pt-11 md:w-[58%] md:py-14 md:pl-14">
            <h2>¿Qué tarea se repite cada semana en tu empresa?</h2>
            <p>Cuéntanosla en una llamada gratuita de 30 minutos y te proponemos cómo simplificarla.</p>
            <Link href="#agendar" className="nv-franja-boton group">
              Agendar la llamada <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="relative h-[260px] md:absolute md:inset-y-0 md:right-0 md:h-auto md:w-[42%]"><Luces className="absolute inset-0 h-full w-full" /></div>
        </div>
      </Reveal>
    </section>
  );
}
