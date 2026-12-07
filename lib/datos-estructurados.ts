import { perfil } from "@/data/perfil";
import { proyectos } from "@/data/projects";
import { URL_SITIO } from "@/lib/sitio";

/**
 * Ficha de persona para Google (schema.org): quién eres, qué haces y dónde
 * están tus perfiles. Los proyectos van como obras publicadas.
 */
export function personaSchema(descripcion: string) {
  const url = new URL("/", URL_SITIO).href;

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${url}#persona`,
    name: perfil.nombre,
    url,
    jobTitle: perfil.rol,
    description: descripcion,
    address: {
      "@type": "PostalAddress",
      addressLocality: perfil.ciudad.split(",")[0],
      addressCountry: "PE",
    },
    knowsAbout: [...perfil.tecnologias],
    sameAs: [perfil.github, perfil.linkedin].filter(Boolean),
    ...(perfil.foto ? { image: new URL(perfil.foto, URL_SITIO).href } : {}),
    subjectOf: proyectos.map((proyecto) => ({
      "@type": "CreativeWork",
      name: proyecto.titulo,
      description: proyecto.resumen,
      url: new URL(`/proyectos/${proyecto.slug}`, URL_SITIO).href,
    })),
  };
}

/** JSON listo para un <script>, sin "<" que pueda cerrar la etiqueta. */
export function jsonSeguro(datos: unknown) {
  return JSON.stringify(datos).replace(/</g, "\u003c");
}
