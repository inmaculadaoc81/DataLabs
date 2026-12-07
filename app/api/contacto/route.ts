// Consultas del formulario. Se envían por el servidor de Kelatos (correo y CRM).
const RELAY_URL = process.env.WEB_CONTACTO_URL || "https://db.affirmatechnology.com/kelatos-api/webhooks/web-contacto";
const limpiar = (v: unknown, max = 4000) => String(v ?? "").replace(/[<>]/g, "").trim().slice(0, max);

async function porKelatos(asunto: string, texto: string, responderA: string, extra: object): Promise<boolean> {
  try {
    const r = await fetch(RELAY_URL, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(15000),
      body: JSON.stringify({ sitio: "datalabs", nombre_sitio: "DataLabs", asunto, texto, responder_a: responderA, ...extra }),
    });
    const j = await r.json().catch(() => ({}));
    return r.ok && j.ok === true;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  try {
    const d = (await req.json()) as Record<string, unknown>;
    if (limpiar(d.website)) return Response.json({ ok: true });
    const ts = Number(d.ts);
    if (!ts || Date.now() - ts < 2000) return Response.json({ ok: true });
    const nombre = limpiar(d.nombre, 120), empresa = limpiar(d.empresa, 160), email = limpiar(d.email, 180), telefono = limpiar(d.telefono, 60), mensaje = limpiar(d.mensaje);
    if (!nombre || !email || !mensaje || !d.privacidad || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return Response.json({ ok: false }, { status: 400 });
    const asunto = "Nueva consulta - DataLabs";
    const texto = [`Nombre: ${nombre}`, empresa && `Empresa: ${empresa}`, `Email: ${email}`, telefono && `Teléfono: ${telefono}`, d.novedades === true && "Acepta recibir novedades: SÍ"].filter(Boolean).join("\n") + `\n\n${mensaje}`;
    const extra = {
      ip: (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim(),
      contacto: { nombre, mensaje, telefono, empresa, novedades: d.novedades === true },
    };
    if (await porKelatos(asunto, texto, email, extra)) return Response.json({ ok: true });
    return Response.json({ ok: false }, { status: 502 });
  } catch (error) {
    console.error("Error al enviar consulta de DataLabs", error);
    return Response.json({ ok: false }, { status: 500 });
  }
}
