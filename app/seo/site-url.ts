/** Dominio final previsto; se puede sobrescribir con VITE_SITE_URL. Sin barra final. */
export const SITE_URL: string = (import.meta.env?.VITE_SITE_URL || "https://www.imagenesgraficas.com").replace(/\/+$/, "");

/** Solo los builds de producción de Vercel se indexan; el resto (previews, local) va con noindex (D11). */
export const esProduccion = (): boolean => import.meta.env?.VITE_VERCEL_ENV === "production";

export const absoluta = (ruta: string): string => (/^https?:\/\//.test(ruta) ? ruta : `${SITE_URL}${ruta}`);
