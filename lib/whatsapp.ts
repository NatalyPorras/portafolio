// Ruta relativa para que las pruebas con node --test la encuentren.
import { perfil } from "../data/perfil.ts";

/** Enlace que abre WhatsApp con el mensaje ya escrito. */
export function enlaceWhatsApp(mensaje: string) {
  return `https://wa.me/${perfil.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}
