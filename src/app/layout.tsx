import type { Metadata, Viewport } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://acceso.javiergordoncillo.com"),
  title: "El Radar · La newsletter de Javier Gordoncillo",
  description:
    "Tengo 14 empresas. Cada semana te enseño lo que veo desde dentro: qué oportunidades llegan a mi mesa, dónde meto dinero y qué me está costando. Gratis.",
  openGraph: {
    title: "El Radar · La newsletter de Javier Gordoncillo",
    description:
      "Los 3 sectores donde estoy invirtiendo ahora mismo, con el razonamiento entero y los riesgos incluidos. Gratis.",
    locale: "es_ES",
    type: "website",
    images: ["/img/javier-retrato.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0d1b26",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${inter.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
