export const HOMERULE_URL = "https://make-rule-ia.vercel.app/es";
export const REPO_URL = "https://github.com/luiskaco/homerule";

/**
 * Dirección pública del sitio. Vercel la completa sola en cada build, así que no
 * hay ninguna variable para configurar y cambiar de dominio no toca el código.
 */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = host ? `https://${host}` : "http://localhost:3000";
