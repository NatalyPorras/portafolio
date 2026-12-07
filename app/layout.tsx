import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Geist } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations } from "next-intl/server";

import { Cabecera } from "@/components/cabecera";
import { Pie } from "@/components/pie";
import { ProveedorTema } from "@/components/tema/proveedor-tema";
import { perfil } from "@/data/perfil";
import { URL_SITIO } from "@/lib/sitio";

import "./globals.css";

const titulos = Bricolage_Grotesque({
  variable: "--fuente-titulos",
  subsets: ["latin"],
});

const texto = Geist({
  variable: "--fuente-texto",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Metadatos");

  return {
    metadataBase: new URL(URL_SITIO),
    title: t("titulo"),
    description: t("descripcion"),
    authors: [{ name: perfil.nombre }],
    alternates: { canonical: "/" },
    openGraph: {
      url: "/",
      title: t("titulo"),
      description: t("descripcion"),
      siteName: perfil.nombre,
      locale: "es_PE",
      type: "website",
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf6" },
    { media: "(prefers-color-scheme: dark)", color: "#0f1220" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // next-themes agrega la clase .dark antes de pintar; por eso se ignora la diferencia.
    <html
      lang="es"
      className={`${titulos.variable} ${texto.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-svh flex-col antialiased">
        <NextIntlClientProvider>
          <ProveedorTema>
            <Cabecera />
            <div id="contenido" className="flex-1">
              {children}
            </div>
            <Pie />
          </ProveedorTema>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
