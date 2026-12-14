import type { StaticImageData } from "next/image";

import barberiaAgenda from "@/public/proyectos/barberia-filo/celular-agenda.jpg";
import barberiaInicio from "@/public/proyectos/barberia-filo/celular-inicio.jpg";
import barberiaReserva from "@/public/proyectos/barberia-filo/celular-reserva.jpg";
import barberiaEscritorio from "@/public/proyectos/barberia-filo/escritorio.jpg";
import barberiaVideoPortada from "@/public/proyectos/barberia-filo/video-portada.jpg";
import cafeInicio from "@/public/proyectos/cafe-altura/celular-inicio.jpg";
import cafePanel from "@/public/proyectos/cafe-altura/celular-panel.jpg";
import cafeProducto from "@/public/proyectos/cafe-altura/celular-producto.jpg";
import cafeEscritorio from "@/public/proyectos/cafe-altura/escritorio.jpg";
import cafeVideoPortada from "@/public/proyectos/cafe-altura/video-portada.jpg";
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
  /** Video corto del proyecto funcionando (MP4 en public/, sin sonido). */
  video?: {
    src: string;
    portada: StaticImageData;
    /** Qué se ve en el video: también sirve a quien no puede verlo. */
    descripcion: string;
  };
};

/**
 * Para sumar un proyecto, agrega un objeto a esta lista y sus capturas en
 * public/proyectos/<slug>/. La tarjeta y su página se crean solas.
 */
export const proyectos: Proyecto[] = [
  {
    slug: "barberia-filo",
    titulo: "Barbería Filo",
    tipo: "Sistema de reservas a medida",
    resumen:
      "Sistema de citas para una barbería: el cliente reserva desde el celular en menos de un minuto y el negocio maneja agenda, equipo y servicios desde un panel.",
    problema:
      "Muchas barberías reciben las citas por WhatsApp y las anotan en un cuaderno. El barbero responde entre corte y corte, el cliente espera sin saber qué horas quedan libres y, cuando dos personas piden la misma hora, alguien se queda sin turno.",
    solucion:
      "Una web donde el cliente elige servicio, barbero y una hora que de verdad está libre, sin crear cuenta, y un panel donde el negocio ve la agenda del día y de la semana, organiza al equipo y sabe cuánto va a facturar. El backend calcula la disponibilidad y garantiza que dos reservas nunca choquen.",
    funcionalidades: [
      "Reserva en cuatro pasos desde el celular, sin crear cuenta",
      "Solo se ofrecen horarios libres: cruza horario de atención, días libres, citas y duración del servicio",
      "Dos reservas no pueden tomar la misma hora, ni aunque lleguen al mismo tiempo",
      "Correo de confirmación con enlace para cancelar y botón para agregar al calendario",
      "Agenda del día y de la semana por barbero: crear, mover, cancelar y marcar «atendida» o «no vino»",
      "Gestión de servicios, equipo, horarios por tramos y días libres",
      "Resumen con citas de hoy, ingreso estimado de la semana y servicio más pedido",
      "Roles: administración ve todo y cada barbero solo su agenda",
    ],
    resultados: [
      { valor: "1", etiqueta: "reserva entra de 8 a la vez" },
      { valor: "72", etiqueta: "tests automáticos" },
      { valor: "14", etiqueta: "días de horarios a la vista" },
    ],
    notaResultados:
      "La prueba de choques lanza 8 reservas al mismo tiempo contra la API publicada: entra una y las otras 7 se rechazan. Los tests cubren la disponibilidad, la hora de Lima y la API contra una base de datos real.",
    tecnologias: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Vitest",
      "Docker",
    ],
    imagenes: {
      portada: {
        src: barberiaEscritorio,
        alt: "Portada de Barbería Filo en escritorio, con el botón para reservar cita",
      },
      celular: [
        {
          src: barberiaInicio,
          alt: "Portada en celular con los botones para reservar y ver servicios",
        },
        {
          src: barberiaReserva,
          alt: "Paso de elegir día y hora en celular, con solo los horarios libres del barbero",
        },
        {
          src: barberiaAgenda,
          alt: "Agenda del panel en celular con las citas del día de cada barbero",
        },
      ],
    },
    demoUrl: "https://barberia-filo-lima.vercel.app",
    repoUrl: "https://github.com/NatalyPorras/barberia-reservas",
    aviso:
      "Proyecto de demostración: la barbería, su equipo y sus clientes son inventados. Para ver el panel, entra con admin@barberiafilo.pe y la contraseña filo-demo-2026.",
    video: {
      src: "/proyectos/barberia-filo/demo.mp4",
      portada: barberiaVideoPortada,
      descripcion:
        "50 segundos grabados en la demo publicada, sin sonido: una reserva desde el celular en 12 segundos, el correo de confirmación, dos personas pidiendo la misma hora a la vez (entra una sola) y el panel con el resumen y la agenda del día.",
    },
  },
  {
    slug: "cafe-altura",
    titulo: "Café Altura",
    tipo: "Tienda en línea",
    resumen:
      "Tienda de café peruano con carrito, compra sin crear cuenta y un panel donde el negocio maneja pedidos, productos y stock.",
    problema:
      "Muchos negocios pequeños venden por mensajes: mandan fotos y precios uno por uno, confirman cada pago a mano y llevan el stock en una hoja aparte. Así se pierden ventas fuera del horario de atención y a veces se vende algo que ya se agotó.",
    solucion:
      "Una tienda abierta a toda hora, donde el cliente elige su café, ve cuánto queda y compra desde el celular, y un panel donde cada pedido pagado aparece listo para preparar. El backend pone siempre los precios y descuenta el stock una sola vez, aunque la confirmación del pago llegue repetida.",
    funcionalidades: [
      "Catálogo con categorías y búsqueda que ignora tildes: «chocolate», «Cusco», «espresso»",
      "Variantes por peso y molido, cada una con su precio y su stock",
      "Carrito que se guarda en el navegador y avisa cuánto falta para el envío gratis",
      "Compra sin crear cuenta, con página de confirmación y correo con el resumen",
      "Integración con Stripe lista para activarse; la demo usa un pago simulado que no pide tarjeta",
      "Pedidos que avanzan de pagado a en preparación, enviado y entregado",
      "Productos, variantes, stock y fotos desde el panel, con los cambios a la vista al momento",
      "Resumen con ventas del mes, ventas por día y productos con poco stock",
    ],
    resultados: [
      { valor: "100", etiqueta: "en rendimiento en celular" },
      { valor: "100", etiqueta: "en accesibilidad y SEO" },
      { valor: "81", etiqueta: "tests automáticos" },
    ],
    notaResultados:
      "Puntajes de PageSpeed Insights en modo celular sobre la demo publicada, en la portada, el catálogo y una página de producto. Los tests cubren precios, stock, pagos repetidos y la API contra una base de datos real; el pago con Stripe se prueba con Stripe simulado.",
    tecnologias: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Stripe",
      "Vitest",
      "Docker",
    ],
    imagenes: {
      portada: {
        src: cafeEscritorio,
        alt: "Catálogo de Café Altura en escritorio, con filtros por categoría, búsqueda y cafés con foto y precio",
      },
      celular: [
        {
          src: cafeInicio,
          alt: "Portada en celular con los botones para comprar café y ver accesorios",
        },
        {
          src: cafeProducto,
          alt: "Página de un café en celular, con el precio y las opciones de peso y molido",
        },
        {
          src: cafePanel,
          alt: "Resumen del panel en celular con las ventas del mes, los pedidos por preparar y el stock bajo",
        },
      ],
    },
    demoUrl: "https://cafe-altura-tienda.vercel.app",
    repoUrl: "https://github.com/NatalyPorras/cafe-altura-tienda",
    aviso:
      "Proyecto de demostración: la marca y sus pedidos son inventados y no se cobra dinero. Para ver el panel, entra en /panel con admin@cafealtura.pe y la contraseña altura-demo-2026.",
    video: {
      src: "/proyectos/cafe-altura/demo.mp4",
      portada: cafeVideoPortada,
      descripcion:
        "52 segundos, sin sonido, grabados en una copia local con los datos de ejemplo: una compra desde el celular (búsqueda, peso y molido, carrito, datos y pago simulado), el pedido que llega al panel ya pagado, su paso a preparación y el stock que baja de 5 a 4.",
    },
  },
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
