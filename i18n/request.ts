import { getRequestConfig } from "next-intl/server";

/**
 * Por ahora la página solo está en español. Para sumar inglés: crea
 * messages/en.json, agrega "en" aquí y mueve las rutas a app/[locale].
 */
export const IDIOMAS = ["es"] as const;
export const IDIOMA_POR_DEFECTO = "es";

export default getRequestConfig(async () => {
  const locale = IDIOMA_POR_DEFECTO;

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
