"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { CalendarCheck, Menu, MessageCircle, X } from "lucide-react";
import Marca from "@/components/nova/Marca";
import { MARCA, WA } from "@/lib/site";

const ENLACES = [
  { label: "Soluciones", href: "/#servicios" },
  { label: "Cómo funciona", href: "/#como-funciona" },
  { label: "Casos de uso", href: "/#casos" },
  { label: "Preguntas", href: "/#preguntas" },
  { label: "Blog", href: "/blog" },
  { label: "Contacto", href: "/#agendar" },
];

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const [tono, setTono] = useState("");
  const { scrollYProgress } = useScroll();
  const avance = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });

  useEffect(() => {
    const f = () => {
      const portada = document.getElementById("inicio");
      if (!portada || portada.getBoundingClientRect().bottom <= 76) setTono("nv-cabecera-clara");
      else setTono(window.scrollY > 40 ? "nv-cabecera-media" : "");
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className={`nv-cabecera ${tono || (abierto ? "nv-cabecera-media" : "")}`}>
      <div className="nv-cabecera-fila">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setAbierto(false)}>
          <Marca size={38} className="nv-logo" />
          <span className="nv-nombre text-[21px] font-bold tracking-[-0.02em]">{MARCA}</span>
          <span className="nv-lema">Somos parte del<b>Grupo N8nLabs</b></span>
        </Link>
        <nav className="nv-menu">
          {ENLACES.map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/#agendar" className="nv-boton-cabecera" onClick={() => setAbierto(false)}>
            <CalendarCheck size={16} aria-hidden />
            <span className="lg:hidden">Agendar<span className="nv-solo-ancho"> llamada</span></span>
            <span className="hidden lg:inline">Agendar cita</span>
          </Link>
          <button className="nv-boton-menu lg:hidden" aria-label="Menú" aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}>
            {abierto ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      <motion.div className="nv-avance" style={{ scaleX: avance }} />
      <AnimatePresence>
        {abierto && (
          <motion.nav initial={{ opacity: 0, y: -10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }} transition={{ duration: 0.22 }} className="nv-menu-movil lg:hidden">
            {ENLACES.map((l) => <Link key={l.href} href={l.href} onClick={() => setAbierto(false)}>{l.label}</Link>)}
            <Link href="/#agendar" className="nv-menu-principal" onClick={() => setAbierto(false)}><CalendarCheck size={18} aria-hidden /> Agendar llamada gratuita</Link>
            <a href={WA} target="_blank" rel="noopener noreferrer" className="nv-menu-secundario"><MessageCircle size={18} aria-hidden /> Escribir por WhatsApp</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
