/** Rutas públicas para `prerender()` (Task 3). Deben cubrir los destinos de vercel.json. */
import { BLOG_SLUGS, LINEA_SLUGS } from "./types";

export const rutasPrerender: string[] = [
  "/",
  "/nosotros",
  "/soluciones",
  ...LINEA_SLUGS.map((slug) => `/soluciones/${slug}`),
  "/casos-de-exito",
  "/blog",
  ...BLOG_SLUGS.map((slug) => `/blog/${slug}`),
  "/contacto",
  "/politica-de-datos",
];
