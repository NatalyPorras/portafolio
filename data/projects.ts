import type { StaticImageData } from "next/image";

import sazonCarta from "@/public/proyectos/sazon-de-casa/celular-carta.jpg";
import sazonInicio from "@/public/proyectos/sazon-de-casa/celular-inicio.jpg";
import sazonReservas from "@/public/proyectos/sazon-de-casa/celular-reservas.jpg";
import sazonEscritorio from "@/public/proyectos/sazon-de-casa/escritorio.jpg";

export type Imagen = { src: StaticImageData; alt: string };

export type Proyecto = {
  /** Parte final de la dirección: /proyectos/[slug]. */
  slug: string;
  titulo: string;
  /** Qué tipo de proyecto es, en pocas palabras. */
  tipo: string;
  /** Una o dos líneas para la tarjeta y para Google. */
  resumen: string;
  problema: string;
  solucion: string;
  funcionalidades: string[];
  /** Números que se pueden comprobar, con la nota de cómo se midieron. */
  resultados?: { valor: string; etiqueta: string }[];
  notaResultados?: string;
  tecnologias: string[];
  imagenes: {
    /** Captura de escritorio, 16:10. */
    portada: Imagen;
    /** Capturas de celular, verticales. */
    celular: Imagen[];
  };
  demoUrl: string;
  repoUrl: string;
  /** Aviso cuando el negocio es inventado. */
  aviso?: string;
};

/**
 * Para sumar un proyecto, agrega un objeto a esta lista y sus capturas en
 * public/proyectos/<slug>/. La tarjeta y su página se crean solas.
 */
export const proyectos: Proyecto[] = [
  {
    slug: "sazon-de-casa",
    titulo: "Sazón de Casa",
    tipo: "Web para restaurante",
    resumen:
      "Web de una página para un restaurante: muestra la carta con precios y convierte las visitas en pedidos y reservas por WhatsApp.",
    problema:
      "Muchos restaurantes de barrio solo están en redes sociales: la carta vive en fotos sueltas, los precios cambian y las reservas llegan desordenadas por mensajes. El cliente no encuentra rápido qué hay, cuánto cuesta ni si el local está abierto.",
    solucion:
      "Una web rápida y pensada para el celular, con la carta ordenada por categorías, un aviso de abierto o cerrado según la hora de Lima y un formulario de reservas que solo ofrece horarios válidos y deja el mensaje listo en WhatsApp.",
    funcionalidades: [
      "Carta con fotos, precios en soles y filtro por categoría",
      "Pedidos por WhatsApp con el mensaje ya escrito",
      "Reservas que solo ofrecen los días y horas en que el local atiende",
      "Aviso de «Abierto ahora» o «Cerrado» según la hora de Lima, se visite desde donde se visite",
      "Horario por día y mapa de Google",
      "Ficha de restaurante para Google (schema.org), imagen para compartir y sitemap",
    ],
    resultados: [
      { valor: "99", etiqueta: "en rendimiento" },
      { valor: "100", etiqueta: "en accesibilidad" },
      { valor: "100", etiqueta: "en buenas prácticas y SEO" },
    ],
    notaResultados: "Puntajes de Lighthouse en celular, medidos en local.",
    tecnologias: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "react-hook-form",
      "zod",
      "Motion",
    ],
    imagenes: {
      portada: {
        src: sazonEscritorio,
        alt: "Portada de Sazón de Casa en escritorio, con el nombre del restaurante y un lomo saltado",
      },
      celular: [
        {
          src: sazonInicio,
          alt: "Portada en celular con los botones para pedir por WhatsApp y ver la carta",
        },
        {
          src: sazonCarta,
          alt: "Carta en celular con el filtro por categoría y los platos con foto y precio",
        },
        {
          src: sazonReservas,
          alt: "Formulario de reservas en celular con nombre, celular, fecha, hora y personas",
        },
      ],
    },
    demoUrl: "https://sazon-de-casa-psi.vercel.app",
    repoUrl: "https://github.com/NatalyPorras/sazon-de-casa",
    aviso:
      "Proyecto de demostración: el restaurante, su dirección y sus reseñas son inventados.",
  },
];

export function buscarProyecto(slug: string) {
  return proyectos.find((proyecto) => proyecto.slug === slug);
}
