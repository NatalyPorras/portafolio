/**
 * Dirección pública de la web. En Vercel se toma sola del proyecto;
 * con dominio propio, define NEXT_PUBLIC_SITE_URL.
 */
export const URL_SITIO =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
