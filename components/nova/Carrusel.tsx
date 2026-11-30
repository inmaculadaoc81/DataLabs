/* eslint-disable @next/next/no-img-element -- logos pequeños y fijos: no necesitan el optimizador */
// Carrusel sin fin de herramientas, difuminado en los lados. Se mueve solo con CSS.
// Logos: biblioteca pública Iconify, convertidos a PNG sin fondo. Cada marca es de su propietario.
const LOGOS: [string, string, number][] = [
  ["chatgpt", "ChatGPT", 95],
  ["claude", "Claude", 96],
  ["gemini", "Gemini", 96],
  ["perplexity", "Perplexity", 82],
  ["n8n", "n8n", 182],
  ["zapier", "Zapier", 96],
  ["whatsapp", "WhatsApp", 95],
  ["gmail", "Gmail", 120],
  ["outlook", "Outlook", 101],
  ["sheets", "Google Sheets", 71],
  ["docs", "Google Docs", 96],
  ["drive", "Google Drive", 103],
  ["calendar", "Google Calendar", 89],
  ["meet", "Google Meet", 122],
  ["excel", "Excel", 93],
  ["teams", "Microsoft Teams", 103],
  ["slack", "Slack", 96],
  ["telegram", "Telegram", 96],
  ["notion", "Notion", 92],
  ["airtable", "Airtable", 114],
  ["trello", "Trello", 96],
  ["asana", "Asana", 104],
  ["clickup", "ClickUp", 79],
  ["monday", "monday.com", 158],
  ["hubspot", "HubSpot", 96],
  ["salesforce", "Salesforce", 137],
  ["shopify", "Shopify", 84],
  ["woocommerce", "WooCommerce", 161],
  ["wordpress", "WordPress", 96],
  ["stripe", "Stripe", 230],
  ["paypal", "PayPal", 80],
  ["dropbox", "Dropbox", 113],
  ["zoom", "Zoom", 96],
  ["mailchimp", "Mailchimp", 84],
];

export default function Carrusel() {
  return (
    <section className="nv-carrusel" aria-label="Herramientas que conectamos">
      <p>Conectamos las herramientas que ya usáis</p>
      <div className="nv-carrusel-ventana">
        <div className="nv-carrusel-cinta">
          {[0, 1].map((copia) => (
            <ul key={copia} aria-hidden={copia === 1}>
              {LOGOS.map(([id, nombre, ancho]) => (
                <li key={id} title={nombre}>
                  <img src={`/herramientas/${id}.png`} alt={nombre} width={ancho} height={96} decoding="async" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
