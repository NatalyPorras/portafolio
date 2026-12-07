import { z } from "zod";

export const TIPOS_PROYECTO = [
  "web",
  "sistema",
  "mantenimiento",
  "otro",
] as const;
export type TipoProyecto = (typeof TIPOS_PROYECTO)[number];

export const LIMITES = { nombre: 80, negocio: 80, mensaje: 1000 } as const;
const MENSAJE_MINIMO = 10;

/** Quita espacios de más dentro de una línea, sin perder los saltos de línea. */
export function limpiar(texto: string) {
  return texto
    .split("\n")
    .map((linea) => linea.replace(/\s+/g, " ").trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/**
 * Los mensajes de error son claves de messages/es.json (Contacto.errores),
 * así el formulario los muestra en el idioma de la página.
 */
export const esquemaContacto = z.object({
  nombre: z
    .string()
    .transform(limpiar)
    .pipe(z.string().min(2, "nombreCorto").max(LIMITES.nombre, "nombreLargo")),
  negocio: z
    .string()
    .transform(limpiar)
    .pipe(z.string().max(LIMITES.negocio, "negocioLargo")),
  // Entra como texto porque el selector empieza vacío.
  tipo: z.string().pipe(z.enum(TIPOS_PROYECTO, { error: "tipoVacio" })),
  mensaje: z
    .string()
    .transform(limpiar)
    .pipe(
      z
        .string()
        .min(MENSAJE_MINIMO, "mensajeCorto")
        .max(LIMITES.mensaje, "mensajeLargo"),
    ),
});

/** Lo que escribe la persona, antes de validar. */
export type Formulario = z.input<typeof esquemaContacto>;
/** Lo que queda después de validar y limpiar. */
export type Contacto = z.output<typeof esquemaContacto>;

/** Textos ya traducidos para armar el mensaje. */
export type TextosMensaje = {
  saludo: (nombre: string) => string;
  saludoNegocio: (nombre: string, negocio: string) => string;
  necesito: (tipo: TipoProyecto) => string;
};

/** Mensaje que llega por WhatsApp: presentación, qué necesita y su texto. */
export function mensajeContacto(contacto: Contacto, textos: TextosMensaje) {
  const saludo = contacto.negocio
    ? textos.saludoNegocio(contacto.nombre, contacto.negocio)
    : textos.saludo(contacto.nombre);

  return [saludo, textos.necesito(contacto.tipo), "", contacto.mensaje].join(
    "\n",
  );
}
