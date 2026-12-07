import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { perfil } from "@/data/perfil";
import mensajes from "@/messages/es.json";

// Imagen que se ve al compartir la página en WhatsApp, LinkedIn o redes.
// Se genera una sola vez al compilar.

const { titulo, detalle, alt: textoAlternativo } = mensajes.Compartir;

export const alt = textoAlternativo;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colores = {
  papel: "#fbfaf6",
  tinta: "#1b1f3b",
  indigo: "#4338ca",
  indigoSuave: "#c7c9f5",
  ambar: "#f2bd4a",
};

const fuente = (archivo: string) =>
  readFile(join(process.cwd(), "node_modules/@fontsource", archivo));

// Las fuentes se leen al cargar el módulo, como en la guía de Next.js,
// así la imagen se genera al compilar y no en cada visita.
const [titulos, texto] = await Promise.all([
  fuente("bricolage-grotesque/files/bricolage-grotesque-latin-700-normal.woff"),
  fuente("geist-sans/files/geist-sans-latin-500-normal.woff"),
]);

export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        background: colores.indigo,
        color: colores.papel,
        fontFamily: "Geist",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 88,
            height: 88,
            borderRadius: 20,
            background: colores.papel,
            color: colores.indigo,
            fontFamily: "Bricolage Grotesque",
            fontSize: 40,
          }}
        >
          {perfil.iniciales}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Bricolage Grotesque",
              fontSize: 40,
            }}
          >
            {perfil.nombre}
          </div>
          <div style={{ fontSize: 26, color: colores.indigoSuave }}>
            {`${perfil.rol} · ${perfil.ciudad}`}
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          fontFamily: "Bricolage Grotesque",
          fontSize: 76,
          lineHeight: 1.05,
          letterSpacing: "-0.02em",
          maxWidth: 1000,
        }}
      >
        {titulo}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div
          style={{
            width: 48,
            height: 8,
            borderRadius: 4,
            background: colores.ambar,
          }}
        />
        <div style={{ fontSize: 30, color: colores.indigoSuave }}>
          {detalle}
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Bricolage Grotesque", data: titulos, weight: 700 },
        { name: "Geist", data: texto, weight: 500 },
      ],
    },
  );
}
