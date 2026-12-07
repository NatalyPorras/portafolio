import { perfil } from "@/data/perfil";

export const MENSAJE_INICIAL =
  "Hola, Nataly. Vi tu página y quiero conversar sobre un proyecto.";

/** Enlace que abre WhatsApp con el mensaje ya escrito. */
export function enlaceWhatsApp(mensaje: string = MENSAJE_INICIAL) {
  return `https://wa.me/${perfil.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
