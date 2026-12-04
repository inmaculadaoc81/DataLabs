"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

/** Calendario de Cal.com. `oscuro` lo muestra sin fondo blanco, para ponerlo directamente sobre la portada. */
export default function Reserva({ oscuro = false }: { oscuro?: boolean }) {
  useEffect(() => {
    if (!oscuro) return;
    (async () => {
      const cal = await getCalApi();
      cal("ui", { theme: "dark", hideEventTypeDetails: true, cssVarsPerTheme: { dark: { "cal-brand": "#ff4a2e", "cal-bg": "rgba(0,0,0,0)", "cal-bg-muted": "rgba(255,255,255,0.09)", "cal-bg-subtle": "rgba(255,255,255,0.06)", "cal-bg-emphasis": "rgba(255,255,255,0.12)" }, light: { "cal-brand": "#ff4a2e" } } });
    })();
  }, [oscuro]);
  return (
    <Cal
      calLink="n8n-automatizaciones/30min"
      style={{ width: "100%", minHeight: oscuro ? 470 : 420 }}
      config={{ layout: "month_view", theme: oscuro ? "dark" : "light", ...(oscuro ? { hideEventTypeDetails: "true" } : {}) }}
    />
  );
}
