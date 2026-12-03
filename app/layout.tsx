import type { Metadata } from "next";
import Script from "next/script";
import { Inter_Tight, Geist_Mono } from "next/font/google";
import "./globals.css";
import AvisoCookies from "@/components/AvisoCookies";
import Chat from "@/components/Chat";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Movimiento from "@/components/anim/Movimiento";
import FlotanteWhatsApp from "@/components/layout/FlotanteWhatsApp";
import { ANALYTICS_ID, CORREO, MARCA, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

const inter = Inter_Tight({ variable: "--font-inter", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: { canonical: "./" },
  openGraph: { title: SITE_TITLE, description: SITE_DESCRIPTION, url: SITE_URL, siteName: MARCA, locale: "es_ES", type: "website", images: [{ url: "/og-compartir.png", width: 1200, height: 630, alt: "DataLabs: automatización de flujos de trabajo y datos" }] },
  twitter: { card: "summary_large_image", images: ["/og-compartir.png"] },
};

const FICHA = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: MARCA, url: SITE_URL, description: SITE_DESCRIPTION, email: CORREO, telephone: "+34623201011",
  address: { "@type": "PostalAddress", streetAddress: "Calle Blasco de Garay 63, Local 2", addressLocality: "Madrid", postalCode: "28015", addressRegion: "Madrid", addressCountry: "ES" },
  areaServed: "ES",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${inter.variable} ${mono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`} strategy="afterInteractive" />
        <Script id="analitica" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ANALYTICS_ID}');`}
        </Script>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FICHA) }} />
        <Movimiento>
          <Header />
          {children}
          <Footer />
          <FlotanteWhatsApp />
          <Chat />
          <AvisoCookies />
        </Movimiento>
      </body>
    </html>
  );
}
