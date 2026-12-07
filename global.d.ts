import type mensajes from "./messages/es.json";

// TypeScript avisa si una clave de traducción no existe en messages/es.json.
declare module "next-intl" {
  interface AppConfig {
    Locale: "es";
    Messages: typeof mensajes;
  }
}
