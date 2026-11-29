/**
 * Páginas legales (spec §7.7).
 * - /politica-de-datos: hoy solo existe el PDF (aud:328-329); la versión HTML y el texto
 *   de autorización del formulario (Ley 1581 de 2012) los aprueba IG.
 * - /politica-de-cookies: no se publica hasta que IG entregue el texto (D12). La política
 *   actual describe cookies de WordPress, Complianz y WooCommerce que el sitio nuevo no usa.
 */
import type { EnlaceRotulado, Pendiente } from "./types";
import { lit, up } from "./types";

export const politicaDatos = {
  documento: {
    etiqueta: lit("POLITICA DE TRATAMIENTO DE DATOS", "aud:328"),
    href: up("2025/06/MANUAL-DE-POLITICAS-PARA-EL-TRATAMIENTO-DE-DATOS-PERSONALES.pdf"),
    src: "aud:329",
  } satisfies EnlaceRotulado,
  html: {
    pending: "Versión HTML de la política de tratamiento de datos, con texto aprobado por IG (spec §7.7, §9.7).",
  } satisfies Pendiente,
  autorizacion: {
    pending:
      "Texto de autorización de tratamiento de datos (Ley 1581 de 2012) para la casilla del formulario, aprobado por IG (spec §7.6, §9.7). Mientras tanto se usa la etiqueta de microcopy.",
  } satisfies Pendiente,
};

export const politicaCookies: Pendiente = {
  pending: "D12: /politica-de-cookies no se publica hasta que IG entregue un texto acorde al sitio nuevo (sin analítica).",
};
