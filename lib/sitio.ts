/**
 * Dirección pública de la web. En Vercel se usa la dirección principal fija
 * (la que Vercel da sola puede ser otra del mismo proyecto); con dominio
 * propio, define NEXT_PUBLIC_SITE_URL.
 */
export const URL_SITIO =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL ? "https://mijhali.vercel.app" : "http://localhost:3000");
