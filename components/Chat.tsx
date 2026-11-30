"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles } from "lucide-react";
import { CHAT_WEBHOOK } from "@/lib/site";

const CLAVE = "datalabs-cookie-consent-v1";
const MODULO = "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js";

export default function Chat() {
  const [cargado, setCargado] = useState(false);
  const cargando = useRef<Promise<void> | null>(null);

  const iniciar = useCallback((abrir: boolean) => {
    cargando.current ??= (async () => {
      const hoja = document.createElement("link");
      hoja.rel = "stylesheet"; hoja.href = "https://cdn.jsdelivr.net/npm/@n8n/chat/dist/style.css";
      document.head.appendChild(hoja);
      const modulo = await import(/* webpackIgnore: true */ MODULO);
      modulo.createChat({
        webhookUrl: CHAT_WEBHOOK, webhookConfig: { method: "POST", headers: {} }, target: "#n8n-chat", mode: "window",
        chatInputKey: "chatInput", chatSessionKey: "sessionId", showWelcomeScreen: true, defaultLanguage: "es",
        initialMessages: ["Buenas tardes 👋 Soy Fátima, asistente de DataLabs. ¿Qué proceso te gustaría automatizar?"],
        i18n: { es: { title: "DataLabs", subtitle: "Asistente virtual", footer: "", getStarted: "INICIAR CONVERSACIÓN", inputPlaceholder: "Escribe tu mensaje..." } },
      });
      setCargado(true);
    })().catch((e) => { cargando.current = null; console.error("No se pudo iniciar el chat:", e); });
    if (abrir) {
      void cargando.current.then(() => {
        let intentos = 0;
        const pulsar = () => {
          const boton = document.querySelector<HTMLElement>("#n8n-chat .chat-window-toggle");
          if (boton) boton.click(); else if (intentos++ < 25) setTimeout(pulsar, 100);
        };
        pulsar();
      });
    }
  }, []);

  useEffect(() => {
    const aceptadas = () => { try { return window.localStorage.getItem(CLAVE) === "accepted"; } catch { return false; } };
    if (aceptadas()) iniciar(false);
    const alElegir = (e: Event) => { if ((e as CustomEvent<{ choice: string }>).detail?.choice === "accepted") iniciar(false); };
    window.addEventListener("datalabs:cookie-choice", alElegir);
    return () => window.removeEventListener("datalabs:cookie-choice", alElegir);
  }, [iniciar]);

  return (
    <>
      <div id="n8n-chat" />
      {!cargado && (
        <button type="button" className="nv-chat" aria-label="Abrir asistente virtual de DataLabs" title="Chat de DataLabs" onClick={() => iniciar(true)}>
          <Sparkles size={24} />
        </button>
      )}
    </>
  );
}
